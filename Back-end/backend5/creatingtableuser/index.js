import { faker } from "@faker-js/faker";
import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "delta",
});

connection.query("SHOW TABLES", (err, results) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(results);
});

connection.end();
