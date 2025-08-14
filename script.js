// Car data array
const cars = [
    {
    name: "Porsche 911 Turbo S",
    specs: `
        <h2>Porsche 911 Turbo S</h2>
        <ul style="margin-top: 0; padding-left: 20px;">
            <li><strong>Engine:</strong> 3.7L Twin-Turbo Flat-6</li>
            <li><strong>Power:</strong> 640 HP</li>
            <li><strong>0-100 km/h:</strong> 2.7 seconds</li>
            <li><strong>Top Speed:</strong> 330 km/h</li>
            <li><strong>Drive Type:</strong> AWD</li>
        </ul>
    `,
    image: "images/180377-3840x2089-desktop-hd-porsche-wallpaper-photo.jpg",       // Match filename
    morePhotos: [
        "images/80252-2560x1441-desktop-hd-porsche-911-wallpaper-photo.jpg",    // Photo 1
        "images/180185-3840x2160-desktop-4k-porsche-wallpaper-photo.jpg",      // Photo 2
        "images/179477-3840x2160-desktop-4k-porsche-background.jpg"        // Photo 3
    ],
    engineSound: "audios/porsche-105500.mp3"  // Match filename
},

    
    {
       
    name: "Toyota Mark X",
    specs: `
        <h2>Toyota Mark X</h2>
        <ul style="margin-top: 0; padding-left: 20px;">
            <li><strong>Engine:</strong> 2.5L 4GR-FSE V6 / 3.5L 2GR-FSE V6</li>
            <li><strong>Power:</strong> 203-318 HP (depending on model)</li>
            <li><strong>Transmission:</strong> 6-speed automatic / 6-speed manual</li>
            <li><strong>0-100 km/h:</strong> 6.0-7.2 seconds</li>
            <li><strong>Top Speed:</strong> 230-240 km/h</li>
            <li><strong>Drive Type:</strong> Rear-wheel drive / All-wheel drive</li>
            <li><strong>Fuel Economy:</strong> 10-12 km/L (combined)</li>
            <li><strong>Special Features:</strong> 
                <ul>
                    <li>Sport-tuned suspension</li>
                    <li>Limited-slip differential (on higher trims)</li>
                    <li>Premium interior materials</li>
                </ul>
            </li>
        </ul>
    `,
    image: "images/6321922.jpg",
    morePhotos: ["images/TOYOTA MARK X _ GRX130.jpeg", "images/e266318063793671c4e6b21789275763.jpg", "images/wp8610376.jpg"],
    engineSound: "audios/ssstik.io_1755146627446.mp3"

    },
    
       {
    name: "Dodge Challenger SRT Hellcat",
    specs: `
        <h2>Dodge Challenger SRT Hellcat</h2>
        <ul style="margin-top: 0; padding-left: 20px;">
            <li><strong>Engine:</strong> 6.2L Supercharged HEMI V8 (Hellcat)</li>
            <li><strong>Power:</strong> 717-807 HP (depending on variant)</li>
            <li><strong>Torque:</strong> 650-707 lb-ft</li>
            <li><strong>Transmission:</strong> 8-speed automatic / 6-speed manual</li>
            <li><strong>0-100 km/h:</strong> 3.6-4.1 seconds</li>
            <li><strong>Top Speed:</strong> 315-327 km/h (limited)</li>
            <li><strong>Drive Type:</strong> Rear-wheel drive</li>
            <li><strong>Fuel Economy:</strong> 7-9 km/L (combined)</li>
            <li><strong>Special Features:</strong>
                <ul>
                    <li>Brembo high-performance brakes</li>
                    <li>Launch control system</li>
                    <li>Line-lock for burnouts</li>
                    <li>SRT Performance Pages (telemetry system)</li>
                    <li>Dual-mode exhaust</li>
                </ul>
            </li>
            <li><strong>Dimensions:</strong>
                <ul>
                    <li>Length: 5,018 mm</li>
                    <li>Width: 1,923 mm</li>
                    <li>Height: 1,450 mm</li>
                    <li>Wheelbase: 2,952 mm</li>
                </ul>
            </li>
        </ul>
    `,
    image: "images/1694601-3840x2160-desktop-4k-dodge-wallpaper-image.jpg",
    morePhotos: ["images/1694437-1920x1080-desktop-1080p-dodge-background-photo.jpg", "images/50f02c76bbe20a6794fa96012a4a9804.jpg", "images/1694612-3554x2000-desktop-hd-dodge-background-photo.jpg"],
    engineSound: "audios/dodge-challenger-500-pullaway-117431.mp3"

    },
    
    {
    name: "Toyota Supra MK5 (A90)",
    specs: `
        <h2>Toyota Supra MK5 (A90)</h2>
        <ul style="margin-top: 0; padding-left: 20px;">
            <li><strong>Engine:</strong> 3.0L BMW B58 TwinPower Turbo inline-6</li>
            <li><strong>Power:</strong> 382 HP (335 HP for 2.0L variant)</li>
            <li><strong>Torque:</strong> 500 Nm (369 lb-ft)</li>
            <li><strong>Transmission:</strong> 8-speed automatic with paddle shifters</li>
            <li><strong>0-100 km/h:</strong> 3.9 seconds (3.0L) / 5.2 seconds (2.0L)</li>
            <li><strong>Top Speed:</strong> 250 km/h (electronically limited)</li>
            <li><strong>Drive Type:</strong> Rear-wheel drive</li>
            <li><strong>Fuel Economy:</strong> 11-13 km/L (combined)</li>
            <li><strong>Weight:</strong> 1,520-1,570 kg</li>
            <li><strong>Special Features:</strong>
                <ul>
                    <li>Active rear differential</li>
                    <li>Adaptive variable suspension</li>
                    <li>Supra-specific traction control</li>
                    <li>Dual-mode exhaust system</li>
                    <li>Heads-up display</li>
                </ul>
            </li>
            <li><strong>Dimensions:</strong>
                <ul>
                    <li>Length: 4,379 mm</li>
                    <li>Width: 1,854 mm</li>
                    <li>Height: 1,292 mm</li>
                    <li>Wheelbase: 2,470 mm</li>
                </ul>
            </li>
            <li><strong>Brakes:</strong> 4-piston Brembo front calipers (3.0L)</li>
        </ul>
    `,
    image: "images/3842-3840x2160-desktop-4k-toyota-background-image.jpg",
    morePhotos: ["images/170544-2860x1609-desktop-hd-toyota-wallpaper-photo.jpg", "images/171149-3840x2160-desktop-4k-toyota-wallpaper.jpg", "images/170734-2560x1440-desktop-hd-toyota-background.jpg"],
    engineSound: "audios/toyota-supra-turbo-sound-made-with-Voicemod.mp3"

    }
    
    
];

