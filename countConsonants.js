// Write a function that takes a string as input and returns the number of consonants in the 
// string.(score 2). 

// Examples : 

// ● countConsonants(“Hello World”) = 7 

// ● countConsonants(“AEIOUaeiou”) = 0 

// ● countConsonants(“Programming is fun!”) = 11 



function countConsonants(con){
let word = con.split("");
let total =0;
  for(let i=0;i<word.length;i++){
    if(/[a-z]/i.test(word[i]) && !"aeiouAEIOU".includes(word[i])){
      total ++;
    }
  }
  return total;
  
}

console.log(countConsonants("Hello World"));

console.log(countConsonants("AEIOUaeiou"));

console.log(countConsonants("Programming is fun!"));