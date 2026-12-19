import express from "express";
import mysql from "mysql2";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const port = 3000;

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "delta",
  allowPublicKeyRetrieval: true,
});

app.get("/", (req, res) => {
  let q = "SELECT COUNT(*) AS total FROM user";

  connection.query(q, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database error");
    }
    let count = results[0].total;

    console.log(results);

    res.render("home", {
      total: count,
    });
  });
});

//user route to dislay uer data

// User route to display all users

app.get("/users", (req, res) => {
  let q = "SELECT * FROM user";

  connection.query(q, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database error");
    }

    console.log(results);

    res.render("users", {
      results,
    });
  });
});
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
