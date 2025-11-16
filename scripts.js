// Application State
let currentPage = 1;
let showModal = false;
let modalMessage = '';
let formData = {
    fullName: '',
    email: '',
    phone: '',
    pinCode: ''
};
let errors = {};
let selectedOptions = [];
let totalPrice = 0;

// Toggle PIN Visibility
function togglePinVisibility() {
    const pinInput = document.getElementById('pinCode');
    const toggleBtn = document.querySelector('.toggle-pin');
    
    if (pinInput.type === 'password') {
        pinInput.type = 'text';
        toggleBtn.innerHTML = `
            <svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
        `;
    } else {
        pinInput.type = 'password';
        toggleBtn.innerHTML = `
            <svg class="eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
        `;
    }
}

// Toggle Login PIN Visibility
// Sign In modal functions removed - no data collection

// Store User Data
// User data storage removed - no data collection

// Sign In functionality removed - no data collection

// Destination Data with Tourist Attractions
const destinations = [
    {
        id: 'paris',
        name: 'Paris',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
        description: 'The City of Light beckons with its iconic Eiffel Tower, charming cafés, and world-class museums. Experience the romance of Parisian streets, indulge in exquisite cuisine, and immerse yourself in centuries of art and culture.',
        highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame', 'Champs-Élysées'],
        attractions: [
            { name: 'Eiffel Tower', description: 'Iconic iron lattice tower offering panoramic city views' },
            { name: 'Louvre Museum', description: 'World\'s largest art museum and historic monument' },
            { name: 'Notre-Dame Cathedral', description: 'Medieval Catholic cathedral with Gothic architecture' },
            { name: 'Champs-Élysées', description: 'Famous avenue with shops, cafés, and theaters' },
            { name: 'Arc de Triomphe', description: 'Monumental arch honoring those who fought for France' },
            { name: 'Montmartre', description: 'Historic hilltop district with Sacré-Cœur Basilica' }
        ]
    },
    {
        id: 'tokyo',
        name: 'Tokyo',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
        description: 'Where ancient traditions meet futuristic innovation. Tokyo offers a unique blend of serene temples, bustling streets, cutting-edge technology, and unforgettable culinary experiences that will captivate your senses.',
        highlights: ['Senso-ji Temple', 'Shibuya Crossing', 'Tokyo Skytree', 'Tsukiji Market'],
        attractions: [
            { name: 'Senso-ji Temple', description: 'Tokyo\'s oldest temple in Asakusa district' },
            { name: 'Shibuya Crossing', description: 'World\'s busiest pedestrian crossing' },
            { name: 'Tokyo Skytree', description: 'Tallest tower in Japan with observation decks' },
            { name: 'Tsukiji Market', description: 'Famous fish market and culinary destination' },
            { name: 'Meiji Shrine', description: 'Shinto shrine dedicated to Emperor Meiji' },
            { name: 'Harajuku', description: 'Fashion district known for youth culture and street style' }
        ]
    },
    {
        id: 'rome',
        name: 'Rome',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
        description: "Walk through history in the Eternal City. From the magnificent Colosseum to the Vatican's artistic treasures, Rome is an open-air museum where every corner tells a story of ancient glory and Renaissance brilliance.",
        highlights: ['Colosseum', 'Vatican City', 'Trevi Fountain', 'Roman Forum'],
        attractions: [
            { name: 'Colosseum', description: 'Ancient amphitheater and symbol of Imperial Rome' },
            { name: 'Vatican City', description: 'Independent city-state with St. Peter\'s Basilica' },
            { name: 'Trevi Fountain', description: 'Baroque fountain and popular tourist attraction' },
            { name: 'Roman Forum', description: 'Ancient Roman government center and ruins' },
            { name: 'Pantheon', description: 'Best-preserved Roman building with impressive dome' },
            { name: 'Spanish Steps', description: 'Famous staircase with Trinità dei Monti church' }
        ]
    },
    {
        id: 'santorini',
        name: 'Santorini',
        image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800',
        description: 'A Greek paradise of whitewashed buildings cascading down cliffsides, overlooking the azure Aegean Sea. Witness breathtaking sunsets, explore volcanic beaches, and savor fresh Mediterranean cuisine in this island gem.',
        highlights: ['Oia Sunset', 'Red Beach', 'Ancient Akrotiri', 'Wine Tasting'],
        attractions: [
            { name: 'Oia Village', description: 'Picturesque village famous for stunning sunsets' },
            { name: 'Red Beach', description: 'Unique volcanic beach with red sand and cliffs' },
            { name: 'Ancient Akrotiri', description: 'Minoan Bronze Age settlement ruins' },
            { name: 'Santo Wines', description: 'Winery with panoramic views and wine tasting' },
            { name: 'Fira Town', description: 'Capital with white buildings and cliffside views' },
            { name: 'Kamari Beach', description: 'Black sand beach with crystal clear waters' }
        ]
    },
    {
        id: 'bali',
        name: 'Bali',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
        description: 'The Island of Gods offers spiritual serenity, lush rice terraces, pristine beaches, and vibrant culture. Discover ancient temples, rejuvenate with traditional spa treatments, and embrace the warmth of Balinese hospitality.',
        highlights: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Seminyak Beach', 'Sacred Monkey Forest'],
        attractions: [
            { name: 'Ubud Rice Terraces', description: 'Stunning terraced rice paddies in Tegalalang' },
            { name: 'Tanah Lot Temple', description: 'Iconic sea temple on a rock formation' },
            { name: 'Seminyak Beach', description: 'Popular beach with upscale resorts and restaurants' },
            { name: 'Sacred Monkey Forest', description: 'Nature reserve with temples and monkeys' },
            { name: 'Tegallalang Rice Terrace', description: 'Famous terraced rice fields in Ubud' },
            { name: 'Uluwatu Temple', description: 'Sea temple on cliff edge with Kecak dance' }
        ]
    },
    {
        id: 'newyork',
        name: 'New York',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
        description: 'The city that never sleeps offers iconic landmarks, world-class museums, Broadway shows, and diverse neighborhoods. Experience the energy of Times Square, the beauty of Central Park, and the skyline that defines urban dreams.',
        highlights: ['Statue of Liberty', 'Central Park', 'Times Square', 'Empire State Building'],
        attractions: [
            { name: 'Statue of Liberty', description: 'Iconic symbol of freedom and democracy' },
            { name: 'Central Park', description: '843-acre urban park in Manhattan' },
            { name: 'Times Square', description: 'Famous commercial intersection and entertainment hub' },
            { name: 'Empire State Building', description: 'Art Deco skyscraper with observation deck' },
            { name: 'Brooklyn Bridge', description: 'Historic suspension bridge connecting boroughs' },
            { name: 'Metropolitan Museum', description: 'One of the world\'s largest art museums' }
        ]
    },
    {
        id: 'dubai',
        name: 'Dubai',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
        description: 'A futuristic metropolis rising from the desert, Dubai combines luxury shopping, ultramodern architecture, and vibrant nightlife. Experience world-record attractions, pristine beaches, and Arabian hospitality at its finest.',
        highlights: ['Burj Khalifa', 'Palm Jumeirah', 'Dubai Mall', 'Burj Al Arab'],
        attractions: [
            { name: 'Burj Khalifa', description: 'World\'s tallest building with observation decks' },
            { name: 'Palm Jumeirah', description: 'Artificial island shaped like a palm tree' },
            { name: 'Dubai Mall', description: 'World\'s largest shopping mall with attractions' },
            { name: 'Burj Al Arab', description: 'Luxury hotel shaped like a sail' },
            { name: 'Dubai Fountain', description: 'Musical fountain show at Dubai Mall' },
            { name: 'Dubai Marina', description: 'Man-made canal city with luxury yachts' }
        ]
    },
    {
        id: 'london',
        name: 'London',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800',
        description: 'A city steeped in history and royal tradition, London offers world-class museums, iconic landmarks, and vibrant cultural scenes. From the Tower of London to modern art galleries, experience the best of British heritage and innovation.',
        highlights: ['Big Ben', 'Tower Bridge', 'British Museum', 'Buckingham Palace'],
        attractions: [
            { name: 'Big Ben', description: 'Iconic clock tower and symbol of London' },
            { name: 'Tower Bridge', description: 'Victorian bascule bridge over River Thames' },
            { name: 'British Museum', description: 'World\'s first national public museum' },
            { name: 'Buckingham Palace', description: 'Official residence of the British monarch' },
            { name: 'London Eye', description: 'Giant observation wheel on South Bank' },
            { name: 'Westminster Abbey', description: 'Gothic church and coronation site' }
        ]
    },
    {
        id: 'barcelona',
        name: 'Barcelona',
        image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800',
        description: 'A vibrant Catalan capital where modernist architecture meets Mediterranean charm. Discover Gaudí\'s masterpieces, stroll along La Rambla, savor tapas, and enjoy the perfect blend of art, culture, and beach life.',
        highlights: ['Sagrada Família', 'Park Güell', 'La Rambla', 'Gothic Quarter'],
        attractions: [
            { name: 'Sagrada Família', description: 'Gaudí\'s unfinished masterpiece basilica' },
            { name: 'Park Güell', description: 'Colorful park with Gaudí\'s architectural designs' },
            { name: 'La Rambla', description: 'Famous tree-lined pedestrian street' },
            { name: 'Gothic Quarter', description: 'Medieval neighborhood with narrow streets' },
            { name: 'Casa Batlló', description: 'Gaudí\'s modernist building with unique facade' },
            { name: 'Barceloneta Beach', description: 'Popular beach in the city center' }
        ]
    },
    {
        id: 'sydney',
        name: 'Sydney',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        description: 'Australia\'s stunning harbor city combines iconic landmarks with beautiful beaches and a laid-back lifestyle. Experience the Opera House, climb the Harbour Bridge, and enjoy world-class dining with spectacular waterfront views.',
        highlights: ['Sydney Opera House', 'Harbour Bridge', 'Bondi Beach', 'Royal Botanic Gardens'],
        attractions: [
            { name: 'Sydney Opera House', description: 'Iconic performing arts center on the harbor' },
            { name: 'Harbour Bridge', description: 'Steel arch bridge with bridge climb experience' },
            { name: 'Bondi Beach', description: 'Famous beach with golden sand and surf culture' },
            { name: 'Royal Botanic Gardens', description: 'Historic gardens with harbor views' },
            { name: 'Darling Harbour', description: 'Entertainment precinct with restaurants and attractions' },
            { name: 'The Rocks', description: 'Historic area with markets and heritage buildings' }
        ]
    }
];

