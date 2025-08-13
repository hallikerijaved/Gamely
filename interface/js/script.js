// 🕹 Game commands data per game
const gameCommands = [
    { // Legilimens
        keys: [
            { icon: "mouse", action: "Click the buttons" }
        ]
    },
    { // Memory Cards
        keys: [
            { icon: "mouse", action: "Click the cards" }
        ]
    },
    { // LabyQuest
        keys: [
            { icon: "arrow-up", action: "Move up" },
            { icon: "arrow-down", action: "Move down" },
            { icon: "arrow-left", action: "Move left" },
            { icon: "arrow-right", action: "Move right" }
        ]
    },
    { // AI Chess
        keys: [
            { icon: "mouse", action: "Move the pieces" }
        ]
    },
    { // Pacman
        keys: [
            { key: "Space", action: "Pause" },
            { icon: "arrow-up", action: "Move up" },
            { icon: "arrow-down", action: "Move down" },
            { icon: "arrow-left", action: "Move left" },
            { icon: "arrow-right", action: "Move right" }
        ]
    },
    { // SpeedyVerse
        keys: [
            { key: "C", action: "Insert a coin" },
            { key: "M", action: "Mute sound" },
            { icon: "arrow-left", action: "Move left" },
            { icon: "arrow-right", action: "Move right" },
            { icon: "arrow-up", action: "Speed up" },
            { icon: "arrow-down", action: "Slow down" }
        ]
    },
    { // Quizely
        keys: [
            { icon: "mouse", action: "Click the buttons" }
        ]
    },
];

// 📌 Function to open the popup
function openPopup(index) {
    if (index < 0 || index >= gamesData.length) {
        console.error("Invalid popup index.");
        return;
    }

    const popupContainer = document.getElementById("popup-container");
    const popupImage = document.getElementById("popup-image");
    const popupTitle = document.getElementById("popup-title");
    const popupDescription = document.getElementById("popup-description");
    const popupCreator = document.getElementById("popup-creator");
    popupCreator.innerHTML = `Made by <a href="${gamesData[index].creatorLink}" target="_blank" class="creator-link">${gamesData[index].creator}</a>`;
    const playGameBtn = document.getElementById("play-game-btn");
    const commandsTable = document.getElementById("popup-commands").querySelector("tbody");
    
    // Fill in the game info
    popupImage.src = gamesData[index].image;
    popupTitle.textContent = gamesData[index].title;
    popupDescription.textContent = gamesData[index].description;
    popupImage.style.borderRadius = "15px";
    playGameBtn.onclick = () => openGame(index);

    // Clear the commands table
    commandsTable.innerHTML = "";
    gameCommands[index].keys.forEach(cmd => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                ${cmd.icon 
                    ? `<i data-lucide="${cmd.icon}"></i>` 
                    : `<strong class="key-box">${cmd.key}</strong>`}
            </td>
            <td>${cmd.action}</td>
        `;
        commandsTable.appendChild(row);
    });

    // 🔄 Reload Lucide icons after dynamic content
    lucide.createIcons();

    popupContainer.style.display = "flex";
}

// 📌 Function to close the popup
function closePopup() {
    document.getElementById("popup-container").style.display = "none";
}

// 📌 Redirect to jeux.html with a game index (anchor link)
function redirectToJeux(index) {
    window.location.href = `jeux.html?game=${index}#popup-container`;
}

// 🔄 Check if redirected to open popup from homepage
document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has("game")) {
        const gameIndex = parseInt(urlParams.get("game"));
        if (!isNaN(gameIndex)) {
            openPopup(gameIndex);
        }
    }
});

// 🚀 Close popup when clicking outside
window.onclick = function (event) {
    const popupContainer = document.getElementById("popup-container");
    if (event.target === popupContainer) {
        closePopup();
    }
};

// ~~~~🎠 Carousel with Swiper.js~~~~
var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    spaceBetween: 20,
    loop: true,
    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },
    breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 20 },
        768: { slidesPerView: 3, spaceBetween: 30 },
        1024: { slidesPerView: 4, spaceBetween: 40 }
    }
});

// ~~~~🏆 Responsive Burger Menu~~~~
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = document.querySelector('.menu-toggle i');

    navLinks.classList.toggle('active');

    if (navLinks.classList.contains('active')) {
        menuIcon.setAttribute('data-lucide', 'x');
    } else {
        menuIcon.setAttribute('data-lucide', 'menu');
    }

    lucide.createIcons();
}

// ~~~~~~🕹 Game data~~~~~~
const gamesData = [
    {
        title: "Legilimens",
        image: "images/legilimens.png",
        description: "A game that reads your mind and twists your brain!",
        link: "../Game/Legilimens/index.html",
        creator: "Prashant",
        creatorLink: "https://github.com/Praashoo7"
    },
    {
        title: "Memory Cards",
        image: "images/memorycard.png",
        description: "A memory game where you must find the pairs.",
        link: "../Game/MemoryCards/index.html",
        creator: "Talha",
        creatorLink: "https://github.com/he-is-talha"
    },
    {
        title: "LabyQuest",
        image: "images/labyquest.png",
        description: "Explore and solve randomly generated mazes.",
        link: "../Game/LabyQuest/index.html",
        creator: "Yilmazer",
        creatorLink: "https://codepen.io/Abdullah-Yilmazer"
    },
    {
        title: "AI Chess",
        image: "images/aichess.png",
        description: "Play chess against an artificial intelligence.",
        link: "../Game/ChessAI/index.html",
        creator: "jak_e",
        creatorLink: "https://codepen.io/jak_e"
    },
    {
        title: "Pacman",
        image: "images/pacman.png",
        description: "Avoid the ghosts and eat all the pac-dots.",
        link: "../Game/Pacman/index.html",
        creator: "mumuy",
        creatorLink: "https://github.com/mumuy"
    },
    {
        title: "SpeedyVerse",
        image: "images/speedyverse.png",
        description: "3D race with obstacles to avoid.",
        link: "../Game/SpeedyVerse/index.html",
        creator: "KodeMeister",
        creatorLink: "https://github.com/KodeMeister-YT"
    },
    {
        title: "Quizely",
        image: "images/quiz.png",
        description: "Test your knowledge with various questions on Gamely!",
        link: "../Game/Quizely/QCM_JavaScript.html",
        creator: "Paulehm",
        creatorLink: "https://github.com/snyzeroff"
    }
];

