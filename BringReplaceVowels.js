function replaceVowels(vowel){

  let word = vowel.split("");
  let result =""

  for(let i=0 ;i<word.length;i++){
    if("AEIOUaeiou".includes(word[i])){
    result +=  word[i]="*";
    }else{
      result += word[i]
    }
  }
  return result;
}

console.log(replaceVowels("apple and apricot are amazing", "a") );

console.log(replaceVowels("Bring back big blue balloons", "b"));

console.log(replaceVowels("every elephant enjoys eating", "e")  );