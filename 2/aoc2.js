const { log } = require('console');
const fs = require('fs');

const input = fs.readFileSync('aoc2.txt', 'utf-8').trim().split('');

const path = ['r', 'o', 'y', 'g', 'b', 'v'];

function Counting(tab) {
    var count = 0;
    var pathcount = 1;
    tab.forEach(element => {
        while (true) {
            if (pathcount >= path.length) {
                pathcount = 0;
            }
            if (element == path[pathcount]) {
                pathcount++;
                count++;
                break;
            }
            count++;
            pathcount++;
        }
    });
    console.log(count);
}

// part 1 answer
Counting(input);

const path2 = ['o', 'y', 'g', 'b', 'v', 'r'];

var table = [];
path2.forEach(element => {
    for (let i = 0; i <= input.length; i++) {
        if (element == input[i]) {
            table.push(input[i])
        }
    }
});
table.reverse()

// part 2 answer
Counting(table);