
const lights = $(".light"); 
const themeSong = $("#audio")[0]; 

let currentIndex = 0;
let direction = "RIGHT"; 
let intervalId = null;

const updateKnightRider = () => {

    lights.css("background-color", "white");

    const fadeColors = ["#ff0000", "#ff3333", "#ff6666", "#ff9999", "#ffcccc"];

    if (direction === "RIGHT") {

        for (let i = 0; i < fadeColors.length; i++) {
            if (currentIndex - i >= 0) {
                $(lights[currentIndex - i]).css("background-color", fadeColors[i]);
            }
        }

        currentIndex++;
        if (currentIndex >= lights.length) {
            direction = "LEFT";
            currentIndex = lights.length - 1;
        }
        
    } else {
       for (let i = 0; i < fadeColors.length; i++) {
            if (currentIndex + i < lights.length) {
                $(lights[currentIndex + i]).css("background-color", fadeColors[i]);
            }
        }

        currentIndex--;
        if (currentIndex < 0) {
            direction = "RIGHT";
            curren tIndex = 0;
        }
    }
};

$("#btnStart").click(() => {
    if (intervalId === null) {
        intervalId = setInterval(updateKnightRider, 120); 
        themeSong.play(); 
    }
});

$("#btnStop").click(() => {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
        themeSong.pause(); 
        themeSong.currentTime = 0;
    }
});

const display = document.getElementById('display');

function clickButton(value) {
    if (value === 'c') {
        display.value = "";
    } 
    else if (value === '=') {
        try {

            if (display.value !== "") {
                display.value = eval(display.value);
            }
        } catch (error) {
            display.value = "Error";
            setTimeout(() => display.value = "", 1500);
        }
    } 
    else {
        display.value += value;
    }
}
