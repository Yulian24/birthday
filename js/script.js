
// =========================
// ELEMENTS
// =========================

// Opening Elements
const openButton = document.getElementById("openButton");
const envelope = document.getElementById("envelope");
const openingPage = document.querySelector(".opening-page");

// Popup Elements
const messageOverlay = document.getElementById("messageOverlay");
const closeButton = document.getElementById("closeButton");
const continueButton = document.getElementById("continueButton");

// Birthday Page
const birthdayPage = document.getElementById("birthdayPage");

// Gallery Page
const galleryPage = document.getElementById("galleryPage");
const nextGalleryButton = document.getElementById("nextGalleryButton");
const backBirthdayButton = document.getElementById("backBirthdayButton");
const nextLoveLetterButton = document.getElementById("nextLoveLetterButton");

// Love Letter Page
const loveLetterPage = document.getElementById("loveLetterPage");
const backGalleryButton = document.getElementById("backGalleryButton");
const nextGameButton = document.getElementById("nextGameButton");
const letterEnvelope = document.getElementById("letterEnvelope");
const letterPaper = document.getElementById("letterPaper");
const envelopeInstruction = document.getElementById("envelopeInstruction");

// Mini Game Page
const gamePage = document.getElementById("gamePage");
const backLoveLetterButton = document.getElementById("backLoveLetterButton");
const quizCard = document.getElementById("quizCard");
const questionNumber = document.getElementById("questionNumber");
const questionProgress = document.getElementById("questionProgress");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizNextButton = document.getElementById("quizNextButton");
const quizResult = document.getElementById("quizResult");
const resultTitle = document.getElementById("resultTitle");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const playAgainButton = document.getElementById("playAgainButton");

// Music Elements
const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

// Hearts Container
const heartsContainer = document.getElementById("heartsContainer");


// =========================
// OPEN GIFT
// =========================

openButton.addEventListener("click", () => {

    envelope.classList.add("open");

    backgroundMusic.play()
        .then(() => {
            musicButton.textContent = "♫";
        })
        .catch(() => {
            console.log("Musik belum dapat diputar.");
        });

    setTimeout(() => {
        messageOverlay.classList.add("active");
    }, 800);

});


// =========================
// CLOSE MESSAGE
// =========================

closeButton.addEventListener("click", () => {
    messageOverlay.classList.remove("active");
});

messageOverlay.addEventListener("click", (event) => {

    if (event.target === messageOverlay) {
        messageOverlay.classList.remove("active");
    }

});


// =========================
// PAGE NAVIGATION
// =========================

function showPage(pageToShow) {

    // Sembunyikan halaman Opening
    openingPage.style.display = "none";

    // Nonaktifkan semua halaman lainnya
    birthdayPage.classList.remove("active");
    galleryPage.classList.remove("active");
    loveLetterPage.classList.remove("active");
    gamePage.classList.remove("active");

    // Tampilkan halaman yang dipilih
    pageToShow.classList.add("active");

    // Kembali ke posisi paling atas
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// From Opening to Birthday Wishes
continueButton.addEventListener("click", () => {

    messageOverlay.classList.remove("active");

    showPage(birthdayPage);

});


// From Birthday Wishes to Gallery
nextGalleryButton.addEventListener("click", () => {

    showPage(galleryPage);

});


// From Gallery back to Birthday Wishes
backBirthdayButton.addEventListener("click", () => {

    showPage(birthdayPage);

});


// From Gallery to Love Letter
nextLoveLetterButton.addEventListener("click", () => {

    showPage(loveLetterPage);

});


// From Love Letter back to Gallery
backGalleryButton.addEventListener("click", () => {

    showPage(galleryPage);

});


// From Love Letter to Mini Game
nextGameButton.addEventListener("click", () => {

    showPage(gamePage);

});


// From Mini Game back to Love Letter
backLoveLetterButton.addEventListener("click", () => {

    showPage(loveLetterPage);

});


// =========================
// OPEN LOVE LETTER
// =========================

letterEnvelope.addEventListener("click", () => {

    // Cegah animasi dibuka berulang kali
    if (letterEnvelope.classList.contains("open")) {
        return;
    }

    // Jalankan animasi amplop
    letterEnvelope.classList.add("open");

    envelopeInstruction.textContent =
        "Surat kecil dari hatiku untukmu ♡";

    // Tampilkan isi surat setelah animasi
    setTimeout(() => {

        letterPaper.classList.add("show");

        envelopeInstruction.style.display = "none";

    }, 900);

});


// =========================
// MUSIC CONTROL
// =========================

musicButton.addEventListener("click", () => {

    if (backgroundMusic.paused) {

        backgroundMusic.play()
            .then(() => {
                musicButton.textContent = "♫";
            })
            .catch(() => {
                console.log("Musik gagal diputar.");
            });

    } else {

        backgroundMusic.pause();

        musicButton.textContent = "♪";

    }

});


// =========================
// FLOATING HEARTS
// =========================

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    heart.innerHTML = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (Math.random() * 15 + 12) + "px";

    heart.style.animationDuration =
        (Math.random() * 5 + 6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 11000);

}

