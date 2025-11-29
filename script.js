// Shared JavaScript across all pages
class CountryDataManager {
    constructor() {
        this.countries = {
            'asia': [
                { name: 'China', flag: 'CN', region: 'asia', universities: 10 },
                { name: 'Japan', flag: 'JP', region: 'asia', universities: 10 },
                { name: 'South Korea', flag: 'SK', region: 'asia', universities: 10 },
                { name: 'Malaysia', flag: 'ML', region: 'asia', universities: 10 }
            ],
            'europe': [
                { name: 'UK', flag: '🇬🇧', region: 'europe', universities: 10 },
                { name: 'Hungary', flag: '🇭🇺', region: 'europe', universities: 10 },
                { name: 'Malta', flag: '🇲🇹', region: 'europe', universities: 10 },
                { name: 'France', flag: '🇫🇷', region: 'europe', universities: 10 },
                { name: 'Sweden', flag: '🇸🇪', region: 'europe', universities: 10 },
                { name: 'Denmark', flag: '🇩🇰', region: 'europe', universities: 10 },
                { name: 'Italy', flag: '🇮🇹', region: 'europe', universities: 10 }
            ],
            'north-america': [
                { name: 'USA', flag: '🇺🇸', region: 'north-america', universities: 10 },
                { name: 'Canada', flag: '🇨🇦', region: 'north-america', universities: 10 }
            ],
            'oceania': [
                { name: 'Australia', flag: '🇦🇺', region: 'oceania', universities: 10 },
                { name: 'New Zealand', flag: '🇳🇿', region: 'oceania', universities: 10 }
            ]
        };
        
        // New university data with specific names
        this.universities = {
            'China': [
                'Peking University',
                'Tsinghua University',
                'Fudan University',
                'Shanghai Jiao Tong University',
                'Zhejiang University',
                'University of Science and Technology of China',
                'Nanjing University',
                'Wuhan University',
                'Sun Yat-sen University',
                'Harbin Institute of Technology'

            ],
            'Japan': [
                'University of Tokyo',
                'Kyoto University',
                'Osaka University',
                'Tohoku University',
                'Nagoya University',
                'Hokkaido University',
                'Kyushu University',
                'Tokyo Institute of Technology',
                'Waseda University',
                'Keio University'
            ],
            'South Korea': [
                'Seoul National University',
                'Korea University',
                'Yonsei University',
                'KAIST',
                'POSTECH',
                'Hanyang University',
                'Sungkyunkwan University',
                'Ewha Womans University',
                'Chung-Ang University',
                'Kyung Hee University'
            ],
            'Malaysia': [
                'University of Malaya',
                'Universiti Putra Malaysia',
                'Universiti Kebangsaan Malaysia',
                'Universiti Sains Malaysia',
                'Universiti Teknologi Malaysia',
                'Universiti Teknologi Petronas',
                'Monash University Malaysia',
                'Taylor\'s University',
                'Sunway University',
                'INTI International University'
            ],
            'UK': [
                'University of Oxford',
                'University of Cambridge',
                'Imperial College London',
                'London School of Economics',
                'University College London',
                'University of Edinburgh',
                'University of Manchester',
                'University of Bristol',
                'University of Warwick',
                'University of Glasgow'
            ],
            'Hungary': [
                'Eötvös Loránd University',
                'University of Szeged',
                'Budapest University of Technology and Economics',
                'University of Debrecen',
                'Corvinus University of Budapest',
                'University of Pécs',
                'Szeged University of Science and Technology',
                'University of Miskolc',
                'University of West Hungary',
                'Károli Gáspár University of the Reformed Church in Hungary'
            ],
            'Malta': [
                'University of Malta',
                'Malta College of Arts, Science and Technology',
                'European Graduate School Malta Campus',
                'MCAST Institute of Tourism Studies',
                'American University of Malta',
                'Gozo Campus of the University of Malta',
                'Institute of Tourism Studies',
                'Mediterranean Institute of Technology',
                'St. Martin’s Institute of Higher Education',
                'Global College Malta'
            ],
            'France': [
                'Sorbonne University',
                'École Normale Supérieure, Paris',
                'Université PSL (Paris Sciences et Lettres)',
                'École Polytechnique',
                'Université Paris-Saclay',
                'Université Grenoble Alpes',
                'Université de Lyon',
                'Université de Bordeaux',
                'Université de Strasbourg',
                'Université de Toulouse'
            ],
            'Sweden': [
                'Lund University',
                'Uppsala University',
                'KTH Royal Institute of Technology',
                'Chalmers University of Technology',
                'Stockholm University',
                'Gothenburg University',
                'Linköping University',
                'Karolinska Institute',
                'Umeå University',
                'Örebro University'
            ],
            'Denmark': [
                'University of Copenhagen',
                'Aarhus University',
                'Technical University of Denmark',
                'University of Southern Denmark',
                'Copenhagen Business School',
                'Roskilde University',
                'Aalborg University',
                'IT University of Copenhagen',
                'Danish School of Media and Journalism',
                'VIA University College'
            ],
            'Italy': [
                'University of Bologna',
                'Sapienza University of Rome',
                'University of Milan',
                'University of Padua',
                'University of Turin',
                'University of Naples Federico II',
                'University of Florence',
                'University of Pisa',
                'University of Siena',
                'University of Trento'
            ],
            'USA': [
                'Harvard University',
                'Stanford University',
                'Massachusetts Institute of Technology',
                'California Institute of Technology',
                'Yale University',
                'Columbia University',
                'University of Chicago',
                'University of California, Berkeley',
                'California Institute of Technology',
                'Princeton University',
            ],
            'Canada': [
                'University of Toronto',
                'University of British Columbia',
                'McGill University',
                'University of Alberta',
                'University of Montreal',
                'University of Waterloo',
                'University of Calgary',
                'Queen\'s University',
                'Western University',
                'McMaster University'
            ],
            'Australia': [
                'Australian National University',
                'University of Melbourne',
                'University of Sydney',
                'University of Queensland',
                'University of New South Wales',
                'Monash University',
                'University of Western Australia',
                'University of Adelaide',
                'University of Technology Sydney',
                'Macquarie University'
            ],
            'New Zealand': [
                'University of Auckland',
                'Victoria University of Wellington',
                'University of Otago',
                'University of Canterbury',
                'Massey University',
                'Auckland University of Technology',
                'Lincoln University',
                'Waikato University',
                'Otago Polytechnic',
                'Unitec Institute of Technology'
            ]
        };
    }

