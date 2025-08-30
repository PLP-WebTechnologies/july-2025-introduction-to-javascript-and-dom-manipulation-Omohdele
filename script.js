// script.js
// JavaScript Assignment

// =========================
// Part 1: Variable Declarations and Conditionals
// =========================
let userName = "Student";
let score = 85;
let passed = false;

if (score >= 50) {
    passed = true;
} else {
    passed = false;
}

// =========================
// Part 2: Custom Functions
// =========================
// Function 1: Greet the user
function greetUser(name) {
    return `Hello, ${name}!`;
}

// Function 2: Calculate grade
function getGrade(score) {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    return "F";
}

// =========================
// Part 3: Loop Examples
// =========================
// Loop 1: For loop to list numbers
let numbers = "Numbers: ";
for (let i = 1; i <= 5; i++) {
    numbers += i + " ";
}

// Loop 2: While loop to add items to an array
let items = [];
let count = 0;
while (count < 3) {
    items.push(`Item ${count + 1}`);
    count++;
}

// =========================
// Part 4: DOM Interactions
// =========================
// Interaction 1: Display greeting in #output
const outputDiv = document.getElementById("output");
outputDiv.textContent = greetUser(userName) + ` You scored ${score} (${getGrade(score)}). Passed: ${passed}`;

// Interaction 2: Button click to show a message
const btn1 = document.getElementById("btn1");
btn1.addEventListener("click", function() {
    outputDiv.textContent = "Button clicked! Welcome to the assignment.";
});

// Interaction 3: Button click to add items to list
const btn2 = document.getElementById("btn2");
const itemList = document.getElementById("itemList");
btn2.addEventListener("click", function() {
    itemList.innerHTML = "";
    for (let item of items) {
        const li = document.createElement("li");
        li.textContent = item;
        itemList.appendChild(li);
    }
});
