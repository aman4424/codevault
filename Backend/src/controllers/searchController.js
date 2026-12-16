const searchServices =require('../services/searchServices')

const getSearch=async (req,res)=>{
    const user=req.user.userId;
    const {
        search,
        sortBy,
        order,
        notebookPage,
        notebookLimit,
        entryPage,
        entryLimit,
        tagPage,
        tagLimit
    } = req.query;
    try {
         const result = await searchServices.getSearch({
            user,
            search,
            sortBy,
            order,
            notebookPage,
            notebookLimit,
            entryPage,
            entryLimit,
            tagPage,
            tagLimit
         });
         res.status(200).json(result);        
        } catch (error) {
            return res.status(error.status||500).json({message:error.message||"Internal Server Error",});
        }
}

module.exports={getSearch}