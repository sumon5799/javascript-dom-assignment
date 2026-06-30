const passwordDisplay = document.getElementById('password');
const generateBtn = document.getElementById('generateBtn');

const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

function generatePassword() {
    let password = "";
    const length = 12; 
    
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }
    
    passwordDisplay.innerText = password;
}

generateBtn.addEventListener('click', generatePassword);