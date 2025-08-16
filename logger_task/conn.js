import mysql2 from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();


const connection = await mysql2.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: true
  }
});


console.log("Connected to SkySQL with SSL!");

process.on("SIGINT", async () => {
  await connection.end();
  console.log("Database connection closed");
  process.exit();
});

export default connection;
