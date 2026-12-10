// Create a function that extracts the values from the object properties and converts them into 
// a string.(Score 2). 

// Examples :  

// ● { 1: "We", 2: "are", 3: "bridgeon" } ➞ "We are bridgeon" 

// ● { 1: "I", 2: "am", 3: "innocent" } ➞ "I am innocent" 

// ● { 1: "Code", 2: "your", 3: "future" } ➞ "Code your future” 

function object(obj){

  let value = Object.values(obj);
  return value.join(" ");
}

console.log(object({ 1: "We", 2: "are", 3: "bridgeon" }));

console.log(object({ 1: "I", 2: "am", 3: "innocent" }));

console.log(object({ 1: "Code", 2: "your", 3: "future" } ));