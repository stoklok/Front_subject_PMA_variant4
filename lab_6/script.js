const API_URL = "https://randomuser.me/api/?results=5";

const fields = [
    { label: "Name", get: (u) => `${u.name.first} ${u.name.last}` },
    { label: "City", get: (u) => u.location.city },
    { label: "Postcode", get: (u) => u.location.postcode },
    { label: "Phone", get: (u) => u.phone },
];

const button = document.getElementById("download");
const statusText = document.getElementById("status");
const container = document.getElementById("users");

button.addEventListener("click", () => {
    button.disabled = true;
    statusText.textContent = "loading...";
    statusText.classList.remove("error");

    fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            renderUsers(data.results);
            statusText.textContent = "success!";
        })
        .catch((error) => {
            statusText.textContent = `error: ${error.message}`;
            statusText.classList.add("error");
        })
        .finally(() => {
            button.disabled = false;
        });
});

function renderUsers(users) {
    container.innerHTML = "";

    users.forEach((user) => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = user.picture.large;
        img.alt = `${user.name.first} ${user.name.last}`;
        card.appendChild(img);

        const info = document.createElement("div");
        info.className = "info";

        fields.forEach((field) => {
            const p = document.createElement("p");
            p.textContent = `${field.label}: ${field.get(user)}`;
            info.appendChild(p);
        });

        card.appendChild(info);
        container.appendChild(card);
    });
}
