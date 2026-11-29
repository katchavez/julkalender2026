
// ========================================
// JULKALENDER 2026 – LUKASEVANGELIET
// 1–24 DECEMBER 2026
// ========================================

const calendarDays = [
    {
        day: 1,
        title: "Guds löften",
        titleEn: "God's Promises",
        verse: "Lukas 1:45",
        verseEn: "Luke 1:45",
    },
    {
        day: 2,
        title: "Frälsaren är född",
        titleEn: "The Savior Is Born",
        verse: "Lukas 2:11",
        verseEn: "Luke 2:11",
    },
    {
        day: 3,
        title: "Du är min älskade Son",
        titleEn: "You Are My Beloved Son",
        verse: "Lukas 3:22",
        verseEn: "Luke 3:22",
    },
    {
        day: 4,
        title: "Jesu uppdrag",
        titleEn: "Jesus' Mission",
        verse: "Lukas 4:18",
        verseEn: "Luke 4:18",
    },
    {
        day: 5,
        title: "Att följa Jesus",
        titleEn: "Following Jesus",
        verse: "Lukas 5:10b",
        verseEn: "Luke 5:10b",
    },
    {
        day: 6,
        title: "Kärlek och barmhärtighet",
        titleEn: "Love and Mercy",
        verse: "Lukas 6:36",
        verseEn: "Luke 6:36",
    },
    {
        day: 7,
        title: "Tro som förtröstar",
        titleEn: "Faith and Trust",
        verse: "Lukas 7:50",
        verseEn: "Luke 7:50",
    },
    {
        day: 8,
        title: "Lyssna till Guds ord",
        titleEn: "Listen to God's Word",
        verse: "Lukas 8:25a",
        verseEn: "Luke 8:25a",
    },
    {
        day: 9,
        title: "Vem är Jesus?",
        titleEn: "Who Is Jesus?",
        verse: "Lukas 9:35",
        verseEn: "Luke 9:35",
    },
    {
        day: 10,
        title: "Kärlek till din nästa",
        titleEn: "Love Your Neighbor",
        verse: "Lukas 10:27",
        verseEn: "Luke 10:27",
    },
    {
        day: 11,
        title: "Lär oss att be",
        titleEn: "Teach Us to Pray",
        verse: "Lukas 11:9",
        verseEn: "Luke 11:9",
    },
    {
        day: 12,
        title: "Lita på Guds omsorg",
        titleEn: "Trust in God's Care",
        verse: "Lukas 12:32",
        verseEn: "Luke 12:32",
    },
    {
        day: 13,
        title: "Vägen till livet",
        titleEn: "The Way to Life",
        verse: "Lukas 13:24",
        verseEn: "Luke 13:24",
    },
    {
        day: 14,
        title: "Ödmjukhet och kärlek",
        titleEn: "Humility and Love",
        verse: "Lukas 14:11",
        verseEn: "Luke 14:11",
    },
    {
        day: 15,
        title: "Fadern välkomnar dig",
        titleEn: "The Father Welcomes You",
        verse: "Lukas 15:20",
        verseEn: "Luke 15:20",
    },
    {
        day: 16,
        title: "Trofasthet",
        titleEn: "Faithfulness",
        verse: "Lukas 16:10",
        verseEn: "Luke 16:10",
    },
    {
        day: 17,
        title: "Tro och tacksamhet",
        titleEn: "Faith and Gratitude",
        verse: "Lukas 17:19",
        verseEn: "Luke 17:19",
    },
    {
        day: 18,
        title: "Det omöjliga är möjligt",
        titleEn: "What Is Impossible Is Possible",
        verse: "Lukas 18:27",
        verseEn: "Luke 18:27",
    },
    {
        day: 19,
        title: "Jesus söker de förlorade",
        titleEn: "Jesus Seeks the Lost",
        verse: "Lukas 19:10",
        verseEn: "Luke 19:10",
    },
    {
        day: 20,
        title: "Guds ord består",
        titleEn: "God's Word Endures",
        verse: "Lukas 20:38",
        verseEn: "Luke 20:38",
    },
    {
        day: 21,
        title: "Håll fast vid hoppet",
        titleEn: "Hold on to Hope",
        verse: "Lukas 21:33",
        verseEn: "Luke 21:33",
    },
    {
        day: 22,
        title: "Jesu kärlek och offer",
        titleEn: "Jesus' Love and Sacrifice",
        verse: "Lukas 22:19",
        verseEn: "Luke 22:19",
    },
    {
        day: 23,
        title: "Korset och förlåtelsen",
        titleEn: "The Cross and Forgiveness",
        verse: "Lukas 23:34",
        verseEn: "Luke 23:34",
    },
    {
        day: 24,
        title: "Han är uppstånden!",
        titleEn: "He Is Risen!",
        verse: "Lukas 24:6",
        verseEn: "Luke 24:6",
    }
];


