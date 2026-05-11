// Part 1: Fizz Buzz

// Loop through all numbers from 1 to 100
// if a number is divisible by 3, log "Fizz"
// if a number is divisible by 5, log "Buzz"
// if a number is divisible by both 3 and 5, log "Fizz Buzz"
// if a number is not divisible by either 3 or 5, log the number

//for (let i = 1; i <= 100; i++) {
//if (i % 3 === 0 && i % 5 === 0) {
//console.log("Fizz Buzz");
//} else if (i % 3 === 0) {
//console.log("Fizz");
//} else if (i % 5 === 0) {
//console.log("Buzz");
//} else {
//console.log(i);
//}
//}

// Part 2: Prime Time

// Declare an arbitrary number, n.
let n = 9;

// Create a loop that searches for the next prime number, starting at n and incrementing from there.
for (let i = n + 1; ; i++) {
  // n + 1 = 10

  //  i / j
  // 10 / 9
  // 10 / 8
  // 10 / 7
  // 10 / 6
  // 10 / 5  <-- not prime
  // 10 / 4
  // 10 / 3
  // 10 / 2  <-- stop here

  let isPrime = true;

  for (let j = n - 1; j >= 2; j--) {
    // checking if i (10) is divisible by j (9, 8, 7, 6, 5)
    if (i % j === 0) {
      // number must not be prime, because j is not 1 or the number itself
      isPrime = false;
      break; // this exits the inner loop
    }
  }

  // if we go through the nested loop and isPrime is STILL true then the current number (i) must be prime
  if (isPrime === true) {
    console.log(i);
    break; // exits the outer loop
  }
}

// Part 3: Feeling Loopy 


// csv data
const csv = "ID,Name,Occupation,Age \r\n\
\r\n 42,Bruce,Knight,41 \r\n\
\r\n 57,Bob,Fry Cook,19\r\n\
\r\n 63,Blaine,Quiz Master,58\r\n\
\r\n 98,Bill,Doctor’s Assistant,26 ";

// variables to store each cell
let names =" Name";
let ID = "ID";
let Occupation = "Occupation";
let Age = " Age";

// keeps track of which cell we are currently filling
let currentCell = 1; 

// Loop through every character in the CSV string
for(let i=0; i<csv.length; i++){

    // current character being looked at
    let char = csv[i];
}

// if we hit a comma
// move to next line
if ( char === ",") {
    currentCell++
}



// if we hit a new line,
// print the completed row 

 else if ( char === "\r"){
     console.log(ID, names,Occupation,Age);

     // Reset variables for the next row
     ID = " Cell1";
     names = "Cell2";
     Occupation= "Cell3";
     Age = "Cell4";

     // start back at cell 1

     currentCell = 1;
 }

 // Ignore "\r"
 else if ( char !== "\r") {
    // store characters int he correct variable

    // cell 1 = ID 
    if ( currentCell === 1) {
        ID += char;
    }

    // Cell 2 = Name
    else if( currentCell === 2){
        names += char; 
    }

    // Cell 4 = Age 
    else if ( currentCell === 4) {
        Age += char; 
    }
 }

 // Logs the final row
 console.log ( ID, names, Occupation, Age);