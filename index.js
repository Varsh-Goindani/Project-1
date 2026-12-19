const express = require('express');
const PORT=3000;
const users=require('./MOCK_DATA.json');
const { connectToDatabase } = require('./connection');
const fs = require('fs');
const usersRoutes=require('./routes/user');

// Connect to MongoDB
connectToDatabase('mongodb://127.0.0.1:27017/Project-1');

 


    


const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use('/users', usersRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});