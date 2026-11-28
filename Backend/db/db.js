const mysql2 = require('mysql2/promise')

const pool = mysql2.createPool({
    host:'mern-db-c',
    user:'root',
    password:'sunbeam',
    database:'foodordering_db'
});

module.exports = pool;
