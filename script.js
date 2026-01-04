let ms = 0;
let timer = null;


function start() {
    if (timer) return;

    timer = setInterval(function () {
        ms += 10;

        let minutes = Math.floor(ms / 60000);
        let seconds = Math.floor((ms % 60000) / 1000);
        let milliseconds = ms % 1000;

        let m = String(minutes).padStart(2, "0");
        let s = String(seconds).padStart(2, "0");
        let msf = String(milliseconds).padStart(3, "0");

        document.querySelector(".time").innerText = `${m}:${s}:${msf}`;

    }, 10);
}

function stop() {
    clearInterval(timer);
    timer = null;
}

function reset() {
    clearInterval(timer);
    timer = null;
    ms = 0;
    document.querySelector(".time").innerText = "00:00:000";
}