// Cities for Source/Destination (from destinations on page 2)
const destinationCities = destinations.map(dest => dest.name);

// Travel Options Data - Flight Classes
const travelOptions = [
    { id: 1, name: 'Economy', price: 3500, category: 'travel', airline: 'Economy' },
    { id: 2, name: 'Premium Economy', price: 5500, category: 'travel', airline: 'Premium Economy' },
    { id: 3, name: 'Business Class', price: 12000, category: 'travel', airline: 'Business Class' },
];

const foodOptions = [
    { id: 11, name: 'Local Street Food Tour', price: 450, category: 'food' },
    { id: 12, name: 'Fine Dining Experience', price: 1200, category: 'food' },
    { id: 13, name: 'Traditional Cooking Class', price: 850, category: 'food' },
    { id: 14, name: 'All-Inclusive Meal Plan', price: 1990, category: 'food' },
    { id: 15, name: 'Breakfast Buffet', price: 350, category: 'food' },
    { id: 16, name: 'Lunch Special', price: 550, category: 'food' },
    { id: 17, name: 'Dinner Package', price: 750, category: 'food' },
    { id: 18, name: 'Snacks & Beverages', price: 250, category: 'food' },
    { id: 19, name: 'Regional Cuisine Tour', price: 650, category: 'food' },
    { id: 20, name: 'Dessert & Sweets Tour', price: 400, category: 'food' },
];

