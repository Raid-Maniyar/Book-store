const express = require('express');
const path = require('path');
const methodOverride = require('method-override');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(methodOverride('_method'));

app.set('view engine', 'ejs');

app.use(express.static('public'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const bookRoutes = require('./routes/bookRoutes');

app.use('/', bookRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});