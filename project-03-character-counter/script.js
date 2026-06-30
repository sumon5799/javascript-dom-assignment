const textInput = document.getElementById('textInput');
const charCount = document.getElementById('charCount');
const wordCount = document.getElementById('wordCount');
const resetBtn = document.getElementById('resetBtn');

textInput.addEventListener('input', () => {
    const text = textInput.value;
    
    // Character count
    charCount.innerText = text.length;
    
    // Word count
    const words = text.trim().split(/\s+/);
    const filteredWords = words.filter(word => word !== "");
    wordCount.innerText = filteredWords.length;
});

// Reset function
resetBtn.addEventListener('click', () => {
    textInput.value = "";
    charCount.innerText = "0";
    wordCount.innerText = "0";
});