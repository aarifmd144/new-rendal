const cloudinary = require('../utils/cloudinary');
const fs = require('fs');

// @desc    Upload image to Cloudinary
// @route   POST /api/upload
// @access  Private
exports.uploadImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: 'Please upload images' });
    }

    const uploadPromises = req.files.map((file) =>
      cloudinary.uploader.upload(file.path, {
        folder: 'room-rental',
      })
    );

    const results = await Promise.all(uploadPromises);

    // Remove files from local uploads folder
    req.files.forEach((file) => fs.unlinkSync(file.path));

    const imageUrls = results.map((result) => result.secure_url);

    res.status(200).json({
      success: true,
      data: imageUrls,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
