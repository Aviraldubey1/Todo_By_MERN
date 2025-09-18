// Core Module
const path = require('path');

// External Module
const express = require('express');
const { default: mongoose } = require('mongoose');
const cors = require('cors');
const DB_PATH = "mongodb+srv://aviral:airbnb@cluster0.q6dzavp.mongodb.net/todo?retryWrites=true&w=majority&appName=Cluster0";

const errorController = require("./controllers/errors");
const todoItemRouter = require('./routes/todoItemsRoutes');

const app = express();
app.use(express.urlencoded());
app.use(express.json());
app.use(cors());

app.use("/api/todo", todoItemRouter);
app.use(errorController.pageNotFound);

const PORT = 3004;
mongoose.connect(DB_PATH).then(() => {
  console.log('Connected to Mongo');
  app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
  });
}).catch(err => {
  console.log('Error while connecting to Mongo: ', err);
});