// Global variables
let currentIndex = 0;
let isPlaying = false;
let currentLightboxImageIndex = 0;
let currentLightboxCarIndex = 0;
let isLightboxOpen = false;
let specsVisible = false;

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const carContainer = document.getElementById("carContainer");
const carTitle = document.getElementById("carTitle");
const carSpecs = document.getElementById("carSpecs");
const morePhotos = document.getElementById("morePhotos");
const progressIndicator = document.getElementById("progressIndicator");
const specsToggle = document.getElementById("specsToggle");
const soundBtn = document.getElementById("soundBtn");
const engineAudio = document.getElementById("engineAudio");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.querySelector(".lightbox-close");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const lightboxPrevBtn = document.querySelector(".lightbox-nav button:first-child");
const lightboxNextBtn = document.querySelector(".lightbox-nav button:last-child");

// Initialize the car showcase
function initCarShowcase() {
    showCar(currentIndex);
    setupEventListeners();
}

// Display car information
function showCar(index) {
    currentIndex = index;
    const car = cars[index];
    
    // Smooth transition effect
    carContainer.style.opacity = '0';
    setTimeout(() => {
        carContainer.style.backgroundImage = `url('${car.image}')`;
        carContainer.style.opacity = '1';
    }, 300);
    
    carSpecs.innerHTML = car.specs;
    carTitle.textContent = car.name;

    // Update more photos
    updateMorePhotos(car);

    // Update progress indicator
    updateProgressIndicator();

    // Update audio
    engineAudio.src = car.engineSound;
    isPlaying = false;
    soundBtn.textContent = "▶ Engine Sound";
    soundBtn.style.background = "linear-gradient(135deg, var(--primary-color), #d62839)";
}

