/* =================================
   1. PAGE NAVIGATION
================================= */

const pages = document.querySelectorAll(".page");

function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    if (pageId === "page-envelope") {
        document.body.classList.add("envelope-active");
    } else {
        document.body.classList.remove("envelope-active");
    }

    window.scrollTo(0, 0);
}

document.body.classList.add("envelope-active");

/* =================================
   2. BACKGROUND MUSIC
================================= */

const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");
const envelope = document.getElementById("open-envelope");

envelope.addEventListener("click", async () => {

    showPage("page-pin");

    if (music && music.paused) {

        try {
            await music.play();

            if (musicButton) {
                musicButton.textContent = "♫ Music ON";
            }

        } catch (error) {

            if (musicButton) {
                musicButton.textContent = "♫ Play Music";
            }

            console.log("Musik belum bisa diputar:", error);
        }
    }

});

// Tombol musik hanya aktif jika tersedia di HTML
if (musicButton && music) {

    musicButton.addEventListener("click", async () => {

        if (music.paused) {

            try {
                await music.play();
                musicButton.textContent = "♫ Music ON";

            } catch (error) {
                console.log("Musik gagal diputar:", error);
            }

        } else {

            music.pause();
            musicButton.textContent = "♫ Music OFF";

        }

    });

}

/* =================================
   3. PIN KEYPAD
================================= */

const correctPIN = "2301";

const pinInput = document.getElementById("pin-input");
const pinDisplay = document.getElementById("pin-display");
const pinMessage = document.getElementById("pin-message");

const numberButtons = document.querySelectorAll("[data-number]");
const deleteButton = document.getElementById("delete-pin");
const enterButton = document.getElementById("check-pin");


/* UPDATE BULATAN PIN */

function updatePinDisplay() {

    const totalDigits = pinInput.value.length;

    pinDisplay.innerHTML = "";

    for (let i = 0; i < 4; i++) {

        const dot = document.createElement("span");

        if (i < totalDigits) {
            dot.textContent = "●";
        } else {
            dot.textContent = "○";
        }

        pinDisplay.appendChild(dot);

    }

}


/* TOMBOL ANGKA */

numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (pinInput.value.length < 4) {

            pinInput.value += button.dataset.number;

            updatePinDisplay();

            pinMessage.textContent = "";

        }

    });

});


/* TOMBOL HAPUS */

deleteButton.addEventListener("click", () => {

    pinInput.value = pinInput.value.slice(0, -1);

    updatePinDisplay();

    pinMessage.textContent = "";

});


/* TOMBOL ENTER */

enterButton.addEventListener("click", () => {

    if (pinInput.value === correctPIN) {

        pinMessage.textContent = "Welcome, Abell! ♡";

        showPage("page-birthday");

        pinInput.value = "";

        updatePinDisplay();

    } else {

        pinMessage.textContent = "Wrong PIN! Try again ♡";

        pinInput.value = "";

        updatePinDisplay();

    }

});


/* =================================
   4. BIRTHDAY TO MEMORIES
================================= */

const memoriesButton = document.getElementById("to-memories");

memoriesButton.addEventListener("click", () => {

    showPage("page-memories");

});


/* =================================
   5. PHOTO SLIDESHOW
================================= */

const photos = [
    "img/1.jpeg",
    "img/2.jpeg",
    "img/3.jpeg",
    "img/4.jpeg",
    "img/5.jpeg",
    "img/7.jpeg",
    "img/6.jpeg",
    "img/8.jpeg",
    "img/9.jpeg",
    "img/10.jpeg",
    "img/11.jpeg",
];

let currentPhoto = 0;
let isChangingPhoto = false;

const memoryPhoto = document.getElementById("memory-photo");

// Optimasi gambar untuk HP
memoryPhoto.loading = "eager";
memoryPhoto.decoding = "async";

// Menyimpan foto yang sudah dimuat
const photoCache = new Map();

function preloadPhoto(index) {

    if (photoCache.has(index)) {
        return photoCache.get(index);
    }

    const promise = new Promise((resolve, reject) => {

        const image = new Image();

        image.onload = () => resolve(image);

        image.onerror = () => {
            reject(new Error("Gagal memuat: " + photos[index]));
        };

        image.src = photos[index];

    });

    photoCache.set(index, promise);

    return promise;
}

// Siapkan foto pertama dan kedua lebih awal
preloadPhoto(0).catch(console.error);
preloadPhoto(1).catch(console.error);

// Pergantian foto
async function nextPhoto() {

    if (isChangingPhoto) return;

    isChangingPhoto = true;

    const nextIndex = (currentPhoto + 1) % photos.length;

    try {

        // Tunggu sampai foto berikutnya selesai dimuat
        const loadedImage = await preloadPhoto(nextIndex);

        // Ganti foto setelah siap
        memoryPhoto.src = loadedImage.src;

        currentPhoto = nextIndex;

        // Siapkan foto selanjutnya
        const followingIndex =
            (currentPhoto + 1) % photos.length;

        preloadPhoto(followingIndex).catch(console.error);

    } catch (error) {

        console.error(error);

    } finally {

        isChangingPhoto = false;

    }

}

// Tombol Next Photo
document.getElementById("next-photo")
    .addEventListener("click", nextPhoto);

// Otomatis setiap 3 detik
setInterval(() => {

    if (
        document.getElementById("page-memories")
            .classList.contains("active")
    ) {
        nextPhoto();
    }

}, 3000);


/* TOMBOL NEXT PHOTO */

