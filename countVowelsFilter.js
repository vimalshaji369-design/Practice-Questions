function countVowels(vowels){
   let word = vowels.split("")
  let result = word.filter((vowel)=>{
   return "aeiouAEIOU".includes(vowel);
  })
   return result.length;
 }


console.log(countVowels("Hello World") );

console.log(countVowels("Programming is fun"));

console.log(countVowels("Rhythm"));