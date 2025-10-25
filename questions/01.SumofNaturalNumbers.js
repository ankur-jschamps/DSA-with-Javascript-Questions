// Sum of natural numbers 1to 20//

// function sumOfNaturalNumbers(num) {
//     let sum = 0 ;
//     for (let i = 1; i<= num; i++) {
//         sum = sum+i;
//     } 
//     return sum;
// }

// console.log(sumOfNaturalNumbers(20));


// by formula //

function sumOfNaturalNumbers(num) {
    return num*(num+1)/2 ;
}

console.log(sumOfNaturalNumbers(20))