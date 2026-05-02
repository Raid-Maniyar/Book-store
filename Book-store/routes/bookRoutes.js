const express = require('express');
const router = express.Router();

const multer = require('multer');
const path = require('path');

const bookController = require('../controllers/bookController');

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'uploads');
    },
    filename: function(req, file, cb) {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({ storage: storage });

router.get('/', bookController.home);

router.get('/add-book', bookController.addBookPage);
router.post('/add-book', upload.single('image'), bookController.addBook);

router.get('/view-book/:id', bookController.viewBook);

router.get('/edit-book/:id', bookController.editBookPage);
router.post('/update-book/:id', upload.single('image'), bookController.updateBook);

router.get('/delete-book/:id', bookController.deleteBook);

module.exports = router;