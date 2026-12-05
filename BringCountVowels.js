 function countVowels(vowels){

   let word = vowels.split("");
   let total = 0;

   for(let i=0;i<word.length;i++){
     if("aeiouAEIOU".includes(word[i])){
       total++;
     }
   }
   return total;
 }


console.log(countVowels("Hello World") );

console.log(countVowels("Programming is fun"));

console.log(countVowels("Rhythm"));