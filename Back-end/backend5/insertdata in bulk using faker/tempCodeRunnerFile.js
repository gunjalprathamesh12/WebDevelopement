import { faker } from "@faker-js/faker";
import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "delta",
});

let randomuser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

//insert data into user table using faker insert 100 data

let q = "insert into user (id,username,email,password) values ?";

let data = [];
for (let i = 0; i < 100; i++) {
  data.push(randomuser());
}
connection.query(q, [data], (err, results) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log(results);
});

connection.end();