// Update more photos section
function updateMorePhotos(car) {
    morePhotos.innerHTML = "";
    car.morePhotos.forEach((photo, i) => {
        const img = document.createElement("img");
        img.src = photo;
        img.onclick = () => {
            currentLightboxImageIndex = i;
            currentLightboxCarIndex = currentIndex;
            openLightbox(photo);
        };
        morePhotos.appendChild(img);
    });
}

// Update progress indicator dots
function updateProgressIndicator() {
    progressIndicator.innerHTML = "";
    cars.forEach((_, i) => {
        const dot = document.createElement("div");
        dot.className = `progress-dot ${i === currentIndex ? 'active' : ''}`;
        dot.onclick = () => showCar(i);
        progressIndicator.appendChild(dot);
    });
}

// Toggle car specifications visibility
function toggleSpecs() {
    specsVisible = !specsVisible;
    
    if (specsVisible) {
        carSpecs.classList.add("show");
        specsToggle.textContent = "Hide Specs";
    } else {
        carSpecs.classList.remove("show");
        specsToggle.textContent = "Show Specs";
    }
}

// Navigation functions
function nextCar() {
    if (isLightboxOpen) return;
    const nextIndex = (currentIndex + 1) % cars.length;
    showCar(nextIndex);
}

function prevCar() {
    if (isLightboxOpen) return;
    const prevIndex = (currentIndex - 1 + cars.length) % cars.length;
    showCar(prevIndex);
}

// Engine sound control
function toggleEngineSound() {
    if (isPlaying) {
        engineAudio.pause();
        isPlaying = false;
        soundBtn.textContent = "▶ Engine Sound";
        soundBtn.style.background = "linear-gradient(135deg, var(--primary-color), #d62839)";
    } else {
        engineAudio.play();
        isPlaying = true;
        soundBtn.textContent = "■ Stop Sound";
        soundBtn.style.background = "linear-gradient(135deg, #d62839, var(--primary-color))";
    }
}

// Lightbox functions
function openLightbox(imageSrc) {
    isLightboxOpen = true;
    lightboxImage.src = imageSrc;
    lightbox.classList.add("show");
}

function closeLightbox() {
    isLightboxOpen = false;
    lightbox.classList.remove("show");
}

function nextLightboxImage() {
    const car = cars[currentLightboxCarIndex];
    currentLightboxImageIndex = (currentLightboxImageIndex + 1) % car.morePhotos.length;
    lightboxImage.src = car.morePhotos[currentLightboxImageIndex];
}

function prevLightboxImage() {
    const car = cars[currentLightboxCarIndex];
    currentLightboxImageIndex = (currentLightboxImageIndex - 1 + car.morePhotos.length) % car.morePhotos.length;
    lightboxImage.src = car.morePhotos[currentLightboxImageIndex];
}

// Keyboard navigation
function handleKeyDown(event) {
    if (isLightboxOpen) {
        if (event.key === "ArrowRight") nextLightboxImage();
        else if (event.key === "ArrowLeft") prevLightboxImage();
        else if (event.key === "Escape") closeLightbox();
    } else {
        if (event.key === "ArrowRight") nextCar();
        else if (event.key === "ArrowLeft") prevCar();
        else if (event.key === "Escape") closeLightbox();
    }
}

// Setup all event listeners
function setupEventListeners() {
    specsToggle.addEventListener("click", toggleSpecs);
    soundBtn.addEventListener("click", toggleEngineSound);
    prevBtn.addEventListener("click", prevCar);
    nextBtn.addEventListener("click", nextCar);
    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrevBtn.addEventListener("click", prevLightboxImage);
    lightboxNextBtn.addEventListener("click", nextLightboxImage);
    document.addEventListener("keydown", handleKeyDown);
    searchBtn.addEventListener('click', searchCars);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchCars();
    });
}
function searchCars() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (!searchTerm) {
        showCar(currentIndex); // Show current car if search is empty
        return;
    }

    const foundIndex = cars.findIndex(car => 
        car.name.toLowerCase().includes(searchTerm)
    );

    if (foundIndex >= 0) {
        showCar(foundIndex);
    } else {
        alert("No matching cars found!");
    }
}
// Initialize the application
document.addEventListener("DOMContentLoaded", initCarShowcase);

