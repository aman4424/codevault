const express=require('express');
const router=express.Router();
const verifyToken=require('../middleware/verifyToken');
const tagController=require('../controllers/tagController');
router.use(verifyToken);

router.get('/',tagController.getTags);
router.post('/',tagController.createTag);
router.patch('/:tagID',tagController.updateTag);
router.delete('/:tagID',tagController.deleteTag);


module.exports=router;