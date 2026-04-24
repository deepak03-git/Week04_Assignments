function fibonacci(n: number): number {
    let a = 0;
    let b = 1;
    if (n === 0) return 0;
    if (n === 1) return 1;
    for (let i = 2; i <= n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}
console.log(fibonacci(0));
console.log(fibonacci(1)); 
console.log(fibonacci(5)); 
console.log(fibonacci(7));
console.log(fibonacci(10)); 