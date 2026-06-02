function pipe(...fns) {
    return (input) => fns.reduce((value, fn) => fn(value), input);
}

function memoize(fn) {
    const cache = new Map();

    return function (...args) {
        const key = JSON.stringify(args);

        if (cache.has(key)) {
            return cache.get(key);
        }

        const result = fn(...args);
        cache.set(key, result);
        return result;
    };
}

function debounce(fn, delay) {
    let timeoutId;

    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
}

async function retry(fn, maxAttempts = 3) {
    let lastError;

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        try {
            return await fn();
        } catch (error) {
            lastError = error;
        }
    }

    throw lastError;
}

if (require.main === module) {
    const processValue = pipe(
        x => x * 2,
        x => x + 10,
        x => x.toString(),
        x => "Kết quả: " + x
    );

    console.log(processValue(5));

    const expensiveCalc = memoize((n) => {
        console.log("Đang tính...");
        let result = 0;
        for (let i = 0; i < n; i += 1) {
            result += i;
        }
        return result;
    });

    console.log(expensiveCalc(1000000));
    console.log(expensiveCalc(1000000));

    const search = debounce((query) => {
        console.log("Searching:", query);
    }, 500);

    search("h");
    search("ho");
    search("hoc");

    retry(async () => {
        return "ok";
    }).then(console.log);
}

module.exports = {
    pipe,
    memoize,
    debounce,
    retry
};