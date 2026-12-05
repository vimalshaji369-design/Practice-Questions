function getTopScorer(score){

  let value = Object.values(score);
  let keys = Object.keys(score);
  let name ="";
  let heighest = 0;

    for(let i=0 ; i<value.length;i++){
      if(value[i]>heighest){
        heighest = value[i];
        name = keys[i];
      }
    }
  return name;
  return heighest;
}

console.log(getTopScorer({ Alice: 85, Bob: 92, Charlie: 88 }) );

console.log(getTopScorer({ Riya: 76, Meera: 91, John: 89 }));

console.log(getTopScorer({ Sam: 59, Max: 57, Leo: 58 }));