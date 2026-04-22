function* fibonacciGenerator1(num) {
    yield 0;
    if(1<num) 
        yield 1;
    let [prev, curr] = [0, 1];
    for (let i = 2; i < num; i++) {
        [prev, curr] = [curr, prev + curr];
        yield curr;
    }
}

let f1 = fibonacciGenerator1(10);
for (var number of f1) 
    console.log(number)

// -------------------------------

function* fibonacciGenerator2(num) {
    yield 0;
    if(1<num) 
        yield 1;

    let [prev, curr] = [0, 1];
    while (curr <= num) {
        [prev, curr] = [curr, prev + curr];
        yield curr;
    }
}

let f2 = fibonacciGenerator2(10);

for (var number of f2) 
    console.log(number)
