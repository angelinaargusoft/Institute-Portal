const pool = require('../../config/database');

async function getAllUsers() {
    const [rows] = await pool.execute(`SELECT * FROM Users`);
    return rows;
}

async function createUser(data) {
    const { id, name, email, passwordHash, phone, profileImageUrl } = data;
    const query = `INSERT INTO Users (id, name, email, passwordHash, phone, profileImageUrl) VALUES (?, ?, ?, ?, ?, ?)`;
    await pool.execute(query, [id, name, email, passwordHash, phone, profileImageUrl]);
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
    const { name, phone, profileImageUrl } = data;
    const query = `UPDATE Users SET name = ?, phone = ?, profileImageUrl = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`;
    await pool.execute(query, [name, phone, profileImageUrl, id]);
    return getUserById(id);
}

async function deleteUser(id) {
    await pool.execute(`DELETE FROM Users WHERE id = ?`, [id]);
}

module.exports = { getAllUsers, createUser, getUserById, getUserByEmail, updateUser, deleteUser };