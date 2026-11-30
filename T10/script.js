


function calculerSomme(tableau){
    let some = 0 ;
    for (let i = 0 ; i < tableau.length ; i++){
        some = some + tableau[i]
    }
    return some
}


function calculerMoyenne(tableau){
   let some = calculerSomme(tableau) ;
  return  some / tableau.length ;
}

function trouverMaximum(tableau) {
    let maxi = tableau[0];
    for( let a = 0 ; a < tableau.length ; a ++ ){
        if(tableau[a] > maxi ){
          maxi = tableau[a];
        }
    }
    return maxi
}

notes = [15, 12, 18, 11] ;


console.log(calculerSomme(notes))
console.log(calculerMoyenne(notes))
console.log(trouverMaximum(notes))