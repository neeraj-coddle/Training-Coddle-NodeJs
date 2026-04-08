import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "!@#123456",
  database: "library_db"
});

db.connect((err: any) => {
  if (err) {
    console.error("DB error", err);
    return;
  }
  console.log("Connected to Database");
});

export default db;