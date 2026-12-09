console.log("A");

setTimeout(() => {
    console.log("B");

    setTimeout(() => {
        console.log("C");
    }, 2000);

}, 2000);

console.log("D");