// OYO-style Accommodation Options
const accommodationOptions = [
    { id: 21, name: 'OYO Townhouse', price: 1200, category: 'accommodation', type: 'OYO Townhouse' },
    { id: 22, name: 'OYO Rooms', price: 800, category: 'accommodation', type: 'OYO Rooms' },
    { id: 23, name: 'OYO Home', price: 2000, category: 'accommodation', type: 'OYO Home' },
    { id: 24, name: 'OYO Flagship', price: 1500, category: 'accommodation', type: 'OYO Flagship' },
    { id: 25, name: 'OYO SilverKey', price: 1800, category: 'accommodation', type: 'OYO SilverKey' },
    { id: 26, name: 'OYO Collection', price: 2500, category: 'accommodation', type: 'OYO Collection' },
    { id: 27, name: 'OYO Premium', price: 2200, category: 'accommodation', type: 'OYO Premium' },
    { id: 28, name: 'OYO Business', price: 1600, category: 'accommodation', type: 'OYO Business' },
    { id: 29, name: 'OYO Resorts', price: 3000, category: 'accommodation', type: 'OYO Resorts' },
    { id: 30, name: 'OYO Living', price: 3500, category: 'accommodation', type: 'OYO Living' },
];

const activityOptions = [
    { id: 31, name: 'City Walking Tour', price: 250, category: 'activity' },
    { id: 32, name: 'Museum Pass', price: 600, category: 'activity' },
    { id: 33, name: 'Adventure Sports Package', price: 1800, category: 'activity' },
    { id: 34, name: 'Cultural Show & Performance', price: 750, category: 'activity' },
    { id: 35, name: 'Heritage Site Tour', price: 500, category: 'activity' },
    { id: 36, name: 'Photography Tour', price: 900, category: 'activity' },
    { id: 37, name: 'Wildlife Safari', price: 1500, category: 'activity' },
    { id: 38, name: 'Water Sports Package', price: 1200, category: 'activity' },
    { id: 39, name: 'Shopping Tour', price: 400, category: 'activity' },
    { id: 40, name: 'Nightlife Experience', price: 1100, category: 'activity' },
];

