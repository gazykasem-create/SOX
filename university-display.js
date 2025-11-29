document.addEventListener('DOMContentLoaded', () => {
    const universitiesContainer = document.getElementById('universities-container');
    
    function displayUniversities(region = 'all') {
        if (!universitiesContainer) return;
        
        universitiesContainer.innerHTML = '';
        
        Object.entries(universityPrograms).forEach(([name, details]) => {
            if (region === 'all' || details.region === region) {
                const card = createUniversityCard(name, details);
                universitiesContainer.appendChild(card);
            }
        });
    }
    
    function createUniversityCard(name, details) {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow';
        
        card.innerHTML = `
            <h3 class="text-2xl font-bold text-gray-800 mb-4">${name}</h3>
            <div class="mb-4">
                <p class="text-gray-600"><span class="font-semibold">Location:</span> ${details.location}</p>
                <p class="text-gray-600"><span class="font-semibold">Language:</span> ${details.language}</p>
                <p class="text-gray-600"><span class="font-semibold">Fees:</span> ${details.fees}</p>
            </div>
            <div class="programs-section">
                <h4 class="text-xl font-semibold text-blue-600 mb-3">Programs:</h4>
                ${Object.entries(details.programs).map(([level, programs]) => `
                    <div class="mb-4">
                        <h5 class="font-semibold text-gray-700 mb-2">${level}:</h5>
                        <ul class="list-disc pl-5 text-gray-600">
                            ${programs.map(program => `<li>${program}</li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
            <a href="university-detail.html?name=${encodeURIComponent(name)}" 
               class="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                View Details
            </a>
        `;
        
        return card;
    }
    
    // Initialize filters
    const filterButtons = document.querySelectorAll('.region-filter');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const region = button.dataset.region;
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            displayUniversities(region);
        });
    });
    
    // Initial display
    displayUniversities();
});