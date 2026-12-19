const Users = require('../models/user');

async function handleGetAllUsers(req, res) {
    const alldbusers = await Users.find({});
    res.setHeader('x-name' , 'varsh');
    res.json(alldbusers);
}

async function handleGetUserById(req, res) {
    const user= await Users.findById(req.params.id);
    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ message: 'User not found' });
    }
}

async function handleCreateUser(req, res) {
    const body = req.body;
    if(!body.first_name || !body.last_name || !body.email || !body.gender){
        return res.status(400).json({status: 'all information required'})
    }
    const result = await Users.create({
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender,
        Job_title: body.Job_title
    });
    console.log(result);
    res.status(201).json({status: 'success'});
}

module.exports = {
    handleGetAllUsers,
    handleGetUserById,
    handleCreateUser
};