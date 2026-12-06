
/* ==========================================
   LINGUA — COSMIC LANGUAGE TRANSLATOR
   Complete JavaScript
========================================== */

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const source = document.getElementById("source");
const target = document.getElementById("target");

const translateBtn = document.getElementById("translateBtn");
const swapBtn = document.getElementById("swapBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");

const charCount = document.getElementById("charCount");
const statusText = document.getElementById("status");
const errorMessage = document.getElementById("errorMessage");

const placeholderText = "Your translation will appear here...";

/* ==========================================
   CHARACTER COUNTER
========================================== */

inputText.addEventListener("input", () => {
    charCount.textContent =
        `${inputText.value.length} / 500`;

    errorMessage.textContent = "";
});

/* ==========================================
   TRANSLATION
========================================== */

translateBtn.addEventListener("click", async () => {
    const text = inputText.value.trim();

    errorMessage.textContent = "";

    if (!text) {
        errorMessage.textContent =
            "Please enter some text first.";
        return;
    }

    if (source.value === target.value) {
        errorMessage.textContent =
            "Please select different languages.";
        return;
    }

    translateBtn.disabled = true;
    translateBtn.innerHTML =
        'Translating <span class="loading-arrow">✦</span>';

    statusText.textContent = "Translating your words...";

    // Animated loading effect
    if (window.gsap) {
        gsap.to(".loading-arrow", {
            rotation: 360,
            duration: 1,
            repeat: -1,
            ease: "linear"
        });
    }

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: text,
                source: source.value,
                target: target.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Translation failed."
            );
        }

        outputText.textContent = data.translation;

        statusText.textContent = "Translation complete ✦";

        // Translation reveal animation
        if (window.gsap) {
            gsap.fromTo(
                outputText,
                {
                    opacity: 0,
                    y: 25,
                    filter: "blur(10px)"
                },
                {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    duration: 0.9,
                    ease: "power3.out"
                }
            );

            // Glow effect on output panel
            gsap.fromTo(
                ".output-panel",
                {
                    boxShadow: "0 0 0px #9b82ff00"
                },
                {
                    boxShadow: "0 0 35px #9b82ff35",
                    duration: 0.8,
                    yoyo: true,
                    repeat: 1
                }
            );
        }

    } catch (error) {
        errorMessage.textContent = error.message;
        statusText.textContent = "Something went wrong";

    } finally {
        translateBtn.disabled = false;
        translateBtn.innerHTML =
            'Translate <span>→</span>';
    }
});

/* ==========================================
   SWAP LANGUAGES
========================================== */

swapBtn.addEventListener("click", () => {
    const oldSource = source.value;

    source.value = target.value;
    target.value = oldSource;

    const oldInput = inputText.value;

    const currentOutput = outputText.textContent;

    if (currentOutput !== placeholderText) {
        inputText.value = currentOutput;
        outputText.textContent = oldInput;
    }

    charCount.textContent =
        `${inputText.value.length} / 500`;

    if (window.gsap) {
        gsap.fromTo(
            swapBtn,
            { rotation: 0, scale: 0.8 },
            {
                rotation: 180,
                scale: 1,
                duration: 0.6,
                ease: "back.out(1.7)"
            }
        );
    }
});

/* ==========================================
   CLEAR TEXT
========================================== */

clearBtn.addEventListener("click", () => {
    inputText.value = "";
    outputText.textContent = placeholderText;

    charCount.textContent = "0 / 500";
    statusText.textContent = "Ready to translate";
    errorMessage.textContent = "";

    if (window.gsap) {
        gsap.fromTo(
            ".panel",
            { scale: 0.98 },
            {
                scale: 1,
                duration: 0.4,
                ease: "back.out(1.5)"
            }
        );
    }
});

/* ==========================================
   COPY TRANSLATION
========================================== */

copyBtn.addEventListener("click", async () => {
    const text = outputText.textContent;

    if (!text || text === placeholderText) {
        errorMessage.textContent =
            "Nothing to copy yet.";
        return;
    }

    try {
        await navigator.clipboard.writeText(text);

        copyBtn.textContent = "Copied ✓";

        if (window.gsap) {
            gsap.fromTo(
                copyBtn,
                { scale: 0.8 },
                {
                    scale: 1,
                    duration: 0.5,
                    ease: "elastic.out(1, 0.4)"
                }
            );
        }

        setTimeout(() => {
            copyBtn.textContent = "Copy";
        }, 1500);

    } catch {
        errorMessage.textContent =
            "Unable to copy the translation.";
    }
});

