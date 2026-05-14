const express = require('express');
const router = express.Router();
const multer = require('multer');

// Set up multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

// POST /api/vendor/store
router.post('/store', upload.single('image'), (req, res) => {
  const { description, location } = req.body;
  const imagePath = req.file?.path;

  // Store info in DB (MongoDB) — pseudocode
  /*
    await Store.create({
      vendorId: req.user.id, // if using JWT or session
      description,
      location,
      image: imagePath
    });
  */

  res.json({ msg: 'Store uploaded' });
});

module.exports = router;
