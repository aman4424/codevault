const ReviewItem=require('../models/ReviewItem');
const Entry=require('../models/Entry');
const fsrs=require('../config/fsrs');



const validateReviewItems = (items) => {
    if (!Array.isArray(items)) {
        throw createError(400, 'reviewItems must be an array.');
    }

    return items.map((item, index) => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
            throw createError(400, `reviewItems[${index}] must be an object.`);
        }

        const { prompt, ans } = item;

        if (typeof prompt !== 'string' || !prompt.trim()) {
            throw createError(400, `reviewItems[${index}].prompt is required.`);
        }
        if (typeof ans !== 'string' || !ans.trim()) {
            throw createError(400, `reviewItems[${index}].ans is required.`);
        }

        return { prompt: prompt.trim(), ans: ans.trim() };
    });
};

const createError=(status,message)=>{
        const error=new Error(message);
        error.status=status;
        return error;
}

const getReviewItems=async({userID,entryID})=>{
    const entry=await Entry.findOne({
        user:userID,
        _id:entryID
    });
    if(!entry)throw createError(400,"Entry does not exist");
    const response=await ReviewItem.find({
        user:userID,entry:entryID
    });
    
    return response;

}

const getDueReviewItems=async({userID,notebookID,entryID,order="desc",page="",limit=""})=>{
    // filter object 
    const filter={user:userID,'scheduling.dueAt': { $lte: new Date() },};
    if(notebookID&&!entryID){
        filter.notebook=notebookID;
    }
    if(!notebookID&&entryID)throw createError(400,'notebookID is required explicitly with entryID');
    if(entryID)filter.entry=entryID;
    // page and skipping
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));
    const skip=(currentPage-1)*pageSize;
    const [reviewItems,total]=await Promise.all([
        ReviewItem.find(filter).sort({'scheduling.dueAt':order=='asc'?1:-1}).skip(skip).limit(pageSize),
        ReviewItem.countDocuments(filter)]
    );

    return{
                reviewItems,
                pagination:{
                    total,
                    page:currentPage,
                    limit:pageSize,
                    totalPages:Math.ceil(total/pageSize)
                }
            }
}


const createReviewItems=async({userID,reviewItems,entryID,notebookID},session=null)=>{
    const validItems=validateReviewItems(reviewItems);
    const scheduler=await fsrs.schedulerPromise;
    const documents=validItems.map(({prompt,ans})=>({
        user:userID,
        notebook:notebookID,
        entry:entryID,
        prompt,
        ans,
        scheduling:scheduler.newCard()
    }))
    if(documents.length===0){return [];}
    const createdItems = await ReviewItem.insertMany(
        documents,
        session ? { session } : {}
    );
    return createdItems

}
const updateReviewItem=async({userID,reviewItemID,reviewItemUpdateData})=>{
    // updatefields->rating,prompt,ans
    const data=reviewItemUpdateData;
    
    if((data.prompt||data.ans)&&data.rating) throw createError(400,'Updating card and scheduling status together is not allowed.');
    const {rating="",prompt="",ans=""}=data;
    const updates={};
    const reviewItem= await ReviewItem.findOne({
        _id:reviewItemID,
        user:userID
    });
    
    if(!reviewItem) throw createError(400,'Invalid card or user id.');
    let revlog={};
    if(rating){
        const allowedRatings=['Good','Easy','Again','Hard'];
        if(!allowedRatings.includes(rating)) throw createError(400,'Invalid rating.');
        const result=(await fsrs.schedulerPromise).review({
            card:reviewItem.scheduling,
            grade:fsrs.Rating[rating]
        });
        updates.scheduling=result.card;
        revlog=result.revlog;
    }
    else {
        if(prompt)updates.prompt=prompt;
        if(ans)updates.ans=ans;
    }
    const updatedReviewItem={reviewItem,...updates};
    const response=await ReviewItem.findOneAndUpdate({_id:reviewItemID},updatedReviewItem,{returnDocument:'after'});
    return{ response,revlog};

}

const deleteReviewItem =async({userID,reviewItemID})=>{
    const response=await ReviewItem.findOneAndDelete({user:userID,_id:reviewItemID});
    if(!response)throw createError(400,'Invalid userID or reviewItemID');
    return {
        response,
        message:"review item deleted successfully."
    }

}

module.exports={
    getDueReviewItems,
    getReviewItems,
    createReviewItems,
    updateReviewItem,
    deleteReviewItem
}