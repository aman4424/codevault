const reviewItemServices=require('../services/reviewItemServices');

const getDueReviewItems=async(req,res)=>{
    try {
        const { notebookID,entryID, order, page, limit } = req.query;
        const response=await reviewItemServices.getDueReviewItems({
            userID:req.user.userId,
            notebookID,entryID, order, page, limit 
            
        })
        return res.status(200).json(response);
    } catch (error) {
         return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
    }
}

const getReviewItems=async(req,res)=>{
    try{
        const response=await reviewItemServices.getReviewItems({
            userID:req.user.userId,
            entryID:req.params.entryID
        })
        return res.status(200).json(response);
    }
    catch(error){
        return res.status(error.status||500).json({message:error.message||"Internal Server Error"});
    }
}

const createReviewItems= async (req,res)=>{
   try {
    const response=await reviewItemServices.createReviewItems({
        userID:req.user.userId,
        reviewItems:req.body.reviewItems,
        notebookID:req.body.notebookID,
        entryID:req.body,entryID
   })
   return res.status(200).json(response);

   } catch (error) {
    return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
   }
}  

const updateReviewItem= async (req,res)=>{
    try {
    const response= await reviewItemServices.updateReviewItem({
        userID:req.user.userId,
        reviewItemID:req.params.reviewItemID,
        reviewItemUpdateData:req.body
   })
   return res.status(200).json(response);

   } catch (error) {
    return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
   }
}  
const deleteReviewItem= async (req,res)=>{
    try {
    const response=reviewItemServices.deleteReviewItem({
    userID:req.user.userId,
    reviewItemID:req.params.reviewItemID,
    
   })
   return res.status(200).json(response);

   } catch (error) {
    return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
   }
}  

module.exports={
    getDueReviewItems,
    getReviewItems,
    createReviewItems,
    updateReviewItem,
    deleteReviewItem
}
                               