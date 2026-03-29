const searchInput = document.getElementById("search-bar");
const searchBtn = document.getElementById("search-button");
const showAllBtn = document.getElementById("show-all-button");
const resultsContainer = document.querySelector(".results");
const loader = document.getElementById("loader");

let allPhones = [];
let showingAll = false;
const INITIAL_LIMIT = 6;

function showLoader() {
    loader.classList.add("active");
}

function hideLoader() {
    loader.classList.remove("active");
}

function displayPhones(phones) {
    resultsContainer.innerHTML = "";
    allPhones = phones;

    if (phones.length === 0) {
        resultsContainer.innerHTML = "<p>No results found, please try again</p>";
        showAllBtn.style.display = "none";
        return;
    }

    const phonesToShow = showingAll ? phones : phones.slice(0, INITIAL_LIMIT);

    phonesToShow.forEach(phone => {
        const card = document.createElement("div");
        card.classList.add("phone-card");

        card.innerHTML = `
            <img src="${phone.image}" alt="${phone.phone_name}">
            <h3>${phone.phone_name}</h3>
            <p>${phone.brand}</p>
            <button class="button details-btn">SHOW DETAILS</button>
        `;

        card.querySelector(".details-btn").addEventListener("click", () => {
            showDetails(phone);
        });

        resultsContainer.appendChild(card);
    });

    if (phones.length > INITIAL_LIMIT) {
        showAllBtn.style.display = "block";
        showAllBtn.textContent = showingAll ? "SHOW LESS" : "SHOW ALL";
    } else {
        showAllBtn.style.display = "none";
    }
}

showAllBtn.addEventListener("click", () => {
    showingAll = !showingAll;
    displayPhones(allPhones);
});

function loadInitialPhones() {
    showingAll = false;

    const initialPhones = phoneData.data.filter(phone =>
        phone.phone_name.toLowerCase().includes("galaxy") ||
        phone.phone_name.toLowerCase().includes("galaxy a21s") ||
        phone.phone_name.toLowerCase().includes("pad")
    );

    displayPhones(initialPhones);
}

function searchPhones() {
    showLoader();
    showingAll = false;

    setTimeout(() => {
        const query = searchInput.value.toLowerCase();

        const filtered = phoneData.data.filter(phone =>
        phone.brand.toLowerCase().includes(query) ||
        phone.phone_name.toLowerCase().includes(query)
    );

        displayPhones(filtered);

        hideLoader();
    }, 800);
}

searchBtn.addEventListener("click", searchPhones);

searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchPhones();
    }
});

function showDetails(phone) {
    const oldModal = document.querySelector(".modal");
    if (oldModal) oldModal.remove();

    const modal = document.createElement("div");
    modal.classList.add("modal");

    modal.innerHTML = `
        <div class="modal-content">
            <img class="modal-img"src="${phone.image}" alt="${phone.phone_name}">
            <h2 class="modal-title">${phone.phone_name}</h2>
            <p class="modal-subtitle"><strong>Brand:</strong> ${phone.brand}</p>
            <p class="modal-info">${phone.info}</p>
            <button class="close-btn">CLOSE</button>
        </div>
    `;

    document.body.appendChild(modal);

    setTimeout(() => {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }, 10);

    modal.querySelector(".close-btn").addEventListener("click", () => {
        modal.classList.remove("active");

        document.body.style.overflow = "auto";

        setTimeout(() => {
            modal.remove();
        }, 300);
    });
}

window.addEventListener("DOMContentLoaded", () => {
    hideLoader();
    loadInitialPhones();
});