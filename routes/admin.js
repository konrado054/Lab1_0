const express = require('express');
const router = express.Router();



router.get('/add-product', (req, res, next) => {
    res.send('<h1>Insert product name</h1>' + 
    '<form action="/add-product" method="POST">' +
    '<input type="text" name="title">' +
    '<button type="submit">Send product name</button>' +
    '</form>');
});

router.post('/admin/add-product', (req, res, next) => {
    console.log('Received data: ', req.body);
    res.redirect('/');
});

module.exports = router;