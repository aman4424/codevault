const tagServices=require('../services/tagServices');


const getTags=async(req,res)=>{
    try {
            const { search, sortBy, order, page, limit } = req.query;
            const result = await tagServices.getTags({
                userID:req.user.userId,
                search,
                sortBy,
                order,
                page,
                limit
            });
            return res.status(200).json(result);        
        } catch (error) {
            return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
        }
}

const createTag=async(req,res)=>{
    try {
        const result=await tagServices.createTag({
            data:req.body,
            userID:req.user.userId,
        })
        return res.status(200).json(result); 
    } catch (error) {
        return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
    }
}
const updateTag=async(req,res)=>{
    try {
        const result=await tagServices.updateTag({
            data:req.body,
            tagID:req.params.tagID,
            userID:req.user.userId,
        })
        return res.status(200).json(result); 
    } catch (error) {
        return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
    }
}
const deleteTag=async(req,res)=>{
    try {
        const result=await tagServices.deleteTag({
            tagID:req.params.tagID,
            userID:req.user.userId,
        })
        return res.status(200).json(result); 
    } catch (error) {
        return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
    }
}

module.exports={
    getTags,
    createTag,
    updateTag,
    deleteTag
}