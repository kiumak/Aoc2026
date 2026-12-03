const fs = require('fs');

const input = fs.readFileSync('aoc1.txt', 'utf8').trim();

const lines = input.split(/\r?\n/);
const numbers = lines.map(Number).sort();

var table = [];
var count = 0;

for (let i = 1; i < numbers.length; i++) {
    count++;
    if (numbers[i] != numbers[i - 1]) {
        table.push([count, numbers[i - 1]]);
        count = 0;
    }
    
}

table.sort()
var answer2 = table[0][1] * table[1][1] * table[2][1];

table.reverse();
var answer1 = table[0][1] * table[1][1] * table[2][1];

console.log(answer1);
console.log(answer2);