/* ==========================================
   CLICKABLE LANGUAGE BUBBLES
========================================== */

const languageBubbles =
    document.querySelectorAll(".orbit-bubble");

languageBubbles.forEach((bubble) => {
    bubble.addEventListener("click", () => {
        source.value = bubble.dataset.lang;

        languageBubbles.forEach((item) => {
            item.classList.remove("active");
        });

        bubble.classList.add("active");

        if (window.gsap) {
            gsap.fromTo(
                bubble,
                { scale: 0.7, rotation: -15 },
                {
                    scale: 1,
                    rotation: 0,
                    duration: 0.7,
                    ease: "elastic.out(1, 0.4)"
                }
            );
        }
    });
});

/* ==========================================
   FLOATING LANGUAGE LETTERS
========================================== */

if (window.gsap) {
    gsap.from(".floating-letters span", {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
    });

    gsap.to(".floating-letters span", {
        y: -15,
        rotation: 8,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
        ease: "sine.inOut"
    });
}

/* ==========================================
   COSMIC PARTICLES
========================================== */

const starField = document.querySelector(".star-field");

if (starField && window.gsap) {
    for (let i = 0; i < 70; i++) {
        const star = document.createElement("span");

        star.className = "star";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        starField.appendChild(star);
    }

    gsap.to(".star", {
        opacity: () => Math.random(),
        scale: () => 0.5 + Math.random() * 1.5,
        duration: () => 1 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        stagger: {
            each: 0.03,
            from: "random"
        },
        ease: "sine.inOut"
    });
}

/* ==========================================
   FLOATING WORDS
========================================== */

