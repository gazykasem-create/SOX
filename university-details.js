import universityPrograms from '../data/university-programs.js';

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const universityName = urlParams.get('name');
    
    if (universityName && universityPrograms[universityName]) {
        displayUniversityDetails(universityName);
    } else {
        showError();
    }
});

function displayUniversityDetails(universityName) {
    const university = universityPrograms[universityName];
    const template = document.getElementById('university-template').innerHTML;
    
    let programsHtml = '';
    Object.entries(university.programs).forEach(([category, programs]) => {
        programsHtml += `
            <div class="bg-gray-50 p-4 rounded-lg">
                <h3 class="text-xl font-semibold text-gray-800 mb-3">${category}</h3>
                <ul class="space-y-2">
                    ${programs.map(program => `
                        <li class="flex items-center text-gray-700">
                            <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            ${program}
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    });

    const html = template
        .replace('%UNIVERSITY_NAME%', universityName)
        .replace('%LOCATION%', university.location)
        .replace('%TUITION%', university.tuitionRange)
        .replace('%PROGRAMS%', programsHtml);

    document.getElementById('university-details').innerHTML = html;
}

function showError() {
    document.getElementById('university-details').innerHTML = `
        <div class="text-center py-12">
            <h2 class="text-2xl font-bold text-red-600 mb-4">University Not Found</h2>
            <p class="text-gray-600 mb-6">The requested university information is not available.</p>
            <a href="index.html" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                Back to Home
            </a>
        </div>
    `;
}