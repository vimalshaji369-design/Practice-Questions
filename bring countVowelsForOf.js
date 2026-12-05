function countVowels(vowels){

   let words = vowels.split("");
   let total =0;

   for(let word of words){
     if("AEIOUaeiou".includes(word)){
       total++
     }
   }
   return total;
 }


console.log(countVowels("Hello World") );

console.log(countVowels("Programming is fun"));

console.log(countVowels("Rhythm"));