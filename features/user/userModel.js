const pool = require('../../config/database');

async function getAllUsers() {
    const [rows] = await pool.execute(`SELECT * FROM Users`);
    return rows;
}

async function createUser(data) {
    const { id, firstName, lastName, email, password, phone, profileImageUrl } = data;
    const query = `INSERT INTO Users (id, firstName, lastName, email, passwordHash, phone, profileImageUrl) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    await pool.execute(query, [id, firstName, lastName, email, password, phone, profileImageUrl]);
    return data;
}

async function getUserById(id) {
    const [rows] = await pool.execute(`SELECT * FROM Users WHERE id = ?`, [id]);
    return rows[0];
}

async function getUserByEmail(email) {
    const [rows] = await pool.execute(`SELECT * FROM Users WHERE email = ?`, [email]);
    return rows[0];
}

async function updateUser(id, data) {
    const { firstName, lastName, phone, profileImageUrl } = data;
    const query = `UPDATE Users SET firstName = ?, lastName = ?, phone = ?, profileImageUrl = ? WHERE id = ?`;
    await pool.execute(query, [firstName, lastName, phone, profileImageUrl, id]);
    return getUserById(id);
}

async function deleteUser(id) {
    await pool.execute(`DELETE FROM Users WHERE id = ?`, [id]);
}

module.exports = { getAllUsers, createUser, getUserById, getUserByEmail, updateUser, deleteUser };