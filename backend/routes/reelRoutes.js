const express = require('express');
const router = express.Router();
const reelController = require('../controllers/reelController');

router.get('/', reelController.getAllReels);
router.get('/:id', reelController.getReelById);
router.post('/', reelController.createReel);
router.put('/:id', reelController.updateReel);
router.post('/:id/publish', reelController.publishReel);

module.exports = router;
