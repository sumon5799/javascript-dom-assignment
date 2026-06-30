const birthDateInput = document.getElementById('birthDate');
const calcBtn = document.getElementById('calcBtn');
const resultDisplay = document.getElementById('result');

calcBtn.addEventListener('click', () => {
    const birthDate = new Date(birthDateInput.value);
    const today = new Date();

    if (!birthDateInput.value) {
        resultDisplay.innerText = "Please select a date!";
        return;
    }

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    resultDisplay.innerText = `Your Age: ${age} Years`;
});