// ========================================
// SPRÅKINSTÄLLNINGAR
// ========================================

const savedLanguage = localStorage.getItem("julkalenderLanguage");

let currentLanguage =
    savedLanguage === "en" || savedLanguage === "sv"
        ? savedLanguage
        : "sv";


const translations = {
    sv: {
        heroTitle: "- 24 dagar av Lukasevangeliet -",
        heroDescription: "Oavsett om du är ny i tron eller har följt Jesus i många år är du varmt välkommen att följa med på en 24-dagars resa genom Lukasevangeliet. Läs, reflektera och upptäck mer om vem Jesus är – ett kapitel i taget.",
        calendarTitle: "Öppna dagens lucka",
        calendarDescription: "24 dagar med bibelläsning och en stund närmare Jesus.",
        reading: "Dagens läsning",
        open: "Öppna luckan",
        lockedDoor: "Öppnas på sin dag",
        footerTitle: "24 dagar närmare Jesus",
        footerCopyright: "© 2026 Julkalender",

        december: "DECEMBER",
        dailySubtitle: "En dag närmare Jesus",
        readingHeading: "Dagens bibelläsning",
        verseHeading: "Dagens bibelvers",
        backToCalendar: "Tillbaka till alla luckor",
        emptyReading: "Här kommer dagens bibelkapitel att visas.",
        emptyVerse: "Här kommer dagens bibelvers att visas."
    },

    en: {
        heroTitle: "- 24 Days Through the Gospel of Luke -",
        heroDescription: "Whether you're new to faith or have followed Jesus for years, you're warmly invited to join us on a 24-day journey through the Gospel of Luke. Read, reflect and discover more about who Jesus is – one chapter at a time.",
        calendarTitle: "Open Today's Door",
        calendarDescription: "24 days of Bible reading and a moment closer to Jesus.",
        reading: "Today's reading",
        open: "Open door",
        lockedDoor: "Opens on its day",
        footerTitle: "24 Days Closer to Jesus",
        footerCopyright: "© 2026 Advent Calendar",

        december: "DECEMBER",
        dailySubtitle: "One day closer to Jesus",
        readingHeading: "Today's Bible Reading",
        verseHeading: "Today's Bible Verse",
        backToCalendar: "Back to all doors",
        emptyReading: "Today's Bible chapter will appear here.",
        emptyVerse: "Today's Bible verse will appear here."
    }
};


// ========================================
// KALENDERINSTÄLLNINGAR
// ========================================

// TRUE används medan kalendern testas.
// Ändra till FALSE inför publicering.
const testMode = false;
const testOpenThroughDay = 24;
const calendarYear = 2026;


// Kontrollera om en lucka är tillgänglig.
function isDoorAvailable(dayNumber) {

    if (testMode) {
        return dayNumber <= testOpenThroughDay;
    }

    const today = new Date();

    return (
        today.getFullYear() > calendarYear ||
        (
            today.getFullYear() === calendarYear &&
            today.getMonth() === 11 &&
            today.getDate() >= dayNumber
        )
    );
}


// ========================================
// NAVIGERING MELLAN LUCKOR
// ========================================

