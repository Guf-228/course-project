// 📦 подключаем модули
import { startGame, checkNumber, attempts } from "./game.js";
import {
    elements,
    showGameScreen,
    updateMessage,
    updateAttempts,
    clearInput
} from "./ui.js";
import {
    saveRecord,
    renderRecords,
    clearAllRecords
} from "./records.js";

let playerName = "";

// ▶ старт игры
elements.startBtn.addEventListener("click", startGameFlow);

elements.nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") startGameFlow();
});

function startGameFlow() {
    playerName = elements.nameInput.value.trim();

    if (!playerName) {
        alert("Введите имя!");
        return;
    }

    showGameScreen(playerName);
    startGame();
}

// 🎯 угадывание
elements.guessBtn.addEventListener("click", handleGuess);

elements.guessInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleGuess();
});

function handleGuess() {
    const guess = Number(elements.guessInput.value);

    if (isNaN(guess) || guess < 1 || guess > 100) {
        updateMessage("⛔ Введите число от 1 до 100");
        clearInput();
        return;
    }

    const result = checkNumber(guess);

    if (result === "win") {
        updateMessage("🎉 Победа! Вы угадали число!");
        saveRecord(playerName, attempts);
        renderRecords(elements.recordList);
    } else if (result === "higher") {
        updateMessage("⬆ Число больше");
    } else {
        updateMessage("⬇ Число меньше");
    }

    updateAttempts(attempts);
    clearInput();
}

// 🔄 новая игра
elements.newGameBtn.addEventListener("click", () => {
    startGame();
    updateMessage("");
    updateAttempts(0);
});

// 🗑 очистка рекордов
elements.clearRecordsBtn.addEventListener("click", () => {
    if (confirm("Вы действительно хотите очистить все рекорды?")) {
        clearAllRecords();
        renderRecords(elements.recordList);
    }
});

// 🏆 загрузка рекордов при старте страницы
document.addEventListener("DOMContentLoaded", () => {
    renderRecords(elements.recordList);
});