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