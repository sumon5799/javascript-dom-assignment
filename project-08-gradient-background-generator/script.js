const body = document.body;
const cssCode = document.getElementById('cssCode');
const generateBtn = document.getElementById('generateBtn');

function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

generateBtn.addEventListener('click', () => {
    const color1 = getRandomColor();
    const color2 = getRandomColor();
    
    const gradient = `linear-gradient(to right, ${color1}, ${color2})`;
    
    body.style.background = gradient;
    cssCode.innerText = `background: ${gradient};`;
});