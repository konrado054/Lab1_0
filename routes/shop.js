const express = require('express');
const router = express.Router();


router.get('/', (req, res, next) => {
    res.send('<h1>Welcome to the Shop!</h1>');
});

// Obsługa błędu 404
router.use((req, res, next) => {
    res.status(404).send('<h1>The requested page does not exist!</h1>');
});

module.exports = router;
