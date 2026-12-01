function removeABC(word){

  let modified ="";
  for(let i=0;i<word.length;i++){
    if(!"abc".includes(word[i].toLowerCase())){
      modified +=word[i];
    }
  }
  return modified;
}
console.log(removeABC("This might be a bit hard"));

console.log(removeABC("hello world!"));

console.log(removeABC(""));