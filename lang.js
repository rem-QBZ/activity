let seconds = 20;

const timer = setInterval(function () {
    console.log(seconds);
    seconds--;

    if (seconds < 0) {
        console.log("Time's up!");
        clearInterval(timer);
    }
}, 1000);