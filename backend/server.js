const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const errorMiddleware = require('./middlewares/errorMiddleware');

dotenv.config();

function main () {

  try {
    connectDB();
    const app = express();

    // middlewares
    app.use(cors());
    app.use(express.json());

    // routes
    app.use('/auth', require('./routes/authRoutes'));
    app.use('/products', require('./routes/productRoutes'));
    app.use('/orders', require('./routes/orderRoutes'));

    // global error handler
    app.use(errorMiddleware);

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

  } catch (error) {
    console.log('error :>> ', error);
  }
}

main();