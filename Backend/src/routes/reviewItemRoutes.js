const express=require('express');
const router=express.Router();
const verifyToken=require('../middleware/verifyToken')
const reviewItemController=require('../controllers/reviewItemController');
router.use(verifyToken);
router.get('/',reviewItemController.getDueReviewItems);
router.get('/:entryID',reviewItemController.getReviewItems);
router.post('/',reviewItemController.createReviewItems);
router.patch('/:reviewItemID',reviewItemController.updateReviewItem);
router.delete('/:reviewItemID',reviewItemController.deleteReviewItem);

module.exports=router;