// 🔄 Check if "game" parameter is in the URL
document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const gameIndex = params.get("game");

    if (gameIndex !== null) {
        openPopup(parseInt(gameIndex));
    }
});

// Load icons on startup
document.addEventListener("DOMContentLoaded", function () {
    lucide.createIcons();
});

// 🎭 Initialize AOS.js for animations
document.addEventListener("DOMContentLoaded", function () {
    AOS.init({
        duration: 800,
        easing: "ease-out-quart",
        once: true 
    });
});

// 📌 Function to open the game popup
function openGame(index) {
    const gamePopup = document.getElementById("game-popup");
    const gameIframe = document.getElementById("game-iframe");
    const popupContainer = document.getElementById("popup-container"); 

    if (index < 0 || index >= gamesData.length) {
        console.error("Invalid game index.");
        return;
    }

    popupContainer.style.animation = "fadeOutScale 0.4s ease forwards";
    setTimeout(() => {
        popupContainer.style.display = "none";
        popupContainer.style.animation = "";
    }, 400);

    gameIframe.src = gamesData[index].link;

    gamePopup.style.display = "flex";
    gamePopup.style.animation = "fadeInScale 0.4s ease forwards";

    setTimeout(() => {
        gamePopup.classList.add("visible");
    }, 50);

    lucide.createIcons();
}

// 📌 Close the game popup by clicking outside
document.addEventListener("click", function (event) {
    const gamePopup = document.getElementById("game-popup");
    if (event.target === gamePopup) {
        closeGamePopup();
    }
});

// 📌 Function to close the game popup
function closeGamePopup() {
    const gamePopup = document.getElementById("game-popup");
    const gameIframe = document.getElementById("game-iframe");

    gameIframe.src = "";
    gamePopup.style.display = "none";

    if (document.fullscreenElement) {
        document.exitFullscreen();
    }
}

// 📌 Toggle fullscreen mode
function toggleFullscreen() {
    const gameIframe = document.getElementById("game-iframe");

    if (!document.fullscreenElement) {
        gameIframe.requestFullscreen().catch(err => {
            console.error(`Error enabling fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// 📌 Reload the game
function reloadGame() {
    const gameIframe = document.getElementById("game-iframe");

    if (gameIframe.src) {
        gameIframe.src = gameIframe.src;
    }
}

// 📌 Link "Play Game" button with popup
document.querySelectorAll(".play-game-btn").forEach((btn, index) => {
    btn.addEventListener("click", (event) => {
        event.stopPropagation();
        openGame(index);
    });
});

// ~~~~~~Carousel about.html~~~~~~
document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector(".carousel-container");
    let isDown = false;
    let startX;
    let scrollLeft;

    // 🖱️ Drag & Drop effect to scroll horizontally with mouse
    if (slider) {
        slider.addEventListener("mousedown", (e) => {
            isDown = true;
            slider.classList.add("grabbing");
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener("mouseleave", () => {
            isDown = false;
            slider.classList.remove("grabbing");
        });

        slider.addEventListener("mouseup", () => {
            isDown = false;
            slider.classList.remove("grabbing");
        });

        slider.addEventListener("mousemove", (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2;
            slider.scrollLeft = scrollLeft - walk;
        });
    }

    // 🛠️ Adjust carousel height
    function adjustCarouselHeight() {
        let activeSlide = document.querySelector(".presentation-carousel .swiper-slide-active");
        let carousel = document.querySelector(".presentation-carousel");
        if (activeSlide && carousel) {
            let content = activeSlide.querySelector(".table-container") || activeSlide;
            let newHeight = content.scrollHeight + 120;
            gsap.to(carousel, { height: newHeight, duration: 0.5, ease: "power2.inOut" });
        }
    }    
    
    // 🎠 Initialize Swiper.js
    var swiper = new Swiper(".presentation-carousel", {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        effect: "slide",
        grabCursor: true,
        centeredSlides: true,
        speed: 600,
        on: {
            init: function () {
                setTimeout(adjustCarouselHeight, 100);
            },
            slideChangeTransitionEnd: function () {
                adjustCarouselHeight();
            }
        }
    });

    // 🔄 Check again after full load
    window.addEventListener("load", () => {
        adjustCarouselHeight();
        setTimeout(adjustCarouselHeight, 200);
    });

    // 🛠️ Prevent drag-scroll when using arrows
    document.querySelectorAll('.swiper-button-next, .swiper-button-prev').forEach(button => {
        button.addEventListener('click', () => {
            isDown = false;
        });
    });
});
