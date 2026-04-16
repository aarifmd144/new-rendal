const express = require('express');
const { uploadImages } = require('../controllers/uploadController');
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, upload.array('images', 5), uploadImages);

module.exports = router;
