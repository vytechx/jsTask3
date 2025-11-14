import { increment, reset } from './counter.js';

document.getElementById('count').textContent = reset();

document.getElementById('incrementBtn').addEventListener('click', () => {
    document.getElementById('count').textContent = increment();
});

document.getElementById('resetBtn').addEventListener('click', () => {
    document.getElementById('count').textContent = reset();
});


const form = document.getElementById('form');
const input = document.getElementById('testInput');
const errorElem = document.getElementById('error');
const welcomeElem = document.getElementById('welcome');

form.addEventListener('submit', (event) => {
    errorElem.textContent = "";
    welcomeElem.textContent = "";
    if (input.value.length >= 3) {
        welcomeElem.textContent = `Welcome, ${input.value}!`;
        input.value = "";
    }
    else {
        errorElem.style.color = "red";
        errorElem.textContent = "Input must be at least 3 characters long.";
    }
    event.preventDefault(); // To preserve the submit button functionality but prevent page reload to show the messages, 
                            // the submit button does not actually submit the form, 
                            // but this functionality can be added later if needed using javaScript

});