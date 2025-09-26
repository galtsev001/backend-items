const express = require('express');
const itemsRouter = require('./routes/items');
require('dotenv').config()

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use('/items', itemsRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});