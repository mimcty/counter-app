let count = 0;
let prevCount = [];
let total = 0;

// element variables
const countEl = document.getElementById("count-el");
const prevCountEl = document.getElementById("prev-count-el");
const totalEl = document.getElementById("total-el");

function add() {
    count++;
    render();
}

function save() {
    if (count > 0) {
        prevCount.push(count);
        total += count;
        resetCounter();
        render();
    }
}

function resetCounter() {
    count = 0;
    render();
}

function reset() {
    total = 0;
    prevCount = [];
    resetCounter();
}

function render() {
    countEl.textContent = count;
    prevCountEl.textContent = "Previous count: " + prevCount.join(" - ");
    totalEl.textContent = "Total: " + total;
}