// Problem 1; Solution
function sumDistinctElements(arr1, arr2) {
    let sum = 0;

    // Check elements in arr1 not in arr2
    for (let i = 0; i < arr1.length; i++) {
        let found = false;
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += arr1[i];
        }
    }

    // Check elements in arr2 not in arr1
    for (let i = 0; i < arr2.length; i++) {
        let found = false;
        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += arr2[i];
        }
    }

    return sum;
}

// Example usage
let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];

console.log("Sum of distinct elements:", sumDistinctElements(set1, set2));

// Part A: Dot Product Procedure
// Calculates dot product and stores result in a variable

function dot_product(v1, v2, result) {
    result.value = 0;

    for (let i = 0; i < v1.length; i++) {
        result.value += v1[i] * v2[i];
    }
}


//  Part B: Check if Vectors Are Orthogonal

function checkOrthogonal(v1, v2) {
    let ps = { value: 0 }; // pass by reference
    dot_product(v1, v2, ps);

    if (ps.value === 0) {
        console.log("Vectors are orthogonal");
    } else {
        console.log("Vectors are NOT orthogonal");
    }
}

// Example
let a = [1, 2, 3];
let b = [4, -2, 0];

checkOrthogonal(a, b);

//  Dot Product as a Function

function dotProduct(v1, v2) {
    let sum = 0;
    for (let i = 0; i < v1.length; i++) {
        sum += v1[i] * v2[i];
    }
    return sum;
}

//  Modified Orthogonal Check Using Function

function checkOrthogonalUsingFunction(v1, v2) {
    let result = dotProduct(v1, v2);

    if (result === 0) {
        console.log("Vectors are orthogonal");
    } else {
        console.log("Vectors are NOT orthogonal");
    }
}

// Example
checkOrthogonalUsingFunction([1, 2], [2, -1]);
