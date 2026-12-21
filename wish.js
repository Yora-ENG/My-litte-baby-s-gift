
const mainVideo = document.getElementById("sceneVideo");
const backgroundVideo = document.querySelector(".scene-video-bg");
const effectsLayer = document.getElementById("effects-layer");
// Synchronize the background video
mainVideo.addEventListener("timeupdate", () => {
    if (Math.abs(backgroundVideo.currentTime - mainVideo.currentTime) > 0.15) {
        backgroundVideo.currentTime = mainVideo.currentTime;
    }
});

mainVideo.addEventListener("play", () => backgroundVideo.play());
mainVideo.addEventListener("pause", () => backgroundVideo.pause());

// Create the interactive flame
const flame = document.createElement("button");
flame.className = "candle-flame";
flame.type = "button";
flame.setAttribute("aria-label", "Click the middle candle flame");

const flameImage = document.createElement("img");
flameImage.src = "assets/middle-flame.png";
flameImage.alt = "Candle flame";

flame.appendChild(flameImage);

effectsLayer.appendChild(flame);

// Position the flame over the middle candle
function positionFlame() {
    if (!mainVideo.videoWidth || !mainVideo.videoHeight) return;

    const scene = document.querySelector(".birthday-scene");
    const sceneWidth = scene.clientWidth;
    const sceneHeight = scene.clientHeight;

    const videoRatio = mainVideo.videoWidth / mainVideo.videoHeight;
    const sceneRatio = sceneWidth / sceneHeight;

    let videoWidth, videoHeight, offsetX, offsetY;

    if (videoRatio > sceneRatio) {
        videoWidth = sceneWidth;
        videoHeight = sceneWidth / videoRatio;
        offsetX = 0;
        offsetY = (sceneHeight - videoHeight) / 2;
    } else {
        videoHeight = sceneHeight;
        videoWidth = sceneHeight * videoRatio;
        offsetX = (sceneWidth - videoWidth) / 2;
        offsetY = 0;
    }

    // Middle candle position based on your screenshot

}
mainVideo.addEventListener("loadedmetadata", positionFlame);

if (mainVideo.readyState >= 1) {
    positionFlame();
}
window.addEventListener("resize", positionFlame);

let audioContext;
let analyser;
let microphone;
let listening = false;

document.querySelector(".birthday-scene").addEventListener("click", async () => {

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true
        });

        audioContext = new AudioContext();
        analyser = audioContext.createAnalyser();
        microphone = audioContext.createMediaStreamSource(stream);

        analyser.fftSize = 1024;
        microphone.connect(analyser);

        listening = true;

        detectBlow(stream);
    } catch (error) {
        alert("Please allow microphone access to make your wish!");
    }
});

function detectBlow(stream) {
    const data = new Uint8Array(analyser.fftSize);

    function checkSound() {
        if (!listening) return;

        analyser.getByteTimeDomainData(data);

        let sum = 0;

        for (let i = 0; i < data.length; i++) {
            const value = (data[i] - 128) / 128;
            sum += value * value;
        }

        const volume = Math.sqrt(sum / data.length);
console.log("Microphone volume:", volume);
        if (volume > 0.18) {
            listening = false;
            stream.getTracks().forEach(track => track.stop());

           document.getElementById("success-popup").classList.add("show"); 
            return;
        }

        requestAnimationFrame(checkSound);
    }

    checkSound();
}document.getElementById("continue-button").addEventListener("click", () => {
    // We'll connect the next page here later.
});