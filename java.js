// Math.random: used to select random numbers
// floor: approximate the number to a whole number

let secretNumber = Math.floor(Math.random() * 10) + 1
let attemptCount = 0;

let guessBtn = document.getElementById("guessBtn")
let restartBtn = document.getElementById("restartBtn")
let guessInput = document.getElementById("guessInput");


guessBtn.addEventListener("click", checkGuess);
restartBtn.addEventListener("click", restartGame)


guessInput.addEventListener("keydown", function(event) {
    if(event.key === "Enter") {
        checkGuess()
    }
})

function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");
    let attempts = document.getElementById("attempts");


    attemptCount++

    if (guess === secretNumber) {
        message.textContent = "Correct you guessed the number"
        message.style.color = "green";
    } 
    else if (guess > secretNumber) {
        message.textContent = "Number too high, try again"
        message.style.color = "red";
    }
    else {
        message.textContent = "Number too low"
        message.style.color = "red";
    }

    attempts.textContent = "Attempted:" + " " + attemptCount
}

function restartGame() {
    secretNumber = Math.floor(Math.random() * 10) + 1
    attemptCount = 0;
    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "";
    document.getElementById("guessInput").value = "";

}