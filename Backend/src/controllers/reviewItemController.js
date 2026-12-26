const reviewItemServices=require('../services/reviewItemServices');

const createReviewItem= async (req,res)=>{
   try {
    const response=await reviewItemServices.createReviewItem({
    userID:req.user.userId,
    reviewItemData:req.body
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
    createReviewItem,
    updateReviewItem,
    deleteReviewItem
}
                               