function renderDailyNavigation(dayNumber) {

    const previousButton = document.getElementById("previous-door");
    const nextButton = document.getElementById("next-door");

    // FÖREGÅENDE LUCKA
    const previousDay = dayNumber - 1;

    if (previousButton) {

        const showPrevious =
            previousDay >= 1 && isDoorAvailable(previousDay);

        previousButton.hidden = !showPrevious;

        if (showPrevious) {
            previousButton.href = `lucka.html?day=${previousDay}`;

            previousButton.setAttribute(
                "aria-label",
                currentLanguage === "sv"
                    ? "Föregående lucka"
                    : "Previous door"
            );

            previousButton.title = currentLanguage === "sv"
                ? "Föregående lucka"
                : "Previous door";
        }
    }

    // NÄSTA LUCKA
    const nextDay = dayNumber + 1;

    if (nextButton) {

        const showNext =
            nextDay <= 24 && isDoorAvailable(nextDay);

        nextButton.hidden = !showNext;

        if (showNext) {
            nextButton.href = `lucka.html?day=${nextDay}`;

            nextButton.setAttribute(
                "aria-label",
                currentLanguage === "sv"
                    ? "Nästa lucka"
                    : "Next door"
            );

            nextButton.title = currentLanguage === "sv"
                ? "Nästa lucka"
                : "Next door";
        }
    }
}


// ========================================
// ELEMENT PÅ SIDAN
// ========================================

// Startsidan
const calendarGrid = document.getElementById("calendar-grid");
const headerImage = document.getElementById("header-banner");

const heroTitle = document.getElementById("hero-title");
const heroDescription = document.querySelector(".hero-description");

const footerTitle = document.getElementById("footer-title");
const footerCopyright = document.getElementById("footer-copyright");

// Språkknappar
const languageSv = document.getElementById("language-sv");
const languageEn = document.getElementById("language-en");

// Luckans sida
const dailyDate = document.getElementById("daily-date");
const dailyTitle = document.getElementById("daily-title");
const dailySubtitle = document.getElementById("daily-subtitle");
const dailyImage = document.getElementById("daily-image");

const dailyReading = document.getElementById("daily-reading");
const dailyReadingText = document.getElementById("daily-reading-text");
const readingHeading = document.getElementById("reading-heading");

const dailyVerseReference = document.getElementById("daily-verse-reference");
const dailyVerseText = document.getElementById("daily-verse-text");
const verseHeading = document.getElementById("verse-heading");

const calendarLink = document.getElementById("calendar-link");


// ========================================
// VISA KALENDERNS LUCKOR
// ========================================

