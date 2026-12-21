

const birthdayMusic = document.getElementById("birthdayMusic");

let audioContext;
let musicGain;

async function startMusic() {
    if (audioContext) return;

    audioContext = new AudioContext();

    const musicSource = audioContext.createMediaElementSource(birthdayMusic);

    musicGain = audioContext.createGain();

    musicSource.connect(musicGain);
    musicGain.connect(audioContext.destination);

    musicGain.gain.value = 0.02;

    birthdayMusic.volume = 1;
    birthdayMusic.currentTime = 135;

    await audioContext.resume();
    await birthdayMusic.play();

    const now = audioContext.currentTime;

    musicGain.gain.setValueAtTime(0.02, now);
    musicGain.gain.linearRampToValueAtTime(0.55, now + 5);
}
  

const introScreen = document.getElementById("introScreen");
const readyScreen = document.getElementById("readyScreen");

// FIRST: Click the envelope to reveal Ready, darling?
introScreen.addEventListener("click", () => {
startMusic();
    introScreen.style.opacity = "0";

    setTimeout(() => {
        introScreen.style.display = "none";
        readyScreen.style.display = "flex";
    }, 1500);

}, { once: true });


readyScreen.addEventListener("click", () => {

    readyScreen.style.opacity = "0";

    setTimeout(() => {

        readyScreen.style.display = "none";

        startCountdown();

    }, 1000);

}, { once: true });
  
/* MAGICAL COUNTDOWN DECORATIONS */

const countdownScreen =
    document.getElementById("countdownScreen");

const countdownNumber =
    document.getElementById("countdownNumber");

const countdownDecor =
    document.getElementById("countdownDecor");


function createCountdownDecorations() {

    countdownDecor.innerHTML = "";

    // Create twinkling stars

    for (let i = 0; i < 30; i++) {

        const star = document.createElement("span");

        star.className =
            "countdown-decoration little-star";

        star.textContent = "✦";

        star.style.left = Math.random() * 95 + "%";
        star.style.top = Math.random() * 95 + "%";

        star.style.fontSize =
            10 + Math.random() * 25 + "px";

        star.style.animationDelay =
            Math.random() * 3 + "s";

        countdownDecor.appendChild(star);
    }


    // Create pastel flowers

    const flowers = [
        [6, 25, "#e5c7f5", 55],
        [12, 78, "#e9aacd", 80],
        [21, 90, "#c4b7ee", 50],
        [88, 18, "#efc1d7", 65],
        [84, 83, "#e6b6dc", 80],
        [76, 91, "#b4cae4", 50]
    ];

    flowers.forEach(([x, y, color, size], i) => {

        const flower = document.createElement("div");

        flower.className =
            "countdown-decoration countdown-flower";

        flower.style.left = x + "%";
        flower.style.top = y + "%";
        flower.style.width = size + "px";
        flower.style.animationDelay = i * 0.6 + "s";

        flower.innerHTML = `
        <svg viewBox="0 0 100 100" width="100%">
            <g transform="translate(50 50)"
               fill="${color}">

                ${[0, 72, 144, 216, 288].map(angle =>
                    `<ellipse cy="-17" rx="14" ry="23"
                    transform="rotate(${angle})"/>`
                ).join("")}

                <circle r="9" fill="#fff3c7"/>

            </g>
        </svg>`;

        countdownDecor.appendChild(flower);
    });


    // Create floating balloons

    const balloons = [
        [11, 34, "#c2afe6"],
        [87, 42, "#abc8e7"],
        [80, 52, "#e2aac8"]
    ];

    balloons.forEach(([x, y, color], i) => {

        const balloon = document.createElement("div");

        balloon.className =
            "countdown-decoration countdown-balloon";

        balloon.style.left = x + "%";
        balloon.style.top = y + "%";
        balloon.style.width = "clamp(45px, 7vw, 85px)";
        balloon.style.animationDelay = i * 0.8 + "s";

        balloon.innerHTML = `
        <svg viewBox="0 0 100 170" width="100%">

            <path d="M50 90 C15 120 90 140 50 165"
                  stroke="#ead9ef"
                  stroke-width="2.5"
                  fill="none"/>

            <ellipse cx="50" cy="45"
                     rx="30" ry="42"
                     fill="${color}"/>

            <path d="M50 83 L41 96 L59 96Z"
                  fill="${color}"/>

            <ellipse cx="38" cy="29"
                     rx="6" ry="12"
                     fill="white" opacity="0.5"/>

        </svg>`;

        countdownDecor.appendChild(balloon);
    });
}

/* START THE MAGICAL COUNTDOWN */

function startCountdown() {

    createCountdownDecorations();

    countdownScreen.style.display = "flex";

    let number = 3;

    function showNumber() {

        countdownNumber.textContent = number;

        countdownNumber.classList.remove(
            "number-animation"
        );

        void countdownNumber.offsetWidth;

        countdownNumber.classList.add(
            "number-animation"
        );

        setTimeout(() => {

            number--;

            if (number > 0) {

                showNumber();

            } else {

                countdownNumber.textContent = "✦";

                countdownNumber.classList.remove(
                    "number-animation"
                );

                countdownNumber.style.opacity = "1";

                setTimeout(() => {

    revealBirthdayPage();

}, 500);

            }

        }, 2000);
    }

    showNumber();
}

