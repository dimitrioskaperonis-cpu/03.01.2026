// Configuration - YouTube Behavior
// Αν θέλετε τα YouTube βίντεο να ανοίγουν απευθείας στο YouTube (σε νέα καρτέλα) 
// αντί για embed, αλλάξτε το false σε true
const OPEN_YOUTUBE_IN_NEW_TAB = true; // false = embed στο modal, true = άνοιγμα σε νέα καρτέλα

// Video data - Προσθέστε τα YouTube βίντεο σας εδώ
// Απλά προσθέστε το YouTube URL - δεν χρειάζεται type
const videos = [
    {
        title: "ΚΕΕΘΕΣΥ ΧΑΛΚΙΔΑΣ",
        description: "Διαφημιστικό για επιχείρηση",
        src: "https://www.youtube.com/watch?v=otZXPYIA-A8",
        category: "Επιχείρηση"
    },
    {
        title: "Πώληση Ακινήτου",
        description: "Διαφημιστικό για πώληση ακινήτου",
        src: "https://www.youtube.com/watch?v=f5HXgGjGVcg",
        category: "Μεσιτικο"
    },
    {
        title: "Γάμος",
        description: "Γάμος στην Δροσιά Χαλκίδας",
        src: "https://www.youtube.com/watch?v=kxpHgSb8DAU",
        category: "Κοινωνικές εκδηλώσεις"
    },
    {
        title: "Διοργανώσεις",
        description: "Τελετή Λήξης Αθλητικού Ομίλου",
        src: "https://www.youtube.com/watch?v=6HaQje_nDvA&t=478s",
        category: "Κοινωνικές εκδηλώσεις"
    },
    {
        title: "Γάμος",
        description: "Γάμος στην Πετρούπολη",
        src: "https://www.youtube.com/watch?v=g89ntjMihP0",
        category: "Κοινωνικές εκδηλώσεις"
    },
    {
        title: "Διαφημιστικό",
        description: "Διάφορες Δουλειές",
        src: "https://www.youtube.com/watch?v=C6psgFpzE_0",
        category: "Κοινωνικές εκδηλώσεις"
    },
    {
        title: "Εύβοια",
        description: "Αμέλαντες Ευβοίας: Ιερός Ναός Κατάθεσης της Τίμιας Ζώνης της Παναγίας και Προφήτης Ηλίας",
        src: "https://www.youtube.com/watch?v=Ong-5zj0VGI",
        category: "Τοπία"
    },
    {
        title: "Άθλημα",
        description: "Αγώνες Kanoe Kayak Slalom Team",
        src: "https://www.youtube.com/watch?v=jyz8lQE400U",
        category: "Αγώνες"
    },
    {
        title: "Διαφήμιση για ξενοδοχείο",
        description: "Neilson Messini Beachclub",
        src: "https://www.youtube.com/watch?v=B3Kjn_eKolY",
        category: "Επιχείρηση"
    }
    // Προσθέστε περισσότερα βίντεο αλλάζοντας τα VIDEO_ID_X με τα πραγματικά YouTube IDs
    // Προτεινόμενες κατηγορίες: "Τοπία", "Αστικές", "Θάλασσα", "Βουνά", "Γεωργία", "Εκδηλώσεις", "Νησιά", "Ξενοδοχεία", "Ακίνητα", κτλ.
];

// Hero Slideshow Images - Προσθέστε τα paths των φωτογραφιών σας εδώ
const heroImages = [
    "images/DJI_0937.jpg",
    "images/dji_export_1666888682009.jpg",
    "images/DJI_20250818195944_0036_D.jpg",
    "images/dji_fly_20250818_202548_0053_1755972554136_photo.jpg",
    "images/IMG_20220628_083630.jpg",
    // Προσθέστε περισσότερες φωτογραφίες εδώ - προσθέστε κόμμα (,) στο τέλος της προηγούμενης γραμμής
    // "images/υδρογειος.jpg",
    // "images/dji_export_1685038096832.jpg",
    // "images/IMG_20220628_083630.jpg"
   ];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    setupCategoryFilters();
    loadVideos();
    setupSmoothScrolling();
    setupFontSizeControls();
    loadSavedFontSize();
    setupHeroSlideshow();
});

