// Calculator Functions
function add() {
    let a = Number(num1.value);
    let b = Number(num2.value);
    calcResult.innerText = "Result: " + (a + b);
}

function subtract() {
    let a = Number(num1.value);
    let b = Number(num2.value);
    calcResult.innerText = "Result: " + (a - b);
}

function multiply() {
    let a = Number(num1.value);
    let b = Number(num2.value);
    calcResult.innerText = "Result: " + (a * b);
}

function divide() {
    let a = Number(num1.value);
    let b = Number(num2.value);
    calcResult.innerText = b === 0 ? "Cannot divide by zero" : "Result: " + (a / b);
}

function square() {
    let a = Number(num1.value);
    calcResult.innerText = "Result: " + (a * a);
}

function cube() {
    let a = Number(num1.value);
    calcResult.innerText = "Result: " + (a * a * a);
}

// Marks Calculator
function calculateMarks() {
    let marks = [
        Number(m1.value),
        Number(m2.value),
        Number(m3.value),
        Number(m4.value),
        Number(m5.value)
    ];

    let totalMarks = marks.reduce((a, b) => a + b, 0);
    let percentage = (totalMarks / 500) * 100;

    let grade = "";
    if (percentage >= 80) grade = "A";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 40) grade = "C";
    else grade = "Fail";

    total.innerText = "Total Marks: " + totalMarks;
    percentage.innerText = "Percentage: " + percentage.toFixed(2) + "%";
    grade.innerText = "Grade: " + grade;
}