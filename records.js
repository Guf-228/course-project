export function saveRecord(name, attempts) {
    let records = JSON.parse(localStorage.getItem("records")) || [];

    records.push({ name, attempts, date: new Date().toISOString() });

    // Сортируем по количеству попыток (меньше = лучше)
    records.sort((a, b) => a.attempts - b.attempts);

    // Оставляем только топ-10
    records = records.slice(0, 10);

    localStorage.setItem("records", JSON.stringify(records));
}

export function renderRecords(listElement) {
    let records = JSON.parse(localStorage.getItem("records")) || [];

    listElement.innerHTML = "";

    if (records.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Пока нет рекордов 😔";
        li.style.opacity = "0.6";
        listElement.appendChild(li);
        return;
    }

    records.forEach((rec, i) => {
        const li = document.createElement("li");
        li.textContent = `${i + 1}. ${rec.name} — ${rec.attempts} попыток`;
        listElement.appendChild(li);
    });
}

export function clearAllRecords() {
    localStorage.removeItem("records");
}