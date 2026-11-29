
// ========================================
// NEDRÄKNING TILL JULKALENDERN 2026
// ========================================

const countdownBanner = document.getElementById("countdown-banner");

// 1 december 2026 kl. 00:00 svensk tid (CET).
const countdownTarget = new Date(
    "2026-12-01T00:00:00+01:00"
).getTime();


// ========================================
// SPRÅK
// ========================================

function updateCountdownLanguage() {

    const language = document.documentElement.lang;

    const intro = document.getElementById("countdown-intro");
    const date = document.getElementById("countdown-date");

    const daysLabel = document.getElementById("countdown-days-label");
    const hoursLabel = document.getElementById("countdown-hours-label");
    const minutesLabel = document.getElementById("countdown-minutes-label");
    const secondsLabel = document.getElementById("countdown-seconds-label");

    if (language === "en") {

        intro.textContent = "First door opens in:";

        daysLabel.textContent = "Days";
        hoursLabel.textContent = "Hours";
        minutesLabel.textContent = "Minutes";
        secondsLabel.textContent = "Seconds";

        date.textContent =
            "December 1, 2026 at 12:00 AM Swedish time (CET)";

    } else {

        intro.textContent = "Första luckan öppnas om:";

        daysLabel.textContent = "Dagar";
        hoursLabel.textContent = "Timmar";
        minutesLabel.textContent = "Minuter";
        secondsLabel.textContent = "Sekunder";

        date.textContent =
            "1 december 2026 kl. 00:00 svensk tid (CET)";
    }
}


// ========================================
// UPPDATERA NEDRÄKNINGEN
// ========================================

let countdownInterval = null;

function updateCountdown() {

    if (!countdownBanner) {
        return;
    }

    const now = Date.now();
    const distance = countdownTarget - now;

    // När 1 december börjar försvinner banderollen.
    if (distance <= 0) {

        countdownBanner.hidden = true;

        // Återställ startsidans ursprungliga layout.
        document.body.classList.remove("countdown-active");

        clearInterval(countdownInterval);

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("countdown-days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("countdown-hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("countdown-minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("countdown-seconds").textContent =
        String(seconds).padStart(2, "0");
}


// ========================================
// STARTA NEDRÄKNINGEN
// ========================================

if (countdownBanner) {

    // Kontrollera om nedräkningen fortfarande ska visas.
    if (Date.now() < countdownTarget) {
        document.body.classList.add("countdown-active");
    }

    updateCountdownLanguage();

    updateCountdown();

    // Uppdatera varje sekund.
    countdownInterval = setInterval(
        updateCountdown,
        1000
    );

    // Uppdatera texten när besökaren byter språk.
    const languageSv = document.getElementById("language-sv");
    const languageEn = document.getElementById("language-en");

    if (languageSv) {
        languageSv.addEventListener(
            "click",
            updateCountdownLanguage
        );
    }

    if (languageEn) {
        languageEn.addEventListener(
            "click",
            updateCountdownLanguage
        );
    }
}
