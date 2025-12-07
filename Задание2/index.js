const task1 = "Сколько будет 2 + 2?"
const task2 = "Сколько будет 2 * 2?"
const task3 = "У Пети было 5 яблок. 3 из них он съел, 1 отдал другу. Сколько яблок у Пети осталось?"
const task4 = "У Маши было 10 конфет. 2 она съела, 1 отдала другу. После мама дала Маше еще 5 конфет. Сколько в итоге конфет осталось у Маши?"
const task5 = "Сколько будет 2 + 2 * 2?"


const answer1 = 4
const answer2 = 4
const answer3 = 1
const answer4 = 12
const answer5 = 6


let correctAnswers = 0;
let incorrectAnswers = 0;

let userAnswer1 = prompt(task1);
if (Number(userAnswer1) === answer1) {
  alert("Ответ верный");
  correctAnswers += 1;
} else {
  alert("Ответ неверный");
  incorrectAnswers += 1;
}

let userAnswer2 = prompt(task2);
if (Number(userAnswer2) === answer2) {
  alert("Ответ верный");
  correctAnswers += 1;
} else {
  alert("Ответ неверный");
  incorrectAnswers += 1;
}

let userAnswer3 = prompt(task3);
if (Number(userAnswer3) === answer3) {
  alert("Ответ верный");
  correctAnswers += 1;
} else {
  alert("Ответ неверный");
  incorrectAnswers += 1;
}

let userAnswer4 = prompt(task4);
if (Number(userAnswer4) === answer4) {
  alert("Ответ верный");
  correctAnswers += 1;
} else {
  alert("Ответ неверный");
  incorrectAnswers += 1;
}

let userAnswer5 = prompt(task5);
if (Number(userAnswer5) === answer5) {
  alert("Ответ верный");
  correctAnswers += 1;
} else {
  alert("Ответ неверный");
  incorrectAnswers += 1;
}

alert(
  `Конец теста! Правильные ответы - ${correctAnswers}; Неправильные ответы - ${incorrectAnswers}.`
)