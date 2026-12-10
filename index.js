let count = 0
let prevCount = ""
let total = 0

function add() {
    count++
    document.getElementById("count-el").textContent = count
}

function save() {
    if (count > 0) {
        prevCount += count + " - "
        document.getElementById("prev-count-el").textContent = "Previous count: " + prevCount

        // update total
        total += count
        document.getElementById("total-el").textContent = "Total: " + total

        // reset counter to 0
        resetCounter()
    }
}


function resetCounter() {
    count = 0
    document.getElementById("count-el").textContent = count
}

function reset() {
    resetCounter()
    total = 0
    prevCount = ""
    document.getElementById("total-el").textContent = "Total: " + 0
    document.getElementById("prev-count-el").textContent = "Previous count: "
}