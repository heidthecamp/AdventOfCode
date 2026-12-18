import { readFileSync } from "node:fs";

const forest: Array<Array<string>> = readFileSync('resources/input.txt', "utf-8").split('\n').map(row => row.split(''));

let count = 0;

forest.forEach((row, ri) => {
    if (ri === forest.length) {
        return;
    }
    row.forEach((col, ci) => {
        if (ci === row.length) {
            return;
        }
        if (col === '#'){
            for(let i = 1; ci + i < row.length && i + ri < forest.length; ++i) {
                for (let j = 0; ri + i + j < forest.length && ci - j >= 0 ; ++j){
                    if (
                        forest[ri + j    ][ci + i    ] === '#' &&
                        forest[ri + i    ][ci - j    ] === '#' &&
                        forest[ri + i + j][ci + i - j] === '#' ) {
                            ++count;
                        }
                }
            }
        }
    })
})

console.log(count);