function countVowels(vowels){
   
   let result = vowels.match(/[aeiou]/gi)
   
   return result?result.length : 0;
 }


console.log(countVowels("Hello World") );

console.log(countVowels("Programming is fun"));

console.log(countVowels("Rhythm"));