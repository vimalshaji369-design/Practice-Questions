function countVowels(vowels){

  let word = vowels.split("");
   let total =0;

   let result = word.forEach((Words)=>{
         if("AEIOUaeiou".includes(Words)){
           total++;
         }
   });
   return total;
 }


console.log(countVowels("Hello World") );

console.log(countVowels("Programming is fun"));

console.log(countVowels("Rhythm"));