// Current active category filter
let currentCategory = 'Όλα';

// Helper function to extract YouTube video ID from various URL formats
function getYouTubeVideoId(url) {
    if (!url) return null;
    
    // Handle various YouTube URL formats
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
        /youtube\.com\/watch\?.*v=([^&\n?#]+)/
    ];
    
    for (let pattern of patterns) {
        const match = url.match(pattern);
        if (match && match[1]) {
            return match[1];
        }
    }
    
    return null;
}

// Setup category filter buttons
function setupCategoryFilters() {
    const categoryFilters = document.getElementById('categoryFilters');
    const categories = ['Όλα'];
    
    // Get all unique categories from videos
    videos.forEach(video => {
        if (video.category && !categories.includes(video.category)) {
            categories.push(video.category);
        }
    });
    
    // Create filter buttons
    categories.forEach(category => {
        const button = document.createElement('button');
        button.className = 'category-btn';
        button.textContent = category;
        button.setAttribute('data-category', category);
        
        if (category === 'Όλα') {
            button.classList.add('active');
        }
        
        button.addEventListener('click', () => filterVideos(category));
        categoryFilters.appendChild(button);
    });
}

// Filter videos by category
function filterVideos(category) {
    currentCategory = category;
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    
    // Filter and display videos
    loadVideos();
}

// Load videos into the grid
function loadVideos() {
    const videoGrid = document.getElementById('videoGrid');
    videoGrid.innerHTML = ''; // Clear existing videos
    
    // Filter videos based on current category
    const filteredVideos = currentCategory === 'Όλα' 
        ? videos 
        : videos.filter(video => video.category === currentCategory);
    
    if (filteredVideos.length === 0) {
        videoGrid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; padding: 2rem; color: var(--text-light);">Δεν υπάρχουν διαθέσιμα βίντεο σε αυτή την κατηγορία.</p>';
        return;
    }

    filteredVideos.forEach((video, displayIndex) => {
        // Find original index in videos array
        const originalIndex = videos.findIndex(v => v === video);
        
        const videoItem = document.createElement('div');
        videoItem.className = 'video-item';
        videoItem.setAttribute('data-index', originalIndex);
        videoItem.setAttribute('data-category', video.category || '');
        
        // Get YouTube thumbnail
        const youtubeId = getYouTubeVideoId(video.src);
        let thumbnailSrc = '';
        if (youtubeId) {
            thumbnailSrc = `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
        }
        
        videoItem.innerHTML = `
            <div class="video-thumbnail">
                <img src="${thumbnailSrc}" alt="${video.title}" onerror="this.src='https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg'">
                <div class="play-button">▶</div>
            </div>
            <div class="video-info">
                <h3>${video.title}</h3>
                <p>${video.description}</p>
                ${video.category ? `<span class="video-category">${video.category}</span>` : ''}
            </div>
        `;
        
        // Add click event - check if we should open in new tab
        if (OPEN_YOUTUBE_IN_NEW_TAB) {
            videoItem.addEventListener('click', (e) => {
                e.preventDefault();
                window.open(video.src, '_blank');
            });
        } else {
            videoItem.addEventListener('click', () => openModal(originalIndex));
        }
        
        videoGrid.appendChild(videoItem);
    });
}

// Open video modal
function openModal(index) {
    const modal = document.getElementById('videoModal');
    const youtubeVideo = document.getElementById('youtubeVideo');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    
    const video = videos[index];
    
    // Set title and description
    modalTitle.textContent = video.title;
    modalDescription.textContent = video.description;
    
    const youtubeId = getYouTubeVideoId(video.src);
    const youtubeFallback = document.getElementById('youtubeFallback');
    const youtubeLink = document.getElementById('youtubeLink');
    
    if (youtubeId) {
        // Set fallback link to original YouTube URL
        youtubeLink.href = video.src;
        
        // Try to load embed - if it fails, fallback will be shown
        youtubeVideo.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;
        
        // Show iframe, hide fallback initially
        youtubeVideo.style.display = 'block';
        youtubeFallback.style.display = 'none';
    } else {
        // Invalid YouTube URL, show fallback
        youtubeVideo.style.display = 'none';
        youtubeFallback.style.display = 'block';
        youtubeLink.href = video.src;
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('videoModal');
    const youtubeVideo = document.getElementById('youtubeVideo');
    const youtubeFallback = document.getElementById('youtubeFallback');
    
    modal.style.display = 'none';
    
    // Stop YouTube video by removing src
    youtubeVideo.src = '';
    youtubeFallback.style.display = 'none';
    
    document.body.style.overflow = 'auto';
}

// Setup modal close events
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('videoModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });
});

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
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
}

// Font Size Controls
let currentFontSize = 16; // Default font size in pixels
const minFontSize = 12;
const maxFontSize = 24;
const fontSizeStep = 2;

function setupFontSizeControls() {
    const fontIncrease = document.getElementById('fontIncrease');
    const fontDecrease = document.getElementById('fontDecrease');
    const fontReset = document.getElementById('fontReset');
    
    fontIncrease.addEventListener('click', increaseFontSize);
    fontDecrease.addEventListener('click', decreaseFontSize);
    fontReset.addEventListener('click', resetFontSize);
}

function increaseFontSize() {
    if (currentFontSize < maxFontSize) {
        currentFontSize += fontSizeStep;
        applyFontSize();
        saveFontSize();
    }
}

function decreaseFontSize() {
    if (currentFontSize > minFontSize) {
        currentFontSize -= fontSizeStep;
        applyFontSize();
        saveFontSize();
    }
}

function resetFontSize() {
    currentFontSize = 16;
    applyFontSize();
    saveFontSize();
}

function applyFontSize() {
    document.documentElement.style.setProperty('--base-font-size', currentFontSize + 'px');
}

function saveFontSize() {
    localStorage.setItem('fontSize', currentFontSize.toString());
}

function loadSavedFontSize() {
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        const size = parseInt(savedFontSize);
        if (size >= minFontSize && size <= maxFontSize) {
            currentFontSize = size;
            applyFontSize();
        }
    }
}

// Hero Slideshow Setup
let leftCurrentIndex = 0;
let rightCurrentIndex = 0;
let slideshowInterval;

function setupHeroSlideshow() {
    if (heroImages.length === 0) {
        // Αν δεν υπάρχουν φωτογραφίες, κρύβουμε τα slideshows
        document.querySelectorAll('.hero-side').forEach(side => {
            side.style.display = 'none';
        });
        return;
    }

    const leftSlideshow = document.getElementById('leftSlideshow');
    const rightSlideshow = document.getElementById('rightSlideshow');

    // Load images into both slideshows
    heroImages.forEach((imageSrc, index) => {
        const leftImg = document.createElement('img');
        leftImg.src = imageSrc;
        leftImg.alt = `Hero image ${index + 1}`;
        if (index === 0) leftImg.classList.add('active');
        leftSlideshow.appendChild(leftImg);

        const rightImg = document.createElement('img');
        rightImg.src = imageSrc;
        rightImg.alt = `Hero image ${index + 1}`;
        // Start right slideshow from a different position for variety
        if (index === Math.floor(heroImages.length / 2)) rightImg.classList.add('active');
        rightSlideshow.appendChild(rightImg);
    });

    // Set initial right index
    rightCurrentIndex = Math.floor(heroImages.length / 2);

    // Start slideshow
    startSlideshow();
}

function startSlideshow() {
    // Clear any existing interval
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
    }

    // Change images every 2 seconds (1000ms)
    slideshowInterval = setInterval(() => {
        changeSlide('left');
        changeSlide('right');
    }, 2000);
}

function changeSlide(side) {
    const slideshow = document.getElementById(side + 'Slideshow');
    const images = slideshow.querySelectorAll('img');
    
    if (images.length === 0) return;

    let currentIndex = side === 'left' ? leftCurrentIndex : rightCurrentIndex;

    // Remove active class from current image
    images[currentIndex].classList.remove('active');

    // Move to next image
    currentIndex = (currentIndex + 1) % images.length;

    // Add active class to next image
    images[currentIndex].classList.add('active');

    // Update the index
    if (side === 'left') {
        leftCurrentIndex = currentIndex;
    } else {
        rightCurrentIndex = currentIndex;
    }
}

