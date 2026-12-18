function person(name, age) {
  this.name = name;
  this.age = age;
}

let p1 = new person("John", 30);
let p2 = new person("Jane", 25);
console.log(p1.name); // Output: John