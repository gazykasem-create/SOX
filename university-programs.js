const programManager = new UniversityProgramsManager();
const programs = programManager.getPrograms('Harvard University');
class UniversityProgramsManager {
    constructor() {
        this.universityPrograms = {
            // === ASIAN UNIVERSITIES ===
            'Peking University': {
                'undergraduate': [
                    'Computer Science and Technology',
                    'International Economics and Trade',
                    'Chinese Language and Literature',
                    'Mathematics',
                    'Physics',
                    'Chemistry',
                    'Life Sciences',
                    'International Relations',
                    'Business Administration',
                    'Software Engineering'
                ],
                'graduate': [
                    'Artificial Intelligence',
                    'Finance and Banking',
                    'Public Administration',
                    'Environmental Science',
                    'International Law',
                    'Advanced Materials',
                    'Data Science',
                    'International Business',
                    'Biomedical Engineering',
                    'Chinese Studies'
                ]
            },
            'University of Tokyo': {
                'undergraduate': [
                    'Engineering Systems',
                    'Environmental Sciences',
                    'Medical Sciences',
                    'Economics',
                    'Physics',
                    'Architecture',
                    'Agricultural Science',
                    'Information Science',
                    'Law',
                    'Liberal Arts'
                ],
                'graduate': [
                    'Robotics Engineering',
                    'Quantum Computing',
                    'Biotechnology',
                    'Public Health',
                    'Urban Engineering',
                    'International Relations',
                    'Sustainable Energy',
                    'Nano Technology',
                    'Digital Innovation',
                    'Mathematical Sciences'
                ]
            },

            // === EUROPEAN UNIVERSITIES ===
            'University of Oxford': {
                'undergraduate': [
                    'Philosophy, Politics and Economics',
                    'Mathematics and Computer Science',
                    'Engineering Science',
                    'Medicine',
                    'History',
                    'Law',
                    'Modern Languages',
                    'Physics',
                    'Chemistry',
                    'Biological Sciences'
                ],
                'graduate': [
                    'MBA',
                    'Data Science and Machine Learning',
                    'International Development',
                    'Clinical Medicine',
                    'Environmental Change Management',
                    'Financial Economics',
                    'Quantum Technologies',
                    'Social Anthropology',
                    'Advanced Computer Science',
                    'Mathematical Finance'
                ]
            },

            // === NORTH AMERICAN UNIVERSITIES ===
            'Harvard University': {
                'undergraduate': [
                    'Liberal Arts and Sciences',
                    'Economics',
                    'Computer Science',
                    'Psychology',
                    'Applied Mathematics',
                    'History',
                    'Molecular Biology',
                    'Government',
                    'Environmental Science',
                    'Statistics'
                ],
                'graduate': [
                    'Business Administration (MBA)',
                    'Law (JD)',
                    'Medicine (MD)',
                    'Public Policy',
                    'Education Leadership',
                    'Data Science',
                    'Bioengineering',
                    'International Relations',
                    'Architecture',
                    'Public Health'
                ]
            },
            'MIT': {
                'undergraduate': [
                    'Aerospace Engineering',
                    'Computer Science',
                    'Physics',
                    'Mathematics',
                    'Chemical Engineering',
                    'Biology',
                    'Economics',
                    'Architecture',
                    'Mechanical Engineering',
                    'Brain and Cognitive Sciences'
                ],
                'graduate': [
                    'Artificial Intelligence',
                    'Nuclear Science',
                    'Robotics',
                    'Data Science',
                    'Systems Engineering',
                    'Technology Management',
                    'Urban Planning',
                    'Media Arts and Sciences',
                    'Computational Biology',
                    'Space Engineering'
                ]
            },

            // === AUSTRALIAN UNIVERSITIES ===
            'University of Melbourne': {
                'undergraduate': [
                    'Commerce',
                    'Biomedicine',
                    'Design',
                    'Science',
                    'Arts',
                    'Engineering',
                    'Agriculture',
                    'Music',
                    'Fine Arts',
                    'Education'
                ],
                'graduate': [
                    'Business Analytics',
                    'Information Technology',
                    'International Relations',
                    'Public Health',
                    'Environmental Science',
                    'Teaching',
                    'Urban Planning',
                    'Data Science',
                    'Applied Psychology',
                    'International Business'
                ]
            }
        };
    }

    getPrograms(universityName) {
        return this.universityPrograms[universityName] || {
            undergraduate: ['Programs not available'],
            graduate: ['Programs not available']
        };
    }

    getAllUniversities() {
        return Object.keys(this.universityPrograms);
    }

    searchPrograms(keyword) {
        const results = {};
        Object.entries(this.universityPrograms).forEach(([university, programs]) => {
            const matches = {
                undergraduate: programs.undergraduate.filter(p => 
                    p.toLowerCase().includes(keyword.toLowerCase())
                ),
                graduate: programs.graduate.filter(p => 
                    p.toLowerCase().includes(keyword.toLowerCase())
                )
            };
            if (matches.undergraduate.length > 0 || matches.graduate.length > 0) {
                results[university] = matches;
            }
        });
        return results;
    }
}