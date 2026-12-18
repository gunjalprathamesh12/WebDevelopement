import { faker } from "@faker-js/faker";
import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "delta",
});

//insert data into user table

let q = "insert into user (id,username,email,password) values ?";
let user = [
  ["12345", "thor", "thor@example.com", "thordied"],
  ["123456", "wonda", "wonda@example.com", "wonda@doom"],
];//this is how we can insert muliple record into database table using array
connection.query(q, [user], (err, results) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(results);
});

connection.end();
