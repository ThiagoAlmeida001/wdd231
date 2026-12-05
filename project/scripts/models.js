const container = document.querySelector('#scooters-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.querySelector('#scooter-modal');
const modalContent = document.querySelector('#modal-content');
const closeModalBtn = document.querySelector('#close-modal');

let allScooters = [];

async function getScooters() {
    try {
        const response = await fetch('data/scooters.json');
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        allScooters = await response.json();
        displayScooters(allScooters);
    } catch (error) {
        console.error('Error loading scooters:', error);
        container.innerHTML = '<p>Sorry, we could not load the scooter catalog right now.</p>';
    }
}

function displayScooters(scooterList) {
    container.innerHTML = '';

    scooterList.forEach(scooter => {
        const card = document.createElement('article');
        card.className = 'scooter-card';

        card.innerHTML = `
            <img src="${scooter.image}" alt="${scooter.name}" loading="lazy" width="300" height="180">
            <span class="badge-tier">${scooter.category}</span>
            <h3>${scooter.name}</h3>
            <ul class="scooter-specs">
                <li><strong>Brand:</strong> ${scooter.brand}</li>
                <li><strong>Range:</strong> ${scooter.range}</li>
                <li><strong>Top Speed:</strong> ${scooter.top_speed}</li>
                <li><strong>Price (Chile):</strong> ${scooter.price_clp}</li>
            </ul>
            <button type="button" class="details-btn">View Specs</button>
        `;

        card.querySelector('.details-btn').addEventListener('click', () => {
            openScooterModal(scooter);
        });

        container.appendChild(card);
    });
}

function openScooterModal(scooter) {
    modalContent.innerHTML = `
        <h2>${scooter.name}</h2>
        <img src="${scooter.image}" alt="${scooter.name}" width="450" height="220">
        <p><strong>Category:</strong> ${scooter.category}</p>
        <p><strong>Motor Power:</strong> ${scooter.motor}</p>
        <p><strong>Max Range:</strong> ${scooter.range}</p>
        <p><strong>Top Speed:</strong> ${scooter.top_speed} <em>(25 km/h legal limit on Santiago bike lanes)</em></p>
        <p><strong>Weight:</strong> ${scooter.weight}</p>
        <p><strong>Suspension &amp; Tires:</strong> ${scooter.suspension}</p>
        <p><strong>Reference Price in Chile:</strong> ${scooter.price_clp}</p>
        <p style="margin-top: 0.75rem;">${scooter.description}</p>
    `;
    modal.showModal();
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => modal.close());
}

if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const selectedCategory = button.getAttribute('data-filter');
        if (selectedCategory === 'all') {
            displayScooters(allScooters);
        } else {
            const filtered = allScooters.filter(s => s.category === selectedCategory);
            displayScooters(filtered);
        }
    });
});

getScooters();
