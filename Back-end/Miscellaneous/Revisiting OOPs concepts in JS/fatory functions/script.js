function PersonMaker(name, age) {
  const person = {
    name: name,
    age: age,
    talk(){
        console.log(`Hi, my name is ${this.name} and I am ${this.age} years old.`);
    }
  };

  return person;
}
