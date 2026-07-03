const express = require('express');
const app = express();

const itemRoutes = require('./routes/item.routes');
const purchaseRoutes = require('./routes/purchase.routes');

const errorHandler = require('./middleware/errorHandler');

app.use(express.json());

app.use('/api/items', itemRoutes);
app.use('/api/purchases', purchaseRoutes);

app.use(errorHandler);

module.exports = app;