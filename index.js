const express = require('express');
const PORT=3000;
const users=require('./MOCK_DATA.json');
const fs = require('fs');

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.get('/users', (req, res) => {
    res.json(users);
});
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});
app.post('/users', (req, res) => {
    const body = req.body;
    users.push({...body, id: users.length + 1});
    fs.writeFile('MOCK_DATA.json', JSON.stringify(users) , (err , data) => {
        return res.json({status: 'success'});
    });
})   


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});