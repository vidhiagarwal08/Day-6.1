// ===============================
// DAY 6 - SCRIPT.JS (PART 1)
// ===============================

window.onload = function () {
    startJourney();
};

function startJourney() {

    const card = document.getElementById("card");

    card.innerHTML = `
        <h2 id="message"></h2>
    `;

    const messages = [
        "Hey Parth... 💜",
        "Before you continue...",
        "I made something specially for you...",
        "Because today isn't just another day...",
        "It's YOUR DAY! 🎂"
    ];

    let current = 0;

    function nextMessage() {

        if (current >= messages.length) {
            showGift();
            return;
        }

        typeWriter(
            document.getElementById("message"),
            messages[current],
            45,
            () => {
                setTimeout(() => {
                    current++;
                    nextMessage();
                }, 1500);
            }
        );
    }

    nextMessage();
}

function showGift() {

    document.getElementById("card").innerHTML = `

        <h1>🎁</h1>

        <p class="subtitle">
            Ek chhota sa surprise tumhara wait kar raha hai... 💜
        </p>

        <br>

        <button onclick="openGift()">
            Open Gift ✨
        </button>

    `;
}

function openGift() {

    document.getElementById("card").innerHTML = `

        <h1>💌 Happy Birthday Parth</h1>

        <div id="letter" class="subtitle"></div>

    `;

    const text = `

Hey Parth... 💜

Aaj ka din sirf tumhara hai.

Main bas itna kehna chahti hoon...

Thank you meri life ka itna important part banne ke liye.

Tumhari smile hamesha aise hi rahe. 😊

Tum life me jo bhi chaho,
woh sab tumhe mile.

Aur kabhi change mat hona...

Because that's what makes you special.

Happy Birthday! 🎂💜

`;

    typeWriter(
        document.getElementById("letter"),
        text,
        35,
        () => {
            setTimeout(() => {
                showWishButton();
            }, 1000);
        }
    );

}
// ===============================
// DAY 6 - SCRIPT.JS (PART 2)
// ===============================

function showWishButton() {

    document.getElementById("card").innerHTML += `

        <br><br>

        <button onclick="makeWish()">
            🌠 Make a Wish
        </button>

    `;
}

function makeWish() {

    document.getElementById("card").innerHTML = `

        <h1>🌌</h1>

        <h2 style="color:#d8b4fe;margin-bottom:20px;">
            Close Your Eyes...
        </h2>

        <p class="subtitle">

            Ek gehri saans lo... 💜

            Dil se ek wish maango...

            Mujhe umeed hai ki tumhari har wish poori ho.

            ✨ You deserve all the happiness in the world. ✨

        </p>

        <br>

        <button onclick="finalScreen()">
            Continue 💜
        </button>

    `;

}

function finalScreen() {

    createHearts();

    createConfetti();

    document.getElementById("card").innerHTML = `

        <h1>🎂 HAPPY BIRTHDAY PARTH 🎂</h1>

        <p class="subtitle">

Aaj ka din sirf tumhara hai. 💜

Hamesha haste rehna...

Khush rehna...

Aur life me jo bhi chaho,
woh sab tumhe mile.

Thank you har memory,
har smile,
aur har moment ke liye.

✨ Stay Amazing. Stay You. ✨

💜 Happy Birthday Once Again! 💜

        </p>

    `;

}
// ===============================
// DAY 6 - SCRIPT.JS (PART 3)
// ===============================

// Floating Hearts
function createHearts() {

    for (let i = 0; i < 20; i++) {

        let heart = document.createElement("div");

        heart.innerHTML = "💜";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";
        heart.style.animation = "floatHeart 4s linear forwards";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 4000);
    }
}

// Confetti
function createConfetti() {

    for (let i = 0; i < 80; i++) {

        let conf = document.createElement("div");

        conf.style.position = "fixed";
        conf.style.width = "8px";
        conf.style.height = "8px";
        conf.style.background = i % 2 === 0 ? "#bb86fc" : "#ffffff";
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.top = "-20px";
        conf.style.borderRadius = "50%";
        conf.style.animation = "confettiFall 4s linear forwards";

        document.body.appendChild(conf);

        setTimeout(() => conf.remove(), 4000);
    }
}

// Typewriter
function typeWriter(element, text, speed, callback) {

    element.innerHTML = "";

    let i = 0;

    function typing() {

        if (i < text.length) {

            element.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, speed);

        } else {

            if (callback) callback();

        }
    }

    typing();
}

// Shooting Star
setInterval(() => {

    const star = document.createElement("div");

    star.innerHTML = "⭐";

    star.style.position = "fixed";
    star.style.top = Math.random() * 30 + "vh";
    star.style.left = "-40px";
    star.style.fontSize = "20px";
    star.style.animation = "shootStar 2s linear forwards";

    document.body.appendChild(star);

    setTimeout(() => star.remove(), 2000);

}, 6000);

// Background Music
const music = new Audio("music.mp3");

music.loop = true;
music.volume = 0.35;

document.body.addEventListener("click", () => {
    music.play().catch(() => {});
}, { once: true });