let count = 1;

const intervalId = setInterval (() => {
    console.log("Count:", count);

    count++;

    if(count > 5) {
      clearInterval(intervalId);
      console.log("Time stopped");
    }
}, 1000);

