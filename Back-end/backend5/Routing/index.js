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

// Home route
app.get("/", (req, res) => {
  let q = "SELECT COUNT(*) AS total FROM user";

  connection.query(q, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database error");
    }

    let count = results[0].total;

    res.render("home", {
      total: count,
    });
  });
});

// Display all users
app.get("/users", (req, res) => {
  let q = "SELECT id, username, email FROM user";

  connection.query(q, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database error");
    }

    res.render("users", {
      results,
    });
  });
});

// Edit user route
app.get("/user/:id/edit", (req, res) => {
  let { id } = req.params;
  let q=`SELECT * FROM user WHERE id = ${id}`;

  res.render("editform", {
    id,
  });
});

// Server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});