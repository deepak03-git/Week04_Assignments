function factorial(n: number): number {
    if (n < 0) {
        throw new Error("Input must be a non-negative integer")
    };
    let i = 1;
    let result = 1;
    for (i = 1; i <= n; i++) {
        result = result * i
    }
    return result;
}
console.log(factorial(5));
try {
    console.log(factorial(-5));
} catch (e) {
    console.log("Error: negative number not allowed")

}