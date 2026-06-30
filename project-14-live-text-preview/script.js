const userInput = document.getElementById('userInput');
const previewText = document.getElementById('previewText');

userInput.addEventListener('input', function() {
    const text = userInput.value;
    
    if (text === "") {
        previewText.innerText = "Type Something...";
    } else {
        previewText.innerText = text;
    }
});