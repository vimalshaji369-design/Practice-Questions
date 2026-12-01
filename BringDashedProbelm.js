function dashed(join){
  let str =" ";
  for(let i=0; i<join.length;i++){
    str += "-"+join[i];
  }
  return str;
}

console.log(dashed("Edabit"));

console.log(dashed("Carpe Diem"));

console.log(dashed("Fight for your right to party!"));