if (window.gsap) {
    gsap.utils.toArray(".floating-word").forEach(
        (word, index) => {
            gsap.to(word, {
                x: () => gsap.utils.random(-60, 60),
                y: () => gsap.utils.random(-40, 40),
                rotation: () => gsap.utils.random(-12, 12),
                duration: 5 + index * 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }
    );
}

/* ==========================================
   FLOATING GLASS ORBS
========================================== */

if (window.gsap) {
    gsap.utils.toArray(".cosmos-orb").forEach(
        (orb, index) => {
            gsap.to(orb, {
                y: index % 2 === 0 ? -100 : 100,
                x: index % 2 === 0 ? 50 : -50,
                rotation: 360,
                duration: 12 + index * 5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }
    );
}

/* ==========================================
   TRANSLATOR ENTRANCE
========================================== */

if (window.gsap) {
    gsap.from(".translator", {
        opacity: 0,
        y: 80,
        scale: 0.92,
        duration: 1.3,
        delay: 0.3,
        ease: "power4.out"
    });

    gsap.from(".orbit-bubble", {
        opacity: 0,
        y: 40,
        scale: 0.5,
        stagger: 0.12,
        duration: 1,
        delay: 0.5,
        ease: "back.out(1.7)"
    });
}

/* ==========================================
   3D TRANSLATOR CARD TILT
========================================== */

const translatorCard =
    document.querySelector(".translator");

if (translatorCard && window.gsap) {
    translatorCard.addEventListener(
        "mousemove",
        (event) => {
            const rect =
                translatorCard.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY =
                (x / rect.width - 0.5) * 4;

            const rotateX =
                (0.5 - y / rect.height) * 4;

            gsap.to(translatorCard, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.4,
                ease: "power2.out",
                transformPerspective: 1000
            });
        }
    );

    translatorCard.addEventListener(
        "mouseleave",
        () => {
            gsap.to(translatorCard, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.7,
                ease: "power3.out"
            });
        }
    );
}

/* ==========================================
   FLOATING BUBBLE MOTION
========================================== */

if (window.gsap) {
    gsap.utils.toArray(".orbit-bubble").forEach(
        (bubble, index) => {
            gsap.to(bubble, {
                y: index % 2 === 0 ? -12 : 12,
                duration: 2 + index * 0.3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: index * 0.2
            });
        }
    );
}

/* ==========================================
   COSMIC BACKGROUND ENTRANCE
========================================== */

if (window.gsap) {
    gsap.from(".aurora", {
        opacity: 0,
        scale: 0.7,
        duration: 2.5,
        stagger: 0.3,
        ease: "power2.out"
    });

    gsap.from(".cosmos-orb", {
        opacity: 0,
        scale: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "elastic.out(1, 0.5)"
    });

    gsap.from(".floating-word", {
        opacity: 0,
        scale: 0.5,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out"
    });
}

/* ==========================================
   INTERACTIVE COSMIC CURSOR
   Mouse + Touch + Particle Trail
========================================== */

const cursorGlow = document.createElement("div");
cursorGlow.className = "cursor-glow";

const cursorDot = document.createElement("div");
cursorDot.className = "cursor-dot";

const cursorRing = document.createElement("div");
cursorRing.className = "cursor-ring";

document.body.append(
    cursorGlow,
    cursorRing,
    cursorDot
);

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let ringX = mouseX;
let ringY = mouseY;

let lastParticleTime = 0;

const cosmos = document.querySelector(".cosmos");

// Smooth cursor movement
function animateCursor() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;

    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";

    cursorRing.style.left = ringX + "px";
    cursorRing.style.top = ringY + "px";

    cursorGlow.style.left = mouseX + "px";
    cursorGlow.style.top = mouseY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();

// Create particle trail
function createTrailParticle(x, y) {
    const particle = document.createElement("div");

    particle.className = "cursor-particle";

    particle.style.left = x + "px";
    particle.style.top = y + "px";

    document.body.appendChild(particle);

    const randomX = (Math.random() - 0.5) * 100;
    const randomY = (Math.random() - 0.5) * 100;

    if (window.gsap) {
        gsap.to(particle, {
            x: randomX,
            y: randomY,
            opacity: 0,
            scale: 0,
            duration: 0.7 + Math.random() * 0.5,
            ease: "power2.out",
            onComplete: () => particle.remove()
        });
    } else {
        setTimeout(() => particle.remove(), 700);
    }
}

// Mouse and finger movement
window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    // Move the interactive background glow
    if (cosmos) {
        cosmos.style.setProperty(
            "--mouse-x",
            (mouseX / window.innerWidth) * 100 + "%"
        );

        cosmos.style.setProperty(
            "--mouse-y",
            (mouseY / window.innerHeight) * 100 + "%"
        );
    }

    // Create trail particles while moving
    const now = performance.now();

    if (now - lastParticleTime > 35) {
        createTrailParticle(mouseX, mouseY);
        lastParticleTime = now;
    }
});

// Cursor reacts to clickable elements
document.querySelectorAll(
    "button, a, select, textarea"
).forEach((element) => {
    element.addEventListener("pointerenter", () => {
        cursorRing.classList.add("hovering");
    });

    element.addEventListener("pointerleave", () => {
        cursorRing.classList.remove("hovering");
    });
});

// Click / tap cosmic explosion
window.addEventListener("pointerdown", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!window.gsap) return;

    // Create a burst of particles
    for (let i = 0; i < 18; i++) {
        const particle = document.createElement("div");

        particle.className = "click-particle";

        particle.style.left = mouseX + "px";
        particle.style.top = mouseY + "px";

        document.body.appendChild(particle);

        const angle = (Math.PI * 2 * i) / 18;
        const distance = 60 + Math.random() * 100;

        gsap.to(particle, {
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            scale: Math.random() * 1.5 + 0.3,
            opacity: 0,
            duration: 0.8 + Math.random() * 0.4,
            ease: "power3.out",
            onComplete: () => particle.remove()
        });
    }

    // Cursor ring click pulse
    gsap.fromTo(
        cursorRing,
        { scale: 0.5 },
        {
            scale: 1.5,
            duration: 0.5,
            ease: "elastic.out(1, 0.4)"
        }
    );
});
const spotlightCard = document.querySelector(".translator");

spotlightCard.addEventListener("pointermove", (event) => {
    const rect = spotlightCard.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    spotlightCard.style.setProperty("--spot-x", `${x}px`);
    spotlightCard.style.setProperty("--spot-y", `${y}px`);
});