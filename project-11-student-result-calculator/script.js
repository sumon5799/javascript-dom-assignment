document.getElementById('calcBtn').addEventListener('click', () => {
    const subjects = ['bangla', 'english', 'math', 'science', 'social'];
    let total = 0;
    let isValid = true;

    subjects.forEach(id => {
        const val = parseFloat(document.getElementById(id).value);
        if (isNaN(val)) isValid = false;
        total += val;
    });

    if (!isValid) {
        alert("Please enter all marks!");
        return;
    }

    const average = total / subjects.length;
    let grade = "";

    if (average >= 90) grade = "A+";
    else if (average >= 80) grade = "A";
    else if (average >= 70) grade = "B";
    else if (average >= 60) grade = "C";
    else grade = "F";

    document.getElementById('total').innerText = `Total: ${total}`;
    document.getElementById('average').innerText = `Average: ${average.toFixed(2)}`;
    document.getElementById('grade').innerText = `Grade: ${grade}`;
});