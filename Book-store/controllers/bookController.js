const Book = require('../models/Book');

module.exports.home = async (req, res) => {
    try {
        const books = await Book.find();
        const totalBooks = books.length;

        res.render('index', {
            books,
            totalBooks
        });
    }
    catch (err) {
        console.log(err);
    }
};

module.exports.addBookPage = (req, res) => {
    res.render('addBook');
};

module.exports.addBook = async (req, res) => {
    try {
        const book = await Book.create({
            ...req.body,
            image: req.file ? '/uploads/' + req.file.filename : ''
        });

        res.redirect('/');
    }
    catch (err) {
        console.log(err);
    }
};

module.exports.viewBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        res.render('viewBook', {
            book
        });
    }
    catch (err) {
        console.log(err);
    }
};

module.exports.editBookPage = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        res.render('editBook', {
            book
        });
    }
    catch (err) {
        console.log(err);
    }
};

module.exports.updateBook = async (req, res) => {
    try {
        const oldBook = await Book.findById(req.params.id);

        let imagePath = oldBook.image;

        if (req.file) {
            imagePath = '/uploads/' + req.file.filename;
        }

        await Book.findByIdAndUpdate(req.params.id, {
            ...req.body,
            image: imagePath
        });

        res.redirect('/');
    }
    catch (err) {
        console.log(err);
    }
};

module.exports.deleteBook = async (req, res) => {
    try {
        await Book.findByIdAndDelete(req.params.id);

        res.redirect('/');
    }
    catch (err) {
        console.log(err);
    }
};