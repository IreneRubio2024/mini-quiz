"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Hej från TypeScript!");
const node_readline_1 = __importDefault(require("node:readline"));
const rl = node_readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout,
});
const question = [
    {
        question: "What is the capital city of Sweden?",
        answer: "Stockholm",
    },
    {
        question: "How many colors are on the Swedish flag?",
        answer: 2,
    },
    {
        question: "Is Sweden part of the European Union?",
        answer: true,
    },
    {
        question: "What is the currency used in Sweden?",
        answer: "Swedish Krona",
    },
    {
        question: "How many months of parental leave are parents entitled to in Sweden?",
        answer: 16,
    },
    {
        question: "Is Sweden known for celebrating Midsummer?",
        answer: true,
    },
    {
        question: "What is the name of the famous Swedish furniture company?",
        answer: "IKEA",
    },
    {
        question: "How many official languages are there in Sweden?",
        answer: 1,
    },
    {
        question: "Is fika a Swedish tradition that involves coffee and pastries?",
        answer: true,
    },
    {
        question: "What is the highest mountain in Sweden?",
        answer: "Kebnekaise",
    },
];
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
function checkAnswer(userAnswer, question, correctAnswers) {
    if (userAnswer.toLocaleLowerCase() === question.answer.toLocaleLowerCase()) {
        console.log("That was correct!");
    }
    else {
        console.log("That was not correct, sorry!");
    }
}
async function main() {
    let correctAnswers = 0;
    for (let i = 0; i < question.length; i++) {
        const correctAnswer = question[i].answer;
        const currentCuestion = question[i].question;
        if (typeof correctAnswer == "string") {
            const answer = await ask(rl, currentCuestion);
            let response = "";
            if (answer.toLocaleLowerCase() == correctAnswer.toLocaleLowerCase()) {
                response = "Rätt!";
                correctAnswers = correctAnswers + 2;
            }
            else {
                response = "Fel! Rätt svar: " + correctAnswer;
                correctAnswers = correctAnswers - 1;
            }
            console.log(response);
        }
        else if (typeof correctAnswer == "number") {
            const answer = await ask(rl, currentCuestion);
            let response = "";
            if (parseInt(answer) == correctAnswer) {
                response = "Rätt!";
                correctAnswers = correctAnswers + 2;
            }
            else {
                response = "Fel! Rätt svar: " + correctAnswer;
                correctAnswers = correctAnswers - 1;
            }
            console.log(response);
        }
        else if (typeof correctAnswer == "boolean") {
            const answer = await ask(rl, currentCuestion);
            let response = "";
            if ((answer.toLocaleLowerCase() == "ja" ||
                answer.toLocaleLowerCase() == "yes") &&
                correctAnswer == true) {
                response = "Rätt!";
                correctAnswers = correctAnswers + 2;
            }
            else if ((answer.toLocaleLowerCase() == "nej" ||
                answer.toLocaleLowerCase() == "no") &&
                correctAnswer == false) {
                response = "Rätt!";
                correctAnswers = correctAnswers + 2;
            }
            else {
                response = "Fel! Rätt svar: " + (correctAnswer ? "ja" : "nej");
                correctAnswers = correctAnswers - 1;
            }
            console.log(response);
        }
    }
    console.log(`You got ${correctAnswers} out of ${question.length} questions correct!`);
    rl.close();
}
main();