    getCountriesByRegion(region) {
        if (region === 'all') {
            return Object.values(this.countries).flat();
        }
        return this.countries[region] || [];
    }

    getUniversitiesByCountry(countryName) {
        return this.universities[countryName] || [];
    }
}

// Initialize data manager
const dataManager = new CountryDataManager();

// Country filtering functionality
function initializeCountryFilters() {
    const filterButtons = document.querySelectorAll('.country-filter');
    const countriesGrid = document.getElementById('countries-grid');
    
    if (!filterButtons.length || !countriesGrid) return;

    function renderCountries(region) {
        const countries = dataManager.getCountriesByRegion(region);
        countriesGrid.innerHTML = '';

        countries.forEach((country, index) => {
            const card = document.createElement('div');
            card.className = `country-card bg-white rounded-xl shadow-lg p-6 opacity-0 university-item`;
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <div class="flex items-center mb-4">
                    <span class="text-3xl mr-3">${country.flag}</span>
                    <h3 class="text-xl font-bold text-gray-800">${country.name}</h3>
                </div>
                <p class="text-gray-600 mb-4">${country.universities}+ Partner Universities</p>
                <div class="space-y-2 max-h-32 overflow-y-auto mb-4">
                    ${dataManager.getUniversitiesByCountry(country.name).slice(0, 3).map(uni => 
                        `<p class="text-sm text-gray-500">• ${uni}</p>`
                    ).join('')}
                    ${country.universities > 3 ? `<p class="text-sm text-blue-600">+${country.universities - 3} more universities</p>` : ''}
                </div>
                <a href="country.html?name=${encodeURIComponent(country.name)}" 
                   class="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition duration-300">
                    View Details
                </a>
            `;
            
            countriesGrid.appendChild(card);
        });

        // Trigger animations
        setTimeout(() => {
            document.querySelectorAll('.university-item').forEach(item => {
                item.style.opacity = '1';
            });
        }, 100);
    }

    // Set initial state
    filterButtons.forEach(btn => {
        if (btn.dataset.country === 'all') {
            btn.classList.remove('bg-white', 'text-gray-700');
            btn.classList.add('bg-blue-600', 'text-white');
        }
        
        btn.addEventListener('click', function() {
            // Update button states
            filterButtons.forEach(b => {
                b.classList.remove('bg-blue-600', 'text-white');
                b.classList.add('bg-white', 'text-gray-700');
            });
            this.classList.remove('bg-white', 'text-gray-700');
            this.classList.add('bg-blue-600', 'text-white');
            
            // Render countries
            renderCountries(this.dataset.country);
        });
    });

    // Initial render
    renderCountries('all');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCountryFilters();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading states for better UX
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            if (this.getAttribute('href').startsWith('http') || this.getAttribute('href').includes('.html')) {
                this.classList.add('opacity-50', 'cursor-wait');
                setTimeout(() => {
                    this.classList.remove('opacity-50', 'cursor-wait');
                }, 1000);
            }
        });
    });
});

// Export for use in other files
window.dataManager = dataManager;
window.initializeCountryFilters = initializeCountryFilters;

// In your renderCountries function, update the university card HTML:
function renderUniversityCard(university) {
    return `
        <a href="university.html?name=${encodeURIComponent(university)}" 
           class="block bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            <div class="p-6">
                <h3 class="text-xl font-bold text-gray-800 mb-4">${university}</h3>
                <p class="text-gray-600">Click to view available programs</p>
            </div>
        </a>
    `;
}