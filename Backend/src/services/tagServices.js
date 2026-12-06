const Tag= require('../models/Tag');

const validateName=(name)=>{
    if(name.trim().length<1||name.trim().length>40){
        const error = new Error("Tag length should be in the range 1 to 40");
        error.status=400;
        throw error;
    }
}

const getTags=async (tagData)=>{
    const{userID,
        search="",
        sortBy="",
        order="desc",
        page="",
        limit=""}=tagData;
    const filter={user:userID};
        // key word searching 
       if (search.trim()) {
            const escapedSearch = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g,
                '\\$&'
            );

            filter.normalizedName = {
                $regex: escapedSearch,
                $options: "i"
            };
       }
        //sorting and ordering 
        const allowedSortFields = [
    'createdAt',
    'updatedAt',
    
    'normalizedName'
];
        const field=allowedSortFields.includes(sortBy)?sortBy:'updatedAt';
        const sortOptions={
            [field]:order==='asc'?1:-1,
            _id:-1
        }
        // skip
        const currentPage = Math.max(1, Number(page) || 1);
        const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));

        const skip=(currentPage-1)*pageSize;
        
        
            const [tags,total]=await Promise.all([
                Tag.find(filter).sort(sortOptions).skip(skip).limit(pageSize),
                Tag.countDocuments(filter)]
            );
            return{
                tags,
                pagination:{
                    total,
                    page:currentPage,
                    limit:pageSize,
                    totalPages:Math.ceil(total/pageSize)
                }
            }
}

const createTag=async(tagData)=>{
   const {data,userID}=tagData;
   validateName(data.name);
    const nameOfTag=data.name.trim();
    
    try {
            const tagObject={
            user:userID,
            name:nameOfTag,
            normalizedName:nameOfTag.toLowerCase(),
            }
            const tag =await Tag.create(tagObject);
            return {
                tag:tag,
                message:"Tag Created Successfully."
            }
    } catch (error) {
        if(error.code===11000) {
            const e=new Error('Tag already exists.');
            e.status= 409;
            throw error;
        }
        throw error;
    }
    
}


const updateTag=async(tagData)=>{
    const {data,userID,tagID}=tagData;
    validateName(data.name);
    const tagQuery=await Tag.find({_id:tagID,user:userID});
    if(!tagQuery){
        const error=new Error('Tag not found.');
        error.status=400;
        throw error;
    }
    const tag=await Tag.findOneAndUpdate({
        _id:tagId,
        user:userID
    },{
        $set:{
        name:data.name.trim(),
        normalizedName:data.name.trim().toLowerCase()
        }
    },
    {
        returnDocument:'after',
        runValidators:true
    }
);

 return {
    tag,
    message:"Tag updated successfully."
 }
}

const deleteTag= async(tagData)=>{
    const {userID,tagID}=tagData;
    const tagQuery=await Tag.find({_id:tagID,user:userID});
    if(!tagQuery){
        const error=new Error('Tag not found.');
        error.status=400;
        throw error;
    }
    const tag= await Tag.findOneAndDelete({user:userID,_id:tagID});
    return {
        tag,
        message:"Tag deleted successfully"
    }
}

module.exports={
    getTags,
    createTag,
    updateTag,
    deleteTag
}