function countVowels(vowels){
   
   let word = vowels.split("");

   let result = word.reduce((count,vowel)=>{
     
      if("aeiouAEIOU".includes(vowel)){
        return count + 1 ;
      }else{
        return count ;
      }
   },0)

   return result;
 }


console.log(countVowels("Hello World") );

console.log(countVowels("Programming is fun"));

console.log(countVowels("Rhythm"));