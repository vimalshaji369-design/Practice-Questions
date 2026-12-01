
function reverseCase(letter){
let word ="";
  for(let i=0;i<letter.length;i++){
 if(letter[i]=== letter[i].toUpperCase()){
   word += letter[i].toLowerCase();
 }else if(letter[i]===letter[i].toLowerCase()){
   word += letter[i].toUpperCase();
 }
  }
  return word;
}

console.log(reverseCase("Happy Birthday"));

console.log(reverseCase("MANY THANKS"));

console.log(reverseCase("sPoNtAnEoUs"));