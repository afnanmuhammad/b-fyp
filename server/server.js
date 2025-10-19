const express = require('express');
const bodyParser = require('body-parser');
const categoryRoutes = require('./routes/categoryRoutes');
const customerRoutes = require('./routes/customerRoutes');
const daybookRoutes = require('./routes/daybookRoutes');
const ledgerRoutes = require('./routes/ledgerRoutes');
const productRoutes = require('./routes/productRoutes');
const receiptRoutes = require('./routes/receiptRoutes');
const subCategoryRoutes = require('./routes/subCategoryRoutes');
const userRoutes = require('./routes/userRoutes');
const connectDB = require('./config/db');
const cors = require("cors");
require('dotenv').config();

const app = express();

connectDB();
app.use(cors())
app.use(bodyParser.json());

app.use('/api', categoryRoutes);
app.use('/api', customerRoutes);
app.use('/api', daybookRoutes);
app.use('/api', ledgerRoutes);
app.use('/api', productRoutes);
app.use('/api', receiptRoutes);
app.use('/api', subCategoryRoutes);
app.use('/api', userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
