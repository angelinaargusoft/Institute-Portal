const express = require('express');
const userApi = require('./features/user/userApi');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use('/api/users', userApi);
app.use(errorHandler);

module.exports = app;