function renderCalendar() {

    if (!calendarGrid) return;

    calendarGrid.innerHTML = "";

    calendarDays.forEach((item) => {

        const door = document.createElement("button");
        door.classList.add("calendar-door");
        door.style.position = "relative";

        // En lucka kan öppnas på sin dag och alla dagar därefter.
        const isAvailable = isDoorAvailable(item.day);

        // Öppnade luckor får bilden med det uppvikta hörnet.
        // Låsta luckor behåller den vanliga bilden från CSS.
        if (isAvailable) {
            door.style.backgroundImage = "url('images/design/luckaopen.png')";
            door.style.backgroundSize = "100% 100%";
            door.style.backgroundPosition = "center";
            door.style.backgroundRepeat = "no-repeat";
            door.style.backgroundColor = "transparent";
        }

        door.innerHTML = `
            <span class="door-number">${item.day}</span>
            <span class="door-star">✦</span>
        `;

        // Meddelande för låsta luckor.
        const doorMessage = document.createElement("span");
        doorMessage.classList.add("door-message");
        doorMessage.textContent = translations[currentLanguage].lockedDoor;
        doorMessage.style.position = "absolute";
        doorMessage.style.left = "50%";
        doorMessage.style.top = "50%";
        doorMessage.style.transform = "translate(-50%, -50%)";
        doorMessage.style.width = "82%";
        doorMessage.style.padding = "0";
        doorMessage.style.backgroundColor = "transparent";
        doorMessage.style.color = "#7A263A";
        doorMessage.style.fontSize = "clamp(11px, 1.2vw, 15px)";
        doorMessage.style.textAlign = "center";
        doorMessage.style.lineHeight = "1.3";
        doorMessage.style.zIndex = "3";
        doorMessage.style.display = "none";
        doorMessage.style.pointerEvents = "none";

        door.appendChild(doorMessage);

        let messageTimer;

        function showMessage() {
            doorMessage.textContent =
                translations[currentLanguage].lockedDoor;

            door.querySelector(".door-number").style.visibility = "hidden";
            door.querySelector(".door-star").style.visibility = "hidden";

            doorMessage.style.display = "block";
        }

        function hideMessage() {
            doorMessage.style.display = "none";

            door.querySelector(".door-number").style.visibility = "visible";
            door.querySelector(".door-star").style.visibility = "visible";
        }

        if (!isAvailable) {

            door.setAttribute("aria-disabled", "true");
            door.setAttribute(
                "aria-label",
                translations[currentLanguage].lockedDoor
            );

            // Visa meddelandet vid hover och tangentbordsfokus.
            door.addEventListener("mouseenter", showMessage);
            door.addEventListener("mouseleave", hideMessage);
            door.addEventListener("focus", showMessage);
            door.addEventListener("blur", hideMessage);

        } else {

            door.setAttribute(
                "aria-label",
                `${translations[currentLanguage].open} ${item.day}`
            );
        }

        door.addEventListener("click", () => {

            if (!isAvailable) {

                // Visa meddelandet i 1,8 sekunder vid klick eller tryck.
                showMessage();
                clearTimeout(messageTimer);
                messageTimer = setTimeout(hideMessage, 1800);
                return;
            }

            window.location.href = `lucka.html?day=${item.day}`;
        });

        calendarGrid.appendChild(door);
    });

    const calendarTitleElement = document.querySelector(".calendar h2");
    const calendarDescriptionElement =
        document.querySelector(".calendar-description");

    if (calendarTitleElement) {
        calendarTitleElement.textContent =
            translations[currentLanguage].calendarTitle;
    }

    if (calendarDescriptionElement) {
        calendarDescriptionElement.textContent =
            translations[currentLanguage].calendarDescription;
    }
}


// ========================================
// FORMATERA BIBELTEXTENS VERSNUMMER
// ========================================

function formatBibleReading(text) {
    const lines = text.split("\n");

    // Behåll första raden, som innehåller kapitlets rubrik.
    const chapterHeading = lines.shift();

    // Omvandla fristående versnummer till upphöjda siffror.
    const formattedText = lines
        .map(line => {
            // Skydda texten från att tolkas som HTML.
            const safeLine = line
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;");

            return safeLine.replace(
                /(^|\s)(\d{1,3})(?=\s)/g,
                '$1<sup>$2</sup>'
            );
        })
        .join("\n");

    return `${chapterHeading}\n${formattedText}`;
}


// ========================================
// VISA EN ENSKILD LUCKA
// ========================================

