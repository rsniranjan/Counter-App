let count = 0;

const counterDisplay = document.getElementById("counter");

function updateCounter() {
    counterDisplay.textContent = count;

    // Change color based on value
    if (count > 0) {
        counterDisplay.style.color = "green";
    } else if (count < 0) {
        counterDisplay.style.color = "red";
    } else {
        counterDisplay.style.color = "#333";
    }
}

function increaseCounter() {
    count++;
    updateCounter();
}

function decreaseCounter() {
    count--;
    updateCounter();
}

function resetCounter() {
    count = 0;
    updateCounter();
}