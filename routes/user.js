const express = require('express');
const router=express.Router();
const { handleGetAllUsers , handleGetUserById, handleCreateUser} = require('../controllers/user');
router.get('/', handleGetAllUsers);
router.get('/:id', handleGetUserById);
router.post('/', handleCreateUser);

router.route('/').get(handleGetAllUsers).post(handleCreateUser);
router.route('/:id').get(handleGetUserById);

module.exports = router;