setInterval(createHeart, 700);


// =========================
// ROMANTIC MINI GAME
// =========================

const quizQuestions = [

    {
        question: "Apa yang paling membuat harimu terasa indah?",
        options: [
            "Mendapat hadiah",
            "Menghabiskan waktu bersama",
            "Makan makanan favorit",
            "Tidur sepanjang hari"
        ],
        answer: 1
    },

    {
        question: "Kalau kamu sedang sedih, apa yang paling kamu butuhkan?",
        options: [
            "Didengarkan dan ditemani",
            "Ditinggal sendiri selamanya",
            "Diberi pekerjaan",
            "Dimarahi"
        ],
        answer: 0
    },

    {
        question: "Apa hadiah sederhana yang paling berharga?",
        options: [
            "Barang mahal",
            "Uang yang banyak",
            "Waktu dan perhatian",
            "Hadiah yang tidak terduga"
        ],
        answer: 2
    },

    {
        question: "Apa yang ingin kita kumpulkan bersama?",
        options: [
            "Banyak masalah",
            "Kenangan indah",
            "Pekerjaan rumah",
            "Kesibukan masing-masing"
        ],
        answer: 1
    },

    {
        question: "Siapa orang yang paling spesial di halaman ini?",
        options: [
            "Orang lain",
            "Teman sekolah",
            "Tetangga",
            "Tias Dwi Yati"
        ],
        answer: 3
    }

];

let currentQuestion = 0;
let score = 0;
let answerSelected = false;


// =========================
// TAMPILKAN PERTANYAAN
// =========================

function showQuestion() {

    const question = quizQuestions[currentQuestion];

    answerSelected = false;

    questionNumber.textContent =
        `Pertanyaan ${currentQuestion + 1} dari ${quizQuestions.length}`;

    const progress =
        ((currentQuestion + 1) / quizQuestions.length) * 100;

    questionProgress.textContent = `${progress}%`;

    progressFill.style.width = `${progress}%`;

    questionText.textContent = question.question;

    quizFeedback.textContent =
        "Pilih jawaban yang menurutmu paling tepat ♡";

    quizNextButton.disabled = true;

    quizNextButton.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "Lihat Hasil ♡"
            : "Pertanyaan Berikutnya →";

    answerOptions.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "answer-button";

        button.textContent = option;

        button.dataset.answer = index;

        button.addEventListener("click", () => {

            selectAnswer(index, button);

        });

        answerOptions.appendChild(button);

    });

}


// =========================
// PILIH JAWABAN
// =========================

function selectAnswer(selectedAnswer, selectedButton) {

    // Cegah memilih jawaban lebih dari satu kali
    if (answerSelected) {
        return;
    }

    answerSelected = true;

    const correctAnswer =
        quizQuestions[currentQuestion].answer;

    const allButtons =
        answerOptions.querySelectorAll(".answer-button");

    allButtons.forEach(button => {

        button.disabled = true;

    });

    selectedButton.classList.add("selected");

    if (selectedAnswer === correctAnswer) {

        score++;

        quizFeedback.textContent =
            "Yeay! Jawaban kamu benar. Pintar sekali, Sayang! ♡";

    } else {

        quizFeedback.textContent =
            "Tidak apa-apa, yang penting kamu sudah mencoba. Tetap semangat! ♡";

    }

    quizNextButton.disabled = false;

}


// =========================
// TOMBOL PERTANYAAN BERIKUTNYA
// =========================

quizNextButton.addEventListener("click", () => {

    if (!answerSelected) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// =========================
// TAMPILKAN HASIL
// =========================

function showResult() {

    quizCard.style.display = "none";

    quizResult.classList.add("show");

    finalScore.textContent = score;

    if (score === 5) {

        resultTitle.textContent = "Perfect, My Love!";

        resultMessage.textContent =
            "Wah, jawabanmu sempurna! Semoga kita selalu bisa menciptakan banyak kenangan indah bersama. Aku sayang kamu, Tias! ♡";

    } else if (score >= 3) {

        resultTitle.textContent = "You're So Sweet!";

        resultMessage.textContent =
            "Jawabanmu manis sekali! Tidak perlu sempurna, karena setiap momen bersamamu selalu berarti untukku. ♡";

    } else {

        resultTitle.textContent = "A Special Person!";

        resultMessage.textContent =
            "Terima kasih sudah menyelesaikan permainan ini. Berapa pun skormu, kamu tetap menjadi seseorang yang sangat spesial untukku. ♡";

    }

}


// =========================
// MAIN LAGI
// =========================

playAgainButton.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    quizResult.classList.remove("show");

    quizCard.style.display = "block";

    showQuestion();

});


// =========================
// MULAI QUIZ
// =========================

showQuestion();
