// Step 1: Create an object with 10 different elements (properties)
let myObject = {
  name: "Alice",
  age: 30,
  city: "New York",
  job: "Engineer",
  married: false,
  height: 170,
  weight: 65,
  hobby: "Reading",
  pet: "Dog",
  country: "USA"
};

// Step 2: Delete two elements
delete myObject.weight;
delete myObject.pet;

// Step 3: Add three new elements
myObject.language = "English";
myObject.vehicle = "Car";
myObject.favoriteColor = "Blue";

// Step 4: Print the elements and length
console.log("Final Object:", myObject);
console.log("Number of elements:", Object.keys(myObject).length);
