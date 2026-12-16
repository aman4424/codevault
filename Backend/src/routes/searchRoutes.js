const express=require('express');
const router=express.Router();
const verifyToken=require('../middleware/verifyToken');
const searchController=require('../controllers/searchController');
router.use(verifyToken);

router.get('/',searchController.getSearch)

module.exports=router;