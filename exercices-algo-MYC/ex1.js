const input = "a3b2c4a1";

let decompressed = "";

for (let i = 0; i < input.length; i += 2) {
  let letter = input[i];
  let count = Number(input[i + 1]);
  
  for (let j = 0; j < count; j++) {
    decompressed += letter;
  }
}

let counts = {};

for (let i = 0; i < decompressed.length; i++) {
  let letter = decompressed[i];
  
  if (counts[letter] === undefined) {
    counts[letter] = 1;
  } else {
    counts[letter] += 1;
  }
}

let mostFrequent = "";
let maxCount = 0;

for (let letter in counts) {
  if (counts[letter] > maxCount) {
    maxCount = counts[letter];
    mostFrequent = letter;
  }
}

let uniqueLetters = Object.keys(counts).length;

let result = {
  decompressed: decompressed,
  mostFrequent: mostFrequent,
  uniqueLetters: uniqueLetters
};

console.log(result);