// Validation Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    return /^\d{10}$/.test(phone);
}

function validatePinCode(pinCode) {
    return /^\d{6}$/.test(pinCode);
}

// Page Navigation
function showPage(pageNumber) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`page${pageNumber}`).classList.add('active');
    window.scrollTo(0, 0);
    currentPage = pageNumber;
}

// Modal Functions
function showModalFunc(message) {
    modalMessage = message;
    const modal = document.getElementById('modal');
    const modalMsgEl = document.getElementById('modalMessage');
    if (modalMsgEl) {
        modalMsgEl.textContent = message;
    }
    modal.classList.add('active');
    showModal = true;
}

function hideModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
    showModal = false;
}

// Form Validation
function validateField(name, value) {
    let newErrors = { ...errors };
    
    switch(name) {
        case 'email':
            if (!validateEmail(value)) {
                newErrors.email = 'Please enter a valid email address (e.g., user@domain.com)';
            } else {
                delete newErrors.email;
            }
            break;
        case 'phone':
            if (!validatePhone(value)) {
                newErrors.phone = 'Phone number must be exactly 10 digits';
            } else {
                delete newErrors.phone;
            }
            break;
        case 'pinCode':
            if (!validatePinCode(value)) {
                newErrors.pinCode = 'PIN code must be exactly 6 digits';
            } else {
                delete newErrors.pinCode;
            }
            break;
        case 'fullName':
            if (!value.trim()) {
                newErrors.fullName = 'Full name is required';
            } else {
                delete newErrors.fullName;
            }
            break;
        default:
            break;
    }
    
    errors = newErrors;
    updateErrorDisplay();
}

function updateErrorDisplay() {
    Object.keys(errors).forEach(key => {
        const errorEl = document.getElementById(`${key}Error`);
        const inputEl = document.getElementById(key);
        if (errorEl) {
            errorEl.textContent = errors[key] || '';
        }
        if (inputEl) {
            if (errors[key]) {
                inputEl.classList.add('error');
            } else {
                inputEl.classList.remove('error');
            }
        }
    });
}