/* REVEAL THE ORIGINAL BIRTHDAY WEBSITE */

function revealBirthdayPage() {

    const birthdayPage =
        document.getElementById("birthdayPage");

    birthdayPage.classList.add("show");

    countdownScreen.style.opacity = "0";

    setTimeout(() => {

        countdownScreen.style.display = "none";

    }, 1500);
}

/* ==================================
   MUSIC SELECTION TRANSITION
================================== */

const musicSelection = document.getElementById("musicSelection");
const birthdayPage = document.getElementById("birthdayPage");

let musicTransitionStarted = false;

window.addEventListener("message", (event) => {

    if (event.origin !== window.location.origin) return;
    if (event.source !== document.getElementById("birthdayFrame").contentWindow) return;
    if (event.data?.type !== "OPEN_MUSIC_SELECTION") return;
    if (musicTransitionStarted) return;

    musicTransitionStarted = true;

    // Fade the birthday page for 3 seconds
    birthdayPage.style.transition = "opacity 3s ease";
    birthdayPage.style.opacity = "0";
    birthdayPage.style.pointerEvents = "none";

    // Fade the current music at the same time
    if (audioContext && musicGain) {
        const now = audioContext.currentTime;
        const currentVolume = musicGain.gain.value;

        musicGain.gain.cancelScheduledValues(now);
        musicGain.gain.setValueAtTime(currentVolume, now);
        musicGain.gain.linearRampToValueAtTime(0, now + 3);
    }

    setTimeout(() => {

        birthdayMusic.pause();
        birthdayPage.style.display = "none";

        musicSelection.style.display = "flex";

        // Trigger the CSS fade-in
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                musicSelection.style.opacity = "1";
            });
        });

    }, 3000);

});


/* ==================================
   HOVER POP SOUND + CARD SELECTION
================================== */

const musicCards = document.querySelectorAll(".music-card");
const musicGrid = document.querySelector(".music-grid");

let selectedSong = null;

/* PRELOAD SONG FILES */

const songPreloads = [
    "assets/song1.mp3",
    "assets/song2.mp3",
    "assets/song3.mp3"
];

songPreloads.forEach(file => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.src = file;
    audio.load();
});

function playHoverPop() {

    // Use the existing AudioContext
    // from the envelope music
    if (!audioContext || audioContext.state !== "running") {
        return;
    }

    const now = audioContext.currentTime;

    const oscillator = audioContext.createOscillator();
    const popGain = audioContext.createGain();

    oscillator.type = "sine";

    oscillator.frequency.setValueAtTime(650, now);
    oscillator.frequency.exponentialRampToValueAtTime(
        920, now + 0.08
    );

    popGain.gain.setValueAtTime(0.0001, now);
    popGain.gain.exponentialRampToValueAtTime(
        0.045, now + 0.012
    );
    popGain.gain.exponentialRampToValueAtTime(
        0.0001, now + 0.13
    );

    oscillator.connect(popGain);
    popGain.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.14);
}

musicCards.forEach(card => {

    // POP AS SOON AS CURSOR ENTERS
    card.addEventListener("mouseenter", () => {

        if (selectedSong !== null) return;

        card.classList.remove("hover-pop");
        void card.offsetWidth;
        card.classList.add("hover-pop");

        playHoverPop();
    });

    // RETURN TO NORMAL
    card.addEventListener("mouseleave", () => {
        card.classList.remove("hover-pop");
    });


    // BIGGER POP + START CHOSEN SONG
    card.addEventListener("click", async () => {

        if (selectedSong !== null) return;

        selectedSong = card.dataset.song;
setTimeout(() => {
    document.getElementById("storybookPage").classList.add("show");
}, 1000);
        // Keep the existing selection animation
        card.classList.remove("hover-pop");
        musicGrid.classList.add("has-selection");
        card.classList.add("selected");

        console.log("Selected song:", selectedSong);

        // Choose the correct MP3 and starting time
        const songs = {
            "1": {
                file: "assets/song1.mp3",
                start: 38
            },
            "2": {
                file: "assets/song2.mp3",
                start: 64
            },
            "3": {
                file: "assets/song3.mp3",
                start: 0
            }
        };

        const chosen = songs[selectedSong];

        // Create the music player
        const chosenAudio = new Audio(chosen.file);
        chosenAudio.preload = "auto";
        chosenAudio.volume = 0;
        chosenAudio.loop = true;

        // Save it for the next page
        window.selectedBirthdayAudio = chosenAudio;

        // Start at the chosen timestamp
        const startSong = async () => {
            chosenAudio.currentTime = chosen.start;

            try {
                await chosenAudio.play();
            } catch (error) {
                console.error("Song couldn't play:", error);
            }
        };

        // Wait for metadata so seeking works reliably
        if (chosenAudio.readyState >= 1) {
            await startSong();
        } else {
            chosenAudio.addEventListener(
                "loadedmetadata",
                startSong,
                { once: true }
            );
            chosenAudio.load();
        }

        // Smoothly fade music in
        let volume = 0;

        const fadeIn = setInterval(() => {
            volume = Math.min(volume + 0.025, 0.55);
            chosenAudio.volume = volume;

            if (volume >= 0.55) {
                clearInterval(fadeIn);
            }
        }, 100);
    });
});

