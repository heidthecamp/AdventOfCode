import * as fs from "fs";

const track:String = "roygbv";

let program:String = fs.readFileSync("resources/input.txt", "utf-8");

let current = 'r';
let total = 0;

const reversRainbow = "rvbgyo"
function comp(a: string, b: string) {
    if (reversRainbow.indexOf(a) > reversRainbow.indexOf(b)){
        return 1;
    }
    return -1;
}

let stops = program.split('').sort(comp);

console.log(stops.join(''));

for (let i = 0;i < stops.length; ++i) {
    let dist = (track.indexOf(stops[i])) - (track.indexOf(current));
    current = stops[i];

    if (dist < 1) {
        dist += 6;
    }

    total += dist;
}

console.log(`total: ${total}`);