document.getElementById("next-photo")
    .addEventListener("click", nextPhoto);


/* FOTO BERGANTI OTOMATIS SETIAP 3 DETIK */

setInterval(() => {

    if (document.getElementById("page-memories").classList.contains("active")) {
        nextPhoto();
    }

}, 3000);

/* 6. MEMORIES TO QUOTES */
document.getElementById("to-quotes").addEventListener("click", () => {
    showPage("page-quotes");
});

/* 7. QUOTES SLIDESHOW */
const quotes = [
    "Aku harap kamu selalu punya alasan untuk bertahan, ya. Ingat ya, Tuhan nggak akan membawa kamu sejauh ini tanpa alasan. Pasti ada hikmah di balik setiap kejadian. Be nice ya ✨",
    "Semoga kamu selalu dikelilingi orang-orang yang membuatmu merasa cukup dan dihargai.",
    "Di antara banyaknya orang yang datang dan pergi, semoga kamu selalu menemukan orang yang memilih untuk tetap tinggal.",
    "Percaya sama prosesmu, everything will make sense someday.",
    "Kamu sudah sejauh ini, so please be proud of yourself.",
    "Semoga semua hal baik yang kamu tunggu finally finds its way to you.",
    "Keep going, walaupun cuma satu langkah kecil hari ini.",
    "Keep dreaming, keep growing, and never forget how far you’ve come.",
    "Mungkin sekarang belum terlihat hasilnya, but trust your journey.",
    "Jangan terlalu keras sama diri sendiri, you are allowed to grow at your own pace.",
    "Semoga suatu hari nanti kamu bisa melihat ke belakang dan tersenyum karena berhasil melewati semuanya.",
    "You deserve happiness, not just on special days, but on ordinary days too.",
    "Tidak semua hal harus berjalan sesuai rencana. Sometimes, unexpected things lead us to beautiful places.",
    "Semoga hal-hal yang diam-diam kamu doakan satu per satu menemukan jalannya untuk menjadi nyata.",
    "And whenever life gets difficult, remember that better days are still waiting for you. ♡"
];
let currentQuote = 0;

const quoteText = document.getElementById("quote-text");
const quoteNumber = document.getElementById("quote-number");

function changeQuote() {
    currentQuote = (currentQuote + 1) % quotes.length;

    quoteText.classList.remove("quote-appear");
    void quoteText.offsetWidth;

    quoteText.textContent = quotes[currentQuote];
    quoteNumber.textContent =
        String(currentQuote + 1).padStart(2, "0") + " / 15";

    quoteText.classList.add("quote-appear");
}

setInterval(() => {
    if (document.getElementById("page-quotes").classList.contains("active")) {
        changeQuote();
    }
}, 7000);

/* 8. QUOTES TO LETTER */
document.getElementById("to-letter").addEventListener("click", () => {
    showPage("page-letter");
});

/* =================================
   7. INITIAL PIN DISPLAY
================================= */

updatePinDisplay();

/* =================================
   BLOW THE CANDLES
================================= */

const blowButton = document.getElementById("blow-candles");
const birthdayCake = document.querySelector("#page-birthday .cake");
const wishText = document.getElementById("wish-text");

blowButton.addEventListener("click", () => {

    birthdayCake.classList.add("blown");

    wishText.textContent =
        "May all your wishes come true, Abell! ♡";

    blowButton.textContent = "Wish Made! ♡";

    blowButton.disabled = true;

});

/* LETTER ENVELOPE + CONFETTI */

const letterScene = document.getElementById("letter-scene");
const openLetterButton = document.getElementById("open-letter");
const letterInstruction = document.getElementById("letter-instruction");

function createConfetti() {
    const container = document.getElementById("confetti-container");

    if (!container) return;

    const colors = ["#F8BBD0", "#E8A1B5", "#FFF1E6", "#F4D6E3", "#FFFFFF"];
    const shapes = ["♥", "✦", "●", "♡"];

    for (let i = 0; i < 90; i++) {
        const piece = document.createElement("span");

        piece.className = "confetti-piece";
        piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        piece.style.left = Math.random() * 100 + "%";
        piece.style.color = colors[Math.floor(Math.random() * colors.length)];
        piece.style.fontSize = (Math.random() * 12 + 8) + "px";
        piece.style.animationDelay = Math.random() * 1.5 + "s";

        container.appendChild(piece);

        piece.addEventListener("animationend", () => piece.remove());
    }
}

if (openLetterButton && letterScene && letterInstruction) {
    openLetterButton.addEventListener("click", () => {
        letterScene.classList.add("open");
        letterInstruction.textContent = "A special message for you ♡";
        openLetterButton.textContent = "Opened suces♡";
        openLetterButton.disabled = true;

        createConfetti();
    });
}

if (openLetterButton && letterScene && letterInstruction) {
    openLetterButton.addEventListener("click", () => {
        letterScene.classList.add("open");
        letterInstruction.textContent = "A special message for you ♡";
        openLetterButton.textContent = "end ♡";
        openLetterButton.disabled = true;

        createConfetti();

        document.getElementById("to-ending").disabled = false;
    });
}

/* GO TO FINAL ENDING */
document.getElementById("to-ending").addEventListener("click", () => {
    showPage("page-ending");
});

/* FINAL POPUP */

document.getElementById("final-hug").addEventListener("click", () => {
    document.getElementById("final-popup").classList.add("show");
});

document.getElementById("close-popup").addEventListener("click", () => {
    document.getElementById("final-popup").classList.remove("show");
});