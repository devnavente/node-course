function isPrime(num) {
    if (num <= 1) return false; // negatives, 0 and 1 are not prime numbers
    if (num <= 3) return true;  // 2 and 3 are prime numbers

    if (num % 2 === 0 || num % 3 === 0) return false; // eliminate multiples of 2 and 3

    const sqrt = Math.floor(Math.sqrt(num)); // calculate the square root of the number

    for (let i = sqrt; i > 3; i--) {
        if (num % i === 0) return false; // if num is divisible by any number up to its square root, it's not prime
    }

    return true; // if num is not divisible by its square root, it's prime
}

module.exports = { isPrime }