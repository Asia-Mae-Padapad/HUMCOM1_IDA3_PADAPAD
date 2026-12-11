const menuToggle = document.getElementById("menu-toggle");
const primaryNavigation = document.getElementById("primary-navigation");
const galleryVideo = document.getElementById("gallery-video-player");
const galleryVideoPlay = document.getElementById("gallery-video-play");
const galleryVideoStatus = document.getElementById("gallery-video-status");
const galleryLightbox = document.getElementById("gallery-lightbox");
const galleryLightboxImage = document.getElementById("gallery-lightbox-image");
const galleryCloseButton = document.querySelector(".gallery-lightbox-close");

if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = primaryNavigation.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
}

if (galleryVideo && galleryVideoPlay && galleryVideoStatus) {
    let playbackWatchdog;
    let playbackStartTime = 0;

    const updatePlayButton = function (isPlaying) {
        galleryVideoPlay.textContent = isPlaying ? "Pause video" : "Play video";
        galleryVideoPlay.setAttribute("aria-pressed", String(isPlaying));
    };

    const startPlaybackWatchdog = function () {
        playbackStartTime = galleryVideo.currentTime;
        window.clearTimeout(playbackWatchdog);
        playbackWatchdog = window.setTimeout(function () {
            if (!galleryVideo.paused && galleryVideo.currentTime <= playbackStartTime + 0.1) {
                galleryVideo.pause();
                updatePlayButton(false);
                galleryVideoStatus.textContent = "Open this page through VS Code Live Server to play the local video. Watch on YouTube is an alternative.";
            }
        }, 3000);
    };

    galleryVideoPlay.addEventListener("click", function () {
        galleryVideoStatus.textContent = "";

        if (galleryVideo.paused) {
            galleryVideo.play().catch(function () {
                updatePlayButton(false);
                galleryVideoStatus.textContent = "Open this page through VS Code Live Server to play the local video. Watch on YouTube is an alternative.";
            });
        } else {
            galleryVideo.pause();
        }
    });

    galleryVideo.addEventListener("play", function () {
        startPlaybackWatchdog();
    });

    galleryVideo.addEventListener("playing", function () {
        window.clearTimeout(playbackWatchdog);
        updatePlayButton(true);
        galleryVideoStatus.textContent = "";
    });

    galleryVideo.addEventListener("timeupdate", function () {
        if (galleryVideo.currentTime > playbackStartTime + 0.1) {
            window.clearTimeout(playbackWatchdog);
            updatePlayButton(true);
        }
    });

    galleryVideo.addEventListener("pause", function () {
        window.clearTimeout(playbackWatchdog);
        updatePlayButton(false);
    });

    galleryVideo.addEventListener("ended", function () {
        updatePlayButton(false);
    });

    galleryVideo.addEventListener("error", function () {
        updatePlayButton(false);
        galleryVideoStatus.textContent = "Open this page through VS Code Live Server to play the local video. Watch on YouTube is an alternative.";
    });
}

if (galleryLightbox && galleryLightboxImage && galleryCloseButton) {
    document.querySelectorAll(".gallery-item").forEach(function (item) {
        item.addEventListener("click", function (event) {
            event.preventDefault();
            const thumbnail = item.querySelector("img");
            galleryLightboxImage.src = item.href;
            galleryLightboxImage.alt = thumbnail.alt;
            galleryLightbox.showModal();
        });
    });

    galleryCloseButton.addEventListener("click", function () {
        galleryLightbox.close();
    });

    galleryLightbox.addEventListener("click", function (event) {
        if (event.target === galleryLightbox) {
            galleryLightbox.close();
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        if (primaryNavigation && menuToggle) {
            primaryNavigation.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    }
});
