const target = 1000000000

let ans = 0 
let startTime = Date.now();

for (let i = 0; i<= target; i++) {
    ans += i
}

const endTime = Date.now();
console.log(`Total sum: ${endTime - startTime}`);
console.log(ans)