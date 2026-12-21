const mongoose = require("mongoose");
// mongoose.connect("mongodb://127.0.0.1:27017/test");

main()
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);

const user1 = new User({
  name: "John Doe",
  email: "john.doe@example.com",
  age: 30,
});

const user2 = new User({
  name: "Jane Smith",
  email: "jane.smith@example.com",
  age: 25,
});

user1.save().then(() => console.log("User 1 saved"));
user2.save().then(() => console.log("User 2 saved"))
