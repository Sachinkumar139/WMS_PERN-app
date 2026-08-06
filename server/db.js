const Pool= require("pg").Pool;

const pool=new Pool({
    host: process.env.DB_HOST || "postgres",
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_NAME || "warehouse",
    port: process.env.DB_PORT || 5432
});

module.exports=pool;
