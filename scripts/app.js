"use strict";
var Color;
(function (Color) {
    Color["Red"] = "red";
    Color["Green"] = "green";
    Color["Blue"] = "blue";
})(Color || (Color = {}));
let defaultUserName = 'Аліна';
let defaultUserAge = 22;
const element = document.querySelector('.sectionn');
function greet(name, age) {
    return `Привіт, ${name}! Тобі ${age} років.`;
}
function isOnlySameLetters(str) {
    if (str.length === 0)
        return false;
    const ukrainianRegex = /^[А-ЩЬЮЯЄІЇҐа-щьюяєіїґ'’\-\s]+$/;
    return ukrainianRegex.test(str);
}
function greetExtended(name, age, hobby, experience) {
    let err = 0;
    const nameRep = document.getElementById('incorrectName');
    const ageRep = document.getElementById('incorrectAge');
    const expRep = document.getElementById('incorrectExp');
    const ansRep = document.getElementById('incorrectAns');
    const hobbyRep = document.getElementById('incorrectHobby');
    if (experience < 0 && expRep) {
        expRep.textContent = "Неправильно вказаний досвід";
        err = 1;
    }
    else if (expRep) {
        expRep.textContent = "";
    }
    if (age < 4 && ageRep) {
        ageRep.textContent = "Тобі точно не менше 4 років";
        err = 1;
    }
    else if (ageRep) {
        ageRep.textContent = "";
    }
    if ((name.length == 0 || !isOnlySameLetters(name)) && nameRep) {
        nameRep.textContent = "Неправильно вказане ім'я";
        err = 1;
    }
    else if (nameRep) {
        nameRep.textContent = "";
    }
    if (ansRep && (age < experience)) {
        ansRep.textContent = "Досвід не може бути більше віку";
        err = 1;
    }
    else if (ansRep) {
        ansRep.textContent = "";
    }
    if (hobby.length == 0 && hobbyRep) {
        hobbyRep.textContent = "Це обов'язкове поле";
    }
    else if (hobbyRep) {
        hobbyRep.textContent = "";
    }
    if (err) {
        err = 0;
        return '';
    }
    let experienceMessage;
    if (experience > 5) {
        experienceMessage = `Вау, ти справжній експерт у ${hobby}!`;
    }
    else if (experience > 0) {
        experienceMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
    }
    else {
        experienceMessage = `Все попереду! Починати нове хобі — це цікаво.`;
    }
    return `Привіт, ${name}! Тобі ${age} років. Твоє хобі — ${hobby}. ${experienceMessage}`;
}
document.getElementById('runButton').addEventListener('click', () => {
    const nameInput = document.getElementById('nameInput').value;
    const ageInput = parseInt(document.getElementById('ageInput').value);
    const hobbyInput = document.getElementById('hobbyInput').value;
    const experienceInput = parseInt(document.getElementById('experienceInput').value) || 0;
    const selectedColor = document.getElementById('colorSelect').value;
    const greetingMessage = greetExtended(nameInput, ageInput, hobbyInput, experienceInput);
    if (greetingMessage == '') {
        return 0;
    }
    const colorValues = Object.values(Color);
    let listItems = '';
    for (const color of colorValues) {
        listItems += `<li>${color}</li>`;
    }
    const resultDiv = document.getElementById('resultBlock');
    resultDiv.innerHTML = `
    <br><p>${greetingMessage}</p><br>
    <p>Доступні кольори (Enum):</p><br>
    <ul>${listItems}</ul>
  `;
    document.documentElement.style.setProperty('--color', selectedColor);
});
// Які курси такі і сайти :)
// Також можете будьласка відкрити мені курс по верстці в мене залишилось лише останнє завдання.
