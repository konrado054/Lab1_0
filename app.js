const express = require('express');
const adminRoutes = require('./routes/admin');
const shopRoutes = require('./routes/shop');

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use('/admin', adminRoutes);
app.use(shopRoutes);

//const server = http.createServer(app);
app.listen(33333);