function renderDailyPage() {

    // Kör bara på luckans sida.
    if (!dailyTitle) return;

    const urlParameters = new URLSearchParams(window.location.search);
    const dayNumber = Number(urlParameters.get("day"));

    const dayData = calendarDays.find(item => item.day === dayNumber);

    // Kontrollera att luckan finns.
    if (!dayData) {

        dailyTitle.textContent = currentLanguage === "sv"
            ? "Luckan kunde inte hittas"
            : "Door not found";

        const previousButton = document.getElementById("previous-door");
        const nextButton = document.getElementById("next-door");

        if (previousButton) previousButton.hidden = true;
        if (nextButton) nextButton.hidden = true;

        return;
    }

    // Visa rätt navigeringsknappar för den aktuella luckan.
    renderDailyNavigation(dayData.day);

    const text = translations[currentLanguage];

    // Datum
    if (dailyDate) {
        dailyDate.textContent = `${dayData.day} ${text.december}`;
    }

    // Huvudrubrik
    dailyTitle.textContent = currentLanguage === "sv"
        ? dayData.title
        : dayData.titleEn;

    // Dagens illustration
    if (dailyImage) {
        dailyImage.src = `images/picluckor/lucka${dayData.day}.png`;

        dailyImage.alt = currentLanguage === "sv"
            ? `Illustration för dag ${dayData.day}: ${dayData.title}`
            : `Illustration for day ${dayData.day}: ${dayData.titleEn}`;
    }

    // Dagens bibelläsning
    if (readingHeading) {
        readingHeading.textContent = text.readingHeading;
    }

    // Dagens bibelvers
    if (verseHeading) {
        verseHeading.textContent = text.verseHeading;
    }

    // Hämta bibeltexten för aktuell dag och språk.
    const dayBibleContent = bibleContent[dayData.day] || {};
    const languageBibleContent = dayBibleContent[currentLanguage] || {};

    // Visa kapitelhänvisning och bibelversion bredvid varandra.
    if (dailyReading) {
        const chapterReference = currentLanguage === "sv"
            ? `Lukas ${dayData.day}`
            : `Luke ${dayData.day}`;

        const readingVersion =
            languageBibleContent.readingVersion || "";

        dailyReading.innerHTML = `
            <strong>${chapterReference}</strong>
            ${readingVersion
                ? `<span class="verse-version">${readingVersion}</span>`
                : ""}
        `;
    }

    // Visa vershänvisning och bibelversion bredvid varandra.
    if (dailyVerseReference) {
        const verseReference = currentLanguage === "sv"
            ? dayData.verse
            : dayData.verseEn;

        const verseVersion =
            languageBibleContent.verseVersion || "";

        dailyVerseReference.innerHTML = `
            <strong>${verseReference}</strong>
            ${verseVersion
                ? `<span class="verse-version">${verseVersion}</span>`
                : ""}
        `;
    }

    // Visa hela bibelkapitlet.
    if (dailyReadingText) {

        dailyReadingText.innerHTML = "";

        const readingContent =
            languageBibleContent.readingText || "";

        if (readingContent.trim()) {

            const chapterText = document.createElement("p");
            chapterText.innerHTML = formatBibleReading(readingContent);

            dailyReadingText.appendChild(chapterText);

        } else {

            const placeholder = document.createElement("p");
            placeholder.textContent = text.emptyReading;

            dailyReadingText.appendChild(placeholder);
        }
    }

    // Visa dagens bibelvers.
    if (dailyVerseText) {

        const verseContent =
            languageBibleContent.verseText || "";

        dailyVerseText.textContent = "";

        if (verseContent.trim()) {
            dailyVerseText.textContent = verseContent;
        } else {
            dailyVerseText.textContent = text.emptyVerse;
        }
    }

    // Tillbaka till kalendern.
    if (calendarLink) {
        calendarLink.textContent = text.backToCalendar;
    }
}


// ========================================
// BYT SPRÅK
// ========================================

function changeLanguage(language) {

    // Kontrollera att språket är giltigt.
    if (language !== "sv" && language !== "en") {
        language = "sv";
    }

    currentLanguage = language;

    // SPARA SPRÅKVALET I WEBBLÄSAREN.
    localStorage.setItem("julkalenderLanguage", language);

    const text = translations[language];

    // Ändra sidans språk.
    document.documentElement.lang = language;

    // Startsidan – huvudrubrik.
    if (heroTitle) {
        heroTitle.textContent = text.heroTitle;
    }

    // Startsidan – introduktionstext.
    if (heroDescription) {
        heroDescription.textContent = text.heroDescription;
    }

    // Headerbild på startsidan.
    if (headerImage) {
        headerImage.src = language === "sv"
            ? "images/design/headersv.png"
            : "images/design/headereng.png";
    }

    // Footer.
    if (footerTitle) {
        footerTitle.textContent = text.footerTitle;
    }

    if (footerCopyright) {
        footerCopyright.textContent = text.footerCopyright;
    }

    // Markera vald språkknapp.
    if (languageSv) {
        languageSv.classList.toggle("active", language === "sv");
    }

    if (languageEn) {
        languageEn.classList.toggle("active", language === "en");
    }

    // Uppdatera startsidan.
    renderCalendar();

    // Uppdatera luckans sida.
    renderDailyPage();
}


// ========================================
// SPRÅKKNAPPAR
// ========================================

if (languageSv) {
    languageSv.addEventListener("click", () => {
        changeLanguage("sv");
    });
}

if (languageEn) {
    languageEn.addEventListener("click", () => {
        changeLanguage("en");
    });
}

changeLanguage(currentLanguage);
