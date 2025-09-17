const userModel = require('./userModel');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const { generateToken, generateRefreshToken } = require('../../utils/helpers');

async function loginUser(email, plainPassword) {
    const user = await userModel.getUserByEmail(email);
    if (!user) {
        throw new Error('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(plainPassword, user.passwordHash);
    if (!isMatch) {
        throw new Error('Invalid email or password');
    }
    const payload = { userId: user.id, email: user.email }
    const token = generateToken(payload);
    const refreshToken = generateRefreshToken(payload);

    return { user, token, refreshToken };
}

async function getAllUsers() {
    return userModel.getAllUsers();
}

async function createUser(data) {
    const hashedPassword = await bcrypt.hash(data.passwordHash, 10);

    data.id = uuidv4();
    data.passwordHash = hashedPassword;

    return userModel.createUser(data);
}

async function getUser(id) {
    return userModel.getUserById(id);
}

async function updateUser(id, data) {
    return userModel.updateUser(id, data);
}

async function deleteUser(id) {
    return userModel.deleteUser(id);
}

module.exports = { loginUser, getAllUsers, createUser, getUser, updateUser, deleteUser };