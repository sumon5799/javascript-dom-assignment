let randomNumber = Math.floor(Math.random() * 100) + 1;
const userGuess = document.getElementById('userGuess');
const guessBtn = document.getElementById('guessBtn');
const message = document.getElementById('message');
const resetBtn = document.getElementById('resetBtn');

guessBtn.addEventListener('click', () => {
    const guess = parseInt(userGuess.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        message.innerText = "Please enter a valid number (1-100).";
        message.style.color = "red";
        return;
    }

    if (guess === randomNumber) {
        message.innerText = "Correct Answer! 🎉";
        message.style.color = "green";
        guessBtn.disabled = true;
        resetBtn.classList.remove('hidden');
    } else if (guess > randomNumber) {
        message.innerText = "Too High! Try again.";
        message.style.color = "orange";
    } else {
        message.innerText = "Too Low! Try again.";
        message.style.color = "orange";
    }
});

resetBtn.addEventListener('click', () => {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    userGuess.value = "";
    message.innerText = "";
    guessBtn.disabled = false;
    resetBtn.classList.add('hidden');
});