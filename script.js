

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", function () {

    // Reveal the existing surprise message
    surpriseMessage.classList.remove("hidden");

    surpriseButton.textContent = "I knew you'd click! ♡";
    surpriseButton.disabled = true;

    // Wait 3 seconds, then tell the parent page
    // to start the transition
    setTimeout(() => {
        window.parent.postMessage(
            { type: "OPEN_MUSIC_SELECTION" },
            window.location.origin
        );
    }, 3000);

}, { once: true });
