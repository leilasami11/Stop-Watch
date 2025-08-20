let hours = document.getElementById('hour');
let minutes = document.getElementById('minute');
let seconds = document.getElementById('second');
let millisec = document.getElementById('milli');
let startBtn = document.getElementById('start');
let stopBtn = document.getElementById('stop');
let resetBtn = document.getElementById('reset');
let hr = 0, min = 0, sec = 0, ms = 0;
let isRunning = false;
let timer  = null;

//  Render Time function
function renderTime(){
    hours.innerHTML = hr < 10 ? "0" + hr : hr;
    minutes.innerHTML = min < 10 ? "0" + min : min;
    seconds.innerHTML = sec < 10 ? "0" + sec : sec;
    millisec.innerHTML = ms < 10 ? "0" + ms : ms;
}
renderTime();

//  Tick function
function teck(){
    ms++;
    if(ms === 100){
        ms = 0;
        sec++;
    }
    if(sec === 60){
        sec = 0;
        min++;
    }
    if(min === 60){
        min = 0;
        hr++;
    }
    renderTime();
}

//  start function
startBtn.addEventListener("click",function(){
    if (!isRunning){    
            isRunning = true;
            timer = setInterval(teck,10);
        }
});
    
//  stop function
stopBtn.addEventListener("click",function(){
    if(isRunning){
        clearInterval(timer);
        isRunning = false;
    }
});

//  reset function
resetBtn.addEventListener("click",function(){
    clearInterval(timer);
    hr = 0, min = 0, sec = 0, ms = 0;
    isRunning = false;
    renderTime();
});