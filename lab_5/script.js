const UPPER = "А-ЯІЇЄҐ";
const LOWER = "а-яіїєґ'";

const rules = [
    {
        id: "pib",
        label: "ПІБ",
        regex: new RegExp(`^[${UPPER}][${LOWER}]+(-[${UPPER}][${LOWER}]+)? [${UPPER}]\\.[${UPPER}]\\.$`),
    },
    {
        id: "idcard",
        label: "ID-card",
        // ТТ №ЧЧЧЧЧЧ
        regex: new RegExp(`^[${UPPER}]{2} №\\d{6}$`),
    },
    {
        id: "faculty",
        label: "Факультет",
        regex: new RegExp(`^[${UPPER}]{4}$`),
    },
    {
        id: "birth",
        label: "Дата народження",
        // ЧЧ.ЧЧ.ЧЧЧЧ  (день 01-31, місяць 01-12, рік 1900-2026)
        regex: /^(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.(19\d{2}|20[01]\d|202[0-6])$/,
        check: isValidPastDate,
    },
    {
        id: "address",
        label: "Адреса",
        // м. ЧЧЧЧЧЧ
        regex: /^м\. \d{6}$/,
    },
];

// перевірка, що дата реально існує (напр. не 31.02) і не в майбутньому
function isValidPastDate(value) {
    const [day, month, year] = value.split(".").map(Number);
    const date = new Date(year, month - 1, day);
    const exists = date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;
    return exists && date <= new Date();
}

const form = document.getElementById("student-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = [];
    let hasErrors = false;

    rules.forEach((rule) => {
        const input = document.getElementById(rule.id);
        const row = input.closest(".form-row");
        const value = input.value.trim();

        if (rule.regex.test(value) && (!rule.check || rule.check(value))) {
            row.classList.remove("error");
            data.push({ label: rule.label, value });
        } else {
            row.classList.add("error");
            hasErrors = true;
        }
    });

    if (hasErrors) {
        message.textContent = "Є помилки — виправте виділені рядки.";
        message.className = "message bad";
        return;
    }

    message.textContent = "";
    message.className = "message";
    showResultWindow(data);
});

// прибираємо підсвітку, коли користувач виправляє поле
form.addEventListener("input", (event) => {
    event.target.closest(".form-row")?.classList.remove("error");
});

function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (ch) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[ch]));
}

function showResultWindow(data) {
    const win = window.open("", "result", "width=420,height=360");

    if (!win) {
        alert(data.map((d) => `${d.label}: ${d.value}`).join("\n"));
        return;
    }

    const rows = data
        .map((d) => `<tr><th>${escapeHtml(d.label)}</th><td>${escapeHtml(d.value)}</td></tr>`)
        .join("");

    win.document.open();
    win.document.write(`<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="UTF-8">
<title>Введені дані</title>
<style>
    body { font-family: Arial, sans-serif; margin: 20px; }
    table { border-collapse: collapse; }
    th, td { border: 1px solid #333; padding: 6px 12px; text-align: left; }
    th { background: #eee; }
</style>
</head>
<body>
<h2>Введені дані</h2>
<table>${rows}</table>
</body>
</html>`);
    win.document.close();
}

// ================= Завдання 2 =================
// Варіант 4: клітинка №4; dblclick -> зміна кольору побічної діагоналі

const SIZE = 6;
const VARIANT = 4;

const grid = document.getElementById("grid");
const palette = document.getElementById("palette");

let num = 1;
for (let i = 0; i < SIZE; i++) {
    const tr = document.createElement("tr");
    for (let j = 0; j < SIZE; j++) {
        const td = document.createElement("td");
        td.textContent = num;
        if (i + j === SIZE - 1) td.classList.add("anti-diagonal");
        tr.appendChild(td);
        num++;
    }
    grid.appendChild(tr);
}

function randomColor() {
    return "#" + Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, "0");
}

const target = grid.querySelectorAll("td")[VARIANT - 1];
target.classList.add("target");

// наведення — випадковий колір
target.addEventListener("mouseover", () => {
    target.style.backgroundColor = randomColor();
});

// click — колір з палітри
target.addEventListener("click", () => {
    target.style.backgroundColor = palette.value;
});

// dblclick — зміна кольору клітинок побічної діагоналі
target.addEventListener("dblclick", () => {
    grid.querySelectorAll("td.anti-diagonal").forEach((td) => {
        td.style.backgroundColor = randomColor();
    });
});
