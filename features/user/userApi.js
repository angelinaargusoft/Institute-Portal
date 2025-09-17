const express = require('express');
const { loginUser, refreshToken, getAllUsers, createUser, getUser, updateUser, deleteUser } = require('./userController');
const {authenticate} = require('../../middlewares/authMiddleware')
const router = express.Router();

router.get('/',authenticate, getAllUsers);
router.post('/login', loginUser);
router.post('/refresh-token', authenticate, refreshToken);
router.post('/', createUser);
router.get('/:id', authenticate, getUser);
router.put('/:id', authenticate, updateUser);
router.delete('/:id', authenticate, deleteUser);

module.exports = router;