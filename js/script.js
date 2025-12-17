// conto fino a 100

for (let i = 0; i <= 100; i++) {
  let output = i;

  //   1 condizione con i multipli di 3
  if (i % 3 === 0) {
    output = "fizz";
  }

  //   2 condizione con i multipli di 5

  if (i % 5 === 0) {
    output = "buzz";
  }

  //   3 condizione con i multipli di 3 e 5

  if (i % 3 === 0 && i % 5 === 0) {
    output = "FizzBuzz";
  }
  console.log(output);
}