// Initialize Page 2 - Destinations
function initializePage2() {
    const navLinks = document.getElementById('navLinks');
    const destinationsContainer = document.getElementById('destinationsContainer');
    
    if (navLinks) {
        navLinks.innerHTML = destinations.map(dest => 
            `<button class="nav-link-btn" onclick="scrollToSection('${dest.id}')">${dest.name}</button>`
        ).join('');
    }
    
    if (destinationsContainer) {
        destinationsContainer.innerHTML = destinations.map((dest, index) => `
            <div id="${dest.id}" class="destination-section">
                <div class="destination-grid ${index % 2 === 1 ? 'reverse' : ''}">
                    <div class="${index % 2 === 1 ? 'order-2' : ''}">
                        <div class="destination-image-wrapper">
                            <img src="${dest.image}" alt="${dest.name}" class="destination-image">
                            <div class="destination-image-overlay"></div>
                        </div>
                    </div>
                    <div class="destination-content ${index % 2 === 1 ? 'order-1' : ''}">
                        <div class="destination-header">
                            <svg class="map-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                            </svg>
                            <h2 class="destination-name">${dest.name}</h2>
                        </div>
                        <p class="destination-description">${dest.description}</p>
                        <div class="highlights-section">
                            <h3 class="highlights-title">Must-See Attractions:</h3>
                            <div class="highlights-grid">
                                ${dest.highlights.map(highlight => `
                                    <div class="highlight-item">
                                        <svg class="highlight-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                                            <polyline points="22 4 12 14.01 9 11.01"/>
                                        </svg>
                                        <span class="highlight-text">${highlight}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <button class="view-attractions-btn" onclick="showAttractions('${dest.id}')">
                            View All Tourist Attractions
                            <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="5" y1="12" x2="19" y2="12"/>
                                <polyline points="12 5 19 12 12 19"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Show Tourist Attractions Modal
function showAttractions(cityId) {
    const destination = destinations.find(d => d.id === cityId);
    if (!destination || !destination.attractions) return;
    
    const modal = document.getElementById('attractionsModal') || createAttractionsModal();
    const modalContent = modal.querySelector('.attractions-modal-content');
    
    modalContent.innerHTML = `
        <div class="attractions-modal-header">
            <h2 class="attractions-modal-title">Tourist Attractions in ${destination.name}</h2>
            <button class="modal-close" onclick="closeAttractionsModal()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        </div>
        <div class="attractions-list">
            ${destination.attractions.map(attraction => `
                <div class="attraction-item">
                    <div class="attraction-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                            <circle cx="12" cy="10" r="3"/>
                        </svg>
                    </div>
                    <div class="attraction-content">
                        <h3 class="attraction-name">${attraction.name}</h3>
                        <p class="attraction-description">${attraction.description}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function createAttractionsModal() {
    const modal = document.createElement('div');
    modal.id = 'attractionsModal';
    modal.className = 'modal';
    modal.innerHTML = '<div class="modal-content attractions-modal-content"></div>';
    document.body.appendChild(modal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeAttractionsModal();
        }
    });
    
    return modal;
}

function closeAttractionsModal() {
    const modal = document.getElementById('attractionsModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Make functions globally available
window.showAttractions = showAttractions;
window.closeAttractionsModal = closeAttractionsModal;

// Scroll to Section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Initialize Page 3 - Price Calculator
function initializePage3() {
    const optionsContainer = document.getElementById('optionsContainer');
    
    if (optionsContainer) {
        // Route Section with Cost Tables
        const travelSection = `
            <div class="option-category">
                <div class="category-header">
                    <div class="category-icon-wrapper">
                        ${getCategoryIcon('plane')}
                    </div>
                    <h2 class="category-title">Route & Transportation</h2>
                </div>
                <div class="route-selector">
                    <div class="route-field">
                        <label class="route-label">From (Source)</label>
                        <select id="sourceCity" class="route-select">
                            <option value="">Select Source City</option>
                            ${destinationCities.map(city => `<option value="${city}">${city}</option>`).join('')}
                        </select>
                    </div>
                    <div class="route-arrow">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"/>
                            <polyline points="12 5 19 12 12 19"/>
                        </svg>
                    </div>
                    <div class="route-field">
                        <label class="route-label">To (Destination)</label>
                        <select id="destinationCity" class="route-select">
                            <option value="">Select Destination City</option>
                            ${destinationCities.map(city => `<option value="${city}">${city}</option>`).join('')}
                        </select>
                    </div>
                </div>
                <div id="routeTablesContainer" class="route-tables-container" style="display: none;">
                    <div class="route-info">
                        <svg class="route-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                        </svg>
                        <span class="route-text" id="routeText">Select source and destination to view route costs</span>
                    </div>
                    <div class="route-disclaimer">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/>
                            <line x1="12" y1="8" x2="12" y2="12"/>
                            <line x1="12" y1="16" x2="12.01" y2="16"/>
                        </svg>
                        <p>Prices may differ. You have to book at your own expense.</p>
                    </div>
                    <div class="route-tables">
                        <div class="route-table-wrapper">
                            <h3 class="route-table-title">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                                </svg>
                                Air Transportation
                            </h3>
                            <table class="route-table">
                                <thead>
                                    <tr>
                                        <th>Route</th>
                                        <th>Premium Economy</th>
                                        <th>Luxury</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td id="airRoute">-</td>
                                        <td id="airPremium">₹5,500</td>
                                        <td id="airLuxury">₹12,000</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="route-table-wrapper">
                            <h3 class="route-table-title">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1"/>
                                    <polyline points="12 15 17 20 22 15"/>
                                    <line x1="17" y1="10" x2="12" y2="15" x3="7" y3="10"/>
                                </svg>
                                Land Transportation
                            </h3>
                            <table class="route-table">
                                <thead>
                                    <tr>
                                        <th>Route</th>
                                        <th>Premium Economy</th>
                                        <th>Luxury</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td id="landRoute">-</td>
                                        <td id="landPremium">₹3,500</td>
                                        <td id="landLuxury">₹8,000</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="route-table-wrapper">
                            <h3 class="route-table-title">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                    <circle cx="12" cy="10" r="3"/>
                                </svg>
                                Water Transportation
                            </h3>
                            <table class="route-table">
                                <thead>
                                    <tr>
                                        <th>Route</th>
                                        <th>Premium Economy</th>
                                        <th>Luxury</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td id="waterRoute">-</td>
                                        <td id="waterPremium">₹4,500</td>
                                        <td id="waterLuxury">₹10,000</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Other Categories - Define which are single choice (radio) and multi-choice (checkbox)
        const otherCategories = [
            { title: 'Food & Dining', icon: 'utensils', options: foodOptions, singleChoice: false },
            { title: 'OYO Accommodation', icon: 'hotel', options: accommodationOptions, singleChoice: true },
            { title: 'Activities & Experiences', icon: 'calendar', options: activityOptions, singleChoice: false }
        ];
        
        const otherSections = otherCategories.map(category => `
            <div class="option-category">
                <div class="category-header">
                    <div class="category-icon-wrapper">
                        ${getCategoryIcon(category.icon)}
                    </div>
                    <h2 class="category-title">${category.title}</h2>
                </div>
                <div class="options-grid">
                    ${category.options.map(option => `
                        <label class="option-label" data-option-id="${option.id}" data-category="${category.title}">
                            <div class="option-left">
                                <input 
                                    type="${category.singleChoice ? 'radio' : 'checkbox'}" 
                                    name="${category.singleChoice ? category.title.replace(/\s+/g, '-').toLowerCase() : ''}"
                                    class="option-input ${category.singleChoice ? 'option-radio' : 'option-checkbox'}"
                                    data-id="${option.id}"
                                    data-price="${option.price}"
                                    data-name="${option.name}"
                                    data-category="${category.title}"
                                    data-single-choice="${category.singleChoice}"
                                />
                                <span class="option-name">${option.name}</span>
                            </div>
                            <span class="option-price">₹${option.price.toLocaleString()}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `).join('');
        
        optionsContainer.innerHTML = otherSections + travelSection;
        
        // Add event listeners using document-level delegation to catch ALL option inputs
        // This works for both optionsContainer and airlinesContainer
        // Only add once to avoid duplicates
        if (!window.optionListenersAttached) {
            document.addEventListener('change', function(e) {
                if (e.target && e.target.classList.contains('option-input')) {
                    handleOptionToggle(e);
                }
            });
            
            // Also handle clicks on labels anywhere in the document
            document.addEventListener('click', function(e) {
                const label = e.target.closest('.option-label');
                if (label && e.target.tagName !== 'INPUT') {
                    const input = label.querySelector('.option-input');
                    if (input) {
                        // Toggle the input
                        if (input.type === 'radio') {
                            input.checked = true;
                        } else {
                            input.checked = !input.checked;
                        }
                        // Trigger change event
                        input.dispatchEvent(new Event('change', { bubbles: true }));
                    }
                }
            });
            window.optionListenersAttached = true;
        }
        
        
        // Add event listeners to route selectors
        const sourceSelect = document.getElementById('sourceCity');
        const destSelect = document.getElementById('destinationCity');
        
        if (sourceSelect && destSelect) {
            sourceSelect.addEventListener('change', function() {
                // Disable selected source in destination dropdown
                updateDestinationOptions();
                showRouteTablesIfReady();
            });
            
            destSelect.addEventListener('change', function() {
                // Disable selected destination in source dropdown
                updateSourceOptions();
                showRouteTablesIfReady();
            });
        }
        
        // Initialize route tables visibility
        showRouteTablesIfReady();
    }
}

function updateDestinationOptions() {
    const sourceSelect = document.getElementById('sourceCity');
    const destSelect = document.getElementById('destinationCity');
    const selectedSource = sourceSelect ? sourceSelect.value : '';
    
    if (destSelect) {
        Array.from(destSelect.options).forEach(option => {
            if (option.value === '') {
                option.disabled = false; // Keep placeholder enabled
            } else {
                option.disabled = option.value === selectedSource && selectedSource !== '';
            }
        });
    }
}

function updateSourceOptions() {
    const sourceSelect = document.getElementById('sourceCity');
    const destSelect = document.getElementById('destinationCity');
    const selectedDest = destSelect ? destSelect.value : '';
    
    if (sourceSelect) {
        Array.from(sourceSelect.options).forEach(option => {
            if (option.value === '') {
                option.disabled = false; // Keep placeholder enabled
            } else {
                option.disabled = option.value === selectedDest && selectedDest !== '';
            }
        });
    }
}

function showRouteTablesIfReady() {
    const sourceSelect = document.getElementById('sourceCity');
    const destSelect = document.getElementById('destinationCity');
    const routeTablesContainer = document.getElementById('routeTablesContainer');
    const routeText = document.getElementById('routeText');
    
    if (routeTablesContainer && sourceSelect && destSelect) {
        const source = sourceSelect.value;
        const dest = destSelect.value;
        
        if (source && dest) {
            // Show route tables
            routeTablesContainer.style.display = 'block';
            setTimeout(() => {
                routeTablesContainer.classList.add('show');
            }, 50);
            
            // Update route text
            if (routeText) {
                routeText.textContent = `${source} → ${dest}`;
            }
            
            // Update route in all tables
            const airRoute = document.getElementById('airRoute');
            const landRoute = document.getElementById('landRoute');
            const waterRoute = document.getElementById('waterRoute');
            
            if (airRoute) airRoute.textContent = `${source} → ${dest}`;
            if (landRoute) landRoute.textContent = `${source} → ${dest}`;
            if (waterRoute) waterRoute.textContent = `${source} → ${dest}`;
        } else {
            // Hide route tables
            routeTablesContainer.classList.remove('show');
            setTimeout(() => {
                routeTablesContainer.style.display = 'none';
            }, 300);
            
            // Reset route text
            if (routeText) {
                routeText.textContent = 'Select source and destination to view route costs';
            }
            
            // Reset route in all tables
            const airRoute = document.getElementById('airRoute');
            const landRoute = document.getElementById('landRoute');
            const waterRoute = document.getElementById('waterRoute');
            
            if (airRoute) airRoute.textContent = '-';
            if (landRoute) landRoute.textContent = '-';
            if (waterRoute) waterRoute.textContent = '-';
        }
    }
}


function getCategoryIcon(iconType) {
    const icons = {
        plane: `<svg class="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
        </svg>`,
        utensils: `<svg class="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
            <path d="M7 2v20"/>
            <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3a2 2 0 0 0 2-2v0"/>
        </svg>`,
        hotel: `<svg class="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/>
            <line x1="9" y1="2" x2="9" y2="22"/>
            <line x1="15" y1="2" x2="15" y2="22"/>
        </svg>`,
        calendar: `<svg class="category-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>`
    };
    return icons[iconType] || icons.plane;
}

function handleOptionToggle(e) {
    // Get the input element
    let input = e.target;
    
    // If not an input, try to find it
    if (!input || input.tagName !== 'INPUT' || !input.hasAttribute('data-id')) {
        const label = e.target.closest('.option-label');
        if (label) {
            input = label.querySelector('.option-input');
        }
        if (!input || !input.hasAttribute('data-id')) {
            return;
        }
    }
    
    // Force a small delay to ensure checkbox state is updated
    setTimeout(() => {
        const optionId = parseInt(input.getAttribute('data-id'));
        const optionPrice = parseFloat(input.getAttribute('data-price'));
        const optionName = input.getAttribute('data-name');
        const category = input.getAttribute('data-category');
        const isSingleChoice = input.getAttribute('data-single-choice') === 'true';
        
        if (!optionId || !category) {
            return;
        }
        
        const option = {
            id: optionId,
            name: optionName,
            price: optionPrice,
            category: category
        };
        
        const label = input.closest('.option-label');
        const isChecked = input.checked;
        
        if (isSingleChoice) {
            // For single choice (radio buttons), remove all other options from the same category
            if (isChecked) {
                // Remove all options from the same category
                selectedOptions = selectedOptions.filter(item => item.category !== category);
                // Remove selected class from all options in this category
                document.querySelectorAll(`[data-category="${category}"]`).forEach(l => {
                    l.classList.remove('selected');
                });
                // Add the new selection
                selectedOptions.push(option);
                if (label) {
                    label.classList.add('selected');
                }
            } else {
                // If unchecked, remove from selection
                selectedOptions = selectedOptions.filter(item => item.id !== optionId);
                if (label) {
                    label.classList.remove('selected');
                }
            }
        } else {
            // For multi-choice (checkboxes)
            const isSelected = selectedOptions.find(item => item.id === optionId);
            
            if (isChecked) {
                // Add to selection if not already there
                if (!isSelected) {
                    selectedOptions.push(option);
                    if (label) {
                        label.classList.add('selected');
                    }
                }
            } else {
                // Remove from selection
                selectedOptions = selectedOptions.filter(item => item.id !== optionId);
                if (label) {
                    label.classList.remove('selected');
                }
            }
        }
        
        calculateTotal();
    }, 5);
}

function calculateTotal() {
    totalPrice = selectedOptions.reduce((sum, option) => sum + option.price, 0);
    const totalPriceEl = document.getElementById('totalPrice');
    const totalItemsEl = document.getElementById('totalItems');
    const confirmBtn = document.getElementById('confirmBtn');
    
    if (totalPriceEl) {
        totalPriceEl.textContent = totalPrice.toLocaleString();
    }
    
    if (totalItemsEl) {
        if (selectedOptions.length > 0) {
            totalItemsEl.textContent = `${selectedOptions.length} items selected`;
        } else {
            totalItemsEl.textContent = '';
        }
    }
    
    if (confirmBtn) {
        // Enable button if there are selected options
        confirmBtn.disabled = selectedOptions.length === 0;
        if (selectedOptions.length > 0) {
            confirmBtn.style.opacity = '1';
            confirmBtn.style.cursor = 'pointer';
        } else {
            confirmBtn.style.opacity = '0.6';
            confirmBtn.style.cursor = 'not-allowed';
        }
    }
}

// Clean URL on page load to remove any query parameters
if (window.history && window.history.replaceState) {
    window.history.replaceState({}, document.title, window.location.pathname);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Clean URL again after DOM loads
    if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
    }
    // Registration Form
    const registrationForm = document.getElementById('registrationForm');
    const formInputs = ['fullName', 'email', 'phone', 'pinCode'];
    
    formInputs.forEach(inputName => {
        const input = document.getElementById(inputName);
        if (input) {
            input.addEventListener('input', function(e) {
                formData[inputName] = e.target.value;
                if (errors[inputName]) {
                    validateField(inputName, e.target.value);
                }
            });
            
            input.addEventListener('blur', function(e) {
                validateField(inputName, e.target.value);
            });
        }
    });
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate all fields
            const newErrors = {};
            if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
            if (!validateEmail(formData.email)) newErrors.email = 'Please enter a valid email address';
            if (!validatePhone(formData.phone)) newErrors.phone = 'Phone number must be exactly 10 digits';
            if (!validatePinCode(formData.pinCode)) newErrors.pinCode = 'PIN code must be exactly 6 digits';
            
            errors = newErrors;
            updateErrorDisplay();
            
            if (Object.keys(errors).length > 0) {
                return;
            }
            
            // Clean URL - remove any query parameters
            // Note: User data is not stored - no data collection
            if (window.history && window.history.replaceState) {
                window.history.replaceState({}, document.title, window.location.pathname);
            }
            
            // Show success modal
            showModalFunc('Registration successful! Welcome to VoyageFlow.');
            
            // Navigate to next page after 2 seconds
            setTimeout(() => {
                hideModal();
                initializePage2();
                showPage(2);
            }, 2000);
        });
    }
    
    // Page 2 Navigation
    const toPage3Btn = document.getElementById('toPage3');
    if (toPage3Btn) {
        toPage3Btn.addEventListener('click', function() {
            initializePage3();
            showPage(3);
        });
    }
    
    // Page 3 Confirm Button
    const confirmBtn = document.getElementById('confirmBtn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            if (selectedOptions.length === 0) {
                return;
            }
            
            showModalFunc('Your trip itinerary has been confirmed! Get ready for an amazing adventure.');
            
            setTimeout(() => {
                hideModal();
                updatePage4();
                showPage(4);
            }, 2500);
        });
    }
    
    // Page 4 Start Over
    const startOverBtn = document.getElementById('startOverBtn');
    if (startOverBtn) {
        startOverBtn.addEventListener('click', function() {
            // Reset everything
            formData = { fullName: '', email: '', phone: '', pinCode: '' };
            errors = {};
            selectedOptions = [];
            totalPrice = 0;
            
            // Reset form
            formInputs.forEach(inputName => {
                const input = document.getElementById(inputName);
                if (input) {
                    input.value = '';
                    input.classList.remove('error');
                }
                const errorEl = document.getElementById(`${inputName}Error`);
                if (errorEl) {
                    errorEl.textContent = '';
                }
            });
            
            // Reset all option inputs
            document.querySelectorAll('.option-input').forEach(input => {
                input.checked = false;
                input.closest('.option-label')?.classList.remove('selected');
            });
            
            // Reset route selectors
            const sourceSelect = document.getElementById('sourceCity');
            const destSelect = document.getElementById('destinationCity');
            if (sourceSelect) sourceSelect.value = '';
            if (destSelect) destSelect.value = '';
            
            calculateTotal();
            showPage(1);
        });
    }
    
    // Sign In Form
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAttractionsModal();
            hideModal();
        }
    });
    
    // Initialize
    calculateTotal();
});

// Make functions globally available

function updatePage4() {
    const summaryTotal = document.getElementById('summaryTotal');
    const summaryItems = document.getElementById('summaryItems');
    const userEmail = document.getElementById('userEmail');
    
    if (summaryTotal) {
        summaryTotal.textContent = `₹${totalPrice.toLocaleString()}`;
    }
    
    if (summaryItems) {
        summaryItems.textContent = selectedOptions.length;
    }
    
    if (userEmail) {
        userEmail.textContent = formData.email || 'your email';
    }
}

// Make scrollToSection available globally
window.scrollToSection = scrollToSection;
