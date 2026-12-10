/* === 1. Self-Contained 3D Rotating Holographic Planet (No External Library Needed) === */
const canvas = document.getElementById("planet-canvas");
if (canvas) {
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    let angle = 0;

    // 3D Sphere Dots generate karna
    const dots = [];
    for (let i = 0; i < 180; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        dots.push({
            x: 42 * Math.sin(phi) * Math.cos(theta),
            y: 42 * Math.sin(phi) * Math.sin(theta),
            z: 42 * Math.cos(phi)
        });
    }

    function draw3DPlanet() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        angle += 0.025;

        // Back Half of Saturn Ring
        ctx.beginPath();
        ctx.ellipse(cx, cy, 85, 22, -0.25, Math.PI, Math.PI * 2);
        ctx.strokeStyle = "rgba(255, 143, 163, 0.55)";
        ctx.lineWidth = 4;
        ctx.stroke();

        // Core Glow
        const grad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 44);
        grad.addColorStop(0, "#ff4d6d");
        grad.addColorStop(1, "#4d000e");
        ctx.beginPath();
        ctx.arc(cx, cy, 42, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Rotating 3D Particles
        dots.forEach(d => {
            const rotX = d.x * Math.cos(angle) - d.z * Math.sin(angle);
            const rotZ = d.z * Math.cos(angle) + d.x * Math.sin(angle);
            const scale = 150 / (150 + rotZ);
            const px = cx + rotX * scale;
            const py = cy + d.y * scale;
            ctx.beginPath();
            ctx.arc(px, py, rotZ < 0 ? 1.8 : 1, 0, Math.PI * 2);
            ctx.fillStyle = rotZ < 0 ? "#ffffff" : "#ff8fa3";
            ctx.fill();
        });

        // Front Half of Saturn Ring
        ctx.beginPath();
        ctx.ellipse(cx, cy, 85, 22, -0.25, 0, Math.PI);
        ctx.strokeStyle = "#ff8fa3";
        ctx.lineWidth = 4.5;
        ctx.stroke();

        requestAnimationFrame(draw3DPlanet);
    }
    draw3DPlanet();
}

/* === 2. 3D Card Tilt Effect === */
document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateY(0deg) rotateX(0deg) translateY(0px)";
    });
});

/* === 3. Multi-Agent Command & Voice === */
let currentAgent = "researcher";
let completedCount = 187;

const agentTitles = {
    researcher: "Orbit Researcher",
    radar: "Orbit Radar",
    scripter: "Orbit Scripter",
    studio: "Orbit Studio",
    approval: "Orbit Approval",
    autosync: "Orbit Auto-Sync"
};

function selectAgent(key, el) {
    currentAgent = key;
    document.querySelectorAll(".agent-card").forEach(c => c.classList.remove("active"));
    el.classList.add("active");
    document.getElementById("active-label").innerText = agentTitles[key];
    addChat(`<strong>[${agentTitles[key]}]:</strong> सक्रिय है। आदेश दें!`, "bot");
}

function switchTab(tabName, el) {
    document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
    el.classList.add("active");
    addChat(`<strong>[🪐 MASS ORBIT]:</strong> <b>${tabName}</b> मॉड्यूल खुल गया है।`, "bot");
}

function speak(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const s = new SpeechSynthesisUtterance(text);
        s.lang = "hi-IN";
        window.speechSynthesis.speak(s);
    }
}

function startVoice() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return alert("कृपया Google Chrome उपयोग करें।");
    const rec = new SpeechRec();
    const btn = document.getElementById("mic-btn");
    rec.lang = "hi-IN";
    rec.onstart = () => btn.classList.add("listening");
    rec.onresult = (e) => {
        document.getElementById("user-input").value = e.results[0][0].transcript;
        executeCommand();
    };
    rec.onend = () => btn.classList.remove("listening");
    rec.start();
}

function executeCommand() {
    const input = document.getElementById("user-input");
    const cmd = input.value.trim();
    if (!cmd) return;

    addChat(cmd, "user");
    input.value = "";
    completedCount++;
    document.getElementById("stat-tasks").innerHTML = `${completedCount} <span class="up">↑ +18%</span>`;

    setTimeout(() => {
        const lower = cmd.toLowerCase();
        let reply = "";
        if (lower.includes("owner") || lower.includes("founder") || lower.includes("malik") || lower.includes("मालिक") || lower.includes("किसने बनाया")) {
            reply = "मुझे Mass Orbit द्वारा बनाया गया है, और मेरी मालिक खुद Mass Orbit कंपनी है।";
        } else if (currentAgent === "researcher") {
            reply = `"${cmd}" पर रिसर्च पूरी—अभी Minecraft 100 Days, Secret Myths और AI Tech वीडियो सबसे तेज़ वायरल हो रहे हैं।`;
        } else if (currentAgent === "radar") {
            reply = `"${cmd}" ट्रेंड रिपोर्ट—शुरुआती 5 सेकंड में सस्पेंस हुक लगाने से 40% ज़्यादा व्यूज़ मिल रहे हैं।`;
        } else if (currentAgent === "scripter") {
            reply = `स्क्रिप्ट तैयार है: "नमस्कार दोस्तों! स्वागत है आप सभी का Mass Orbit में—आज हम करने जा रहे हैं सबसे बड़ा चैलेंज!"`;
        } else if (currentAgent === "studio") {
            reply = `VN एडिटिंग निर्देश—हर 4 सेकंड में तेज़ कट लगाएं, बैकग्राउंड म्यूज़िक 10% रखें और साउंड इफ़ेक्ट्स जोड़ें।`;
        } else if (currentAgent === "approval") {
            reply = `क्वालिटी चेक 100% पास—ऑडियो, थंबनेल और टैग्स पूरी तरह तैयार हैं। पब्लिश की मंज़ूरी दी जाती है!`;
        } else {
            reply = `YouTube, Instagram और Facebook के लिए शाम 6:00 बजे का ऑटो-पब्लिश स्लॉट लॉक कर दिया गया है।`;
        }
        addChat(`<strong>[${agentTitles[currentAgent]}]:</strong> ${reply}`, "bot");
        speak(reply);
    }, 300);
}

function addChat(html, type) {
    const box = document.getElementById("chat-box");
    const div = document.createElement("div");
    div.className = `msg ${type}`;
    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function clearChat() {
    document.getElementById("chat-box").innerHTML = `<div class="msg bot"><strong>🪐 [MASS ORBIT CORE]:</strong> कंसोल साफ कर दिया गया है। नया आदेश दें।</div>`;
}
/* === 4. Iron-Man Style Hand Gesture Control (MediaPipe) === */
let handTiltX = 0;
let handTiltY = 0;
let handZoom = 1;

function startHandControl() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    if (!videoEl || typeof Hands === "undefined") {
        alert("कृपया इंटरनेट ऑन रखें और Chrome ब्राउज़र का उपयोग करें।");
        return;
    }

    btn.innerText = "🖐️ Tracking...";
    btn.classList.add("listening");
    addChat("<strong>[🖐️ HAND AI]:</strong> कैमरा चालू हो रहा है... हवा में हाथ हिलाकर 3D ग्रह को कंट्रोल करें!", "bot");

    const hands = new Hands({
        locateFile: (file) => `https://jsdelivr.net{file}`
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6
    });

    hands.onResults((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const lm = results.multiHandLandmarks[0];
            const indexTip = lm[8];  // तर्जनी उंगली (Index Finger)
            const thumbTip = lm[4];  // अंगूठा (Thumb)

            // हाथ की स्थिति से 3D ग्रह को घुमाना
            handTiltX = (0.5 - indexTip.x) * 40;
            handTiltY = (0.5 - indexTip.y) * 40;

            // अंगूठे और उंगली की दूरी से ज़ूम (Pinch Zoom)
            const dist = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
            handZoom = Math.min(Math.max(dist * 4, 0.7), 1.6);

            const planetCanvas = document.getElementById("planet-canvas");
            if (planetCanvas) {
                planetCanvas.style.transform = `perspective(500px) rotateY(${handTiltX}deg) rotateX(${handTiltY}deg) scale(${handZoom})`;
            }
        }
    });

    const camera = new Camera(videoEl, {
        onFrame: async () => { await hands.send({ image: videoEl }); },
        width: 320,
        height: 240
    });
    camera.start();
}
/* === 4. Built-in Zero-Error Hand & Air Motion Control === */
function startHandControl() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const planetCanvas = document.getElementById("planet-canvas");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("आपका ब्राउज़र कैमरा सपोर्ट नहीं करता, कृपया Google Chrome का उपयोग करें।");
        return;
    }

    btn.innerText = "🖐️ Hand Active";
    btn.classList.add("listening");
    addChat("<strong>[🖐️ HAND AI]:</strong> कैमरा चालू है! कैमरे के सामने अपना हाथ बाएं-दाएं या ऊपर-नीचे हिलाएं—3D ग्रह आपके हाथ के इशारे पर चलेगा!", "bot");

    navigator.mediaDevices.getUserMedia({ video: { width: 160, height: 120 } })
        .then((stream) => {
            videoEl.srcObject = stream;
            videoEl.play();

            const trackCanvas = document.createElement("canvas");
            trackCanvas.width = 64;
            trackCanvas.height = 48;
            const tCtx = trackCanvas.getContext("2d", { willReadFrequently: true });
            let prevData = null;

            setInterval(() => {
                if (videoEl.readyState === videoEl.HAVE_ENOUGH_DATA) {
                    tCtx.drawImage(videoEl, 0, 0, 64, 48);
                    const frame = tCtx.getImageData(0, 0, 64, 48).data;

                    if (prevData) {
                        let sumX = 0, sumY = 0, motionPixels = 0;
                        for (let y = 0; y < 48; y++) {
                            for (let x = 0; x < 64; x++) {
                                const i = (y * 64 + x) * 4;
                                const diff = Math.abs(frame[i] - prevData[i]) + Math.abs(frame[i+1] - prevData[i+1]);
                                if (diff > 55) {
                                    sumX += (64 - x); // Mirror direction
                                    sumY += y;
                                    motionPixels++;
                                }
                            }
                        }

                        if (motionPixels > 15 && planetCanvas) {
                            const avgX = (sumX / motionPixels - 32) * 1.6;
                            const avgY = (sumY / motionPixels - 24) * 1.6;
                            const zoom = Math.min(Math.max(1 + (motionPixels / 900), 0.95), 1.45);
                            planetCanvas.style.transition = "transform 0.12s ease-out";
                            planetCanvas.style.transform = `perspective(500px) rotateY(${avgX}deg) rotateX(${-avgY}deg) scale(${zoom})`;
                        }
                    }
                    prevData = new Uint8ClampedArray(frame);
                }
            }, 60);
        })
        .catch(() => {
            btn.innerText = "🖐️ Hand AI";
            btn.classList.remove("listening");
            addChat("⚠️ कैमरा चलाने के लिए ब्राउज़र में 'Allow' पर क्लिक करें।", "bot");
        });
}
/* === ALL-IN-ONE: Air-Pointer + Pinch-Tap + ChatGPT Voice Hologram === */
window.startHandControl = function() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const planetCanvas = document.getElementById("planet-canvas");

    if (!videoEl || typeof Hands === "undefined") {
        alert("कृपया इंटरनेट ऑन रखें और Google Chrome ब्राउज़र का उपयोग करें।");
        return;
    }

    let cursor = document.getElementById("air-cursor");
    if (!cursor) {
        cursor = document.createElement("div");
        cursor.id = "air-cursor";
        cursor.style.cssText = `
            position: fixed; width: 24px; height: 24px; border-radius: 50%;
            border: 2.5px solid #ffffff; background: radial-gradient(circle, #ff1e42 20%, transparent 75%);
            box-shadow: 0 0 18px #ff1e42, 0 0 30px #ff758f; pointer-events: none;
            z-index: 9999; transform: translate(-50%, -50%); transition: transform 0.08s ease, background 0.15s;
        `;
        document.body.appendChild(cursor);
    }

    btn.innerText = "🖐️ Air Pointer ON";
    btn.classList.add("listening");
    addChat("<strong>[🖐️ AIR POINTER]:</strong> सक्रिय! हवा में उंगली घुमाकर बॉक्स पर ले जाएं और अंगूठा-उंगली सटाकर (Tap/Pinch) खोलें!", "bot");
    window.speak("एयर पॉइंटर सक्रिय है। उंगली घुमाकर बॉक्स चुनें और टैप करके खोलें।");

    let lastHovered = null;
    let tapCooldown = false;

    const hands = new Hands({
        locateFile: (file) => `https://jsdelivr.net{file}`
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.65,
        minTrackingConfidence: 0.65
    });

    hands.onResults((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const lm = results.multiHandLandmarks[0];
            const indexTip = lm[8];
            const thumbTip = lm[4];

            const screenX = (1 - indexTip.x) * window.innerWidth;
            const screenY = indexTip.y * window.innerHeight;

            cursor.style.display = "block";
            cursor.style.left = `${screenX}px`;
            cursor.style.top = `${screenY}px`;

            if (planetCanvas && !planetCanvas.classList.contains("holo-speaking")) {
                const rotY = (0.5 - indexTip.x) * 35;
                const rotX = (0.5 - indexTip.y) * 35;
                planetCanvas.style.transform = `perspective(500px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
            }

            const elUnder = document.elementFromPoint(screenX, screenY);
            const targetBox = elUnder ? elUnder.closest(".agent-card, .stat-card, button, .nav-links a") : null;

            if (lastHovered && lastHovered !== targetBox) {
                lastHovered.style.outline = "";
                lastHovered.style.transform = "";
            }

            if (targetBox) {
                targetBox.style.outline = "2.5px solid #ffffff";
                targetBox.style.transform = "translateY(-6px) scale(1.04)";
                lastHovered = targetBox;
            } else {
                lastHovered = null;
            }

            const pinchDistance = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
            if (pinchDistance < 0.045) {
                cursor.style.background = "#00ff88";
                cursor.style.transform = "translate(-50%, -50%) scale(0.75)";
                if (targetBox && !tapCooldown) {
                    tapCooldown = true;
                    targetBox.click();
                    setTimeout(() => { tapCooldown = false; }, 900);
                }
            } else {
                cursor.style.background = "radial-gradient(circle, #ff1e42 20%, transparent 75%)";
                cursor.style.transform = "translate(-50%, -50%) scale(1)";
            }
        } else {
            cursor.style.display = "none";
        }
    });

    const camera = new Camera(videoEl, {
        onFrame: async () => { await hands.send({ image: videoEl }); },
        width: 320,
        height: 240
    });
    camera.start();
};

/* === ChatGPT-Style Voice Hologram Pulse === */
(function initVoiceHologram() {
    const style = document.createElement("style");
    style.innerHTML = `
        @keyframes holoSpeakPulse {
            0%   { transform: scale(1) rotate(0deg); filter: drop-shadow(0 0 18px #ff1e42); }
            25%  { transform: scale(1.16) rotate(2deg); filter: drop-shadow(0 0 38px #ff758f) brightness(1.35); }
            50%  { transform: scale(0.96) rotate(-2deg); filter: drop-shadow(0 0 24px #ff1e42); }
            75%  { transform: scale(1.22) rotate(1.5deg); filter: drop-shadow(0 0 45px #ffffff) brightness(1.5); }
            100% { transform: scale(1) rotate(0deg); filter: drop-shadow(0 0 18px #ff1e42); }
        }
        .holo-speaking {
            animation: holoSpeakPulse 0.42s ease-in-out infinite !important;
        }
    `;
    document.head.appendChild(style);

    const planet = document.getElementById("planet-canvas");
    if (!planet) return;

    window.speak = function(text) {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const s = new SpeechSynthesisUtterance(text);
            s.lang = "hi-IN";
            s.onstart = () => planet.classList.add("holo-speaking");
            s.onend = () => planet.classList.remove("holo-speaking");
            s.onerror = () => planet.classList.remove("holo-speaking");
            window.speechSynthesis.speak(s);
        }
    };

    const micBtn = document.getElementById("mic-btn");
    if (micBtn) {
        micBtn.addEventListener("click", () => {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
                    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                    const analyser = audioCtx.createAnalyser();
                    const source = audioCtx.createMediaStreamSource(stream);
                    source.connect(analyser);
                    analyser.fftSize = 64;
                    const dataArray = new Uint8Array(analyser.frequencyBinCount);

                    function animateVoiceWave() {
                        if (!micBtn.classList.contains("listening")) {
                            planet.style.transform = "";
                            planet.style.filter = "";
                            stream.getTracks().forEach(t => t.stop());
                            return;
                        }
                        analyser.getByteFrequencyData(dataArray);
                        let volume = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
                        let scale = 1 + (volume / 160);
                        planet.style.transform = `scale(${Math.min(scale, 1.38)})`;
                        planet.style.filter = `drop-shadow(0 0 ${15 + volume}px #00ff88) brightness(${1 + volume / 200})`;
                        requestAnimationFrame(animateVoiceWave);
                    }
                    animateVoiceWave();
                }).catch(() => {});
            }
        });
    }
})();
/* === FIXED: Air-Pointer + Box Glow + Pinch-Tap Click === */
window.startHandControl = async function() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const planetCanvas = document.getElementById("planet-canvas");

    if (!videoEl) {
        alert("webcam-feed टैग नहीं मिला!");
        return;
    }

    btn.innerText = "⏳ Loading AI...";

    // यदि MediaPipe लाइब्रेरी लोड नहीं हुई है, तो उसे अपने आप लोड करना
    function loadScript(src) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src}"]`)) return resolve();
            const s = document.createElement("script");
            s.src = src;
            s.crossOrigin = "anonymous";
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
        });
    }

    try {
        if (typeof window.Hands === "undefined") {
            await loadScript("https://jsdelivr.net");
            await loadScript("https://jsdelivr.net");
        }
    } catch (e) {
        btn.innerText = "🖐️ Hand AI";
        alert("इंटरनेट कनेक्शन जांचें—Hand AI लोड नहीं हो सका।");
        return;
    }

    // स्क्रीन पर चमकता हुआ वर्चुअल एयर कर्सर बनाना
    let cursor = document.getElementById("air-cursor");
    if (!cursor) {
        cursor = document.createElement("div");
        cursor.id = "air-cursor";
        cursor.style.cssText = `
            position: fixed; width: 26px; height: 26px; border-radius: 50%;
            border: 2.5px solid #ffffff; background: radial-gradient(circle, #ff1e42 25%, transparent 75%);
            box-shadow: 0 0 18px #ff1e42, 0 0 32px #ff758f; pointer-events: none;
            z-index: 99999; transform: translate(-50%, -50%); transition: transform 0.06s ease, background 0.15s;
        `;
        document.body.appendChild(cursor);
    }

    btn.innerText = "🖐️ Air Pointer ON";
    btn.classList.add("listening");
    addChat("<strong>[🖐️ AIR POINTER]:</strong> चालू हो गया! हवा में उंगली घुमाकर बॉक्स चमकाएं और अंगूठा-उंगली सटाकर (Tap/Pinch) खोलें!", "bot");
    if (window.speak) window.speak("एयर पॉइंटर चालू हो गया है।");

    let lastHovered = null;
    let tapCooldown = false;

    const hands = new window.Hands({
        locateFile: (file) => `https://jsdelivr.net{file}`
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6
    });

    hands.onResults((results) => {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            const lm = results.multiHandLandmarks[0];
            const indexTip = lm[8]; // तर्जनी उंगली की नोक
            const thumbTip = lm[4]; // अंगूठे की नोक

            const screenX = (1 - indexTip.x) * window.innerWidth;
            const screenY = indexTip.y * window.innerHeight;

            cursor.style.display = "block";
            cursor.style.left = `${screenX}px`;
            cursor.style.top = `${screenY}px`;

            // 3D ग्रह को उंगली के साथ घुमाना
            if (planetCanvas && !planetCanvas.classList.contains("holo-speaking")) {
                const rotY = (0.5 - indexTip.x) * 35;
                const rotX = (0.5 - indexTip.y) * 35;
                planetCanvas.style.transform = `perspective(500px) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
            }

            // उंगली के नीचे वाले बॉक्स को चमकाना
            const elUnder = document.elementFromPoint(screenX, screenY);
            const targetBox = elUnder ? elUnder.closest(".agent-card, .stat-card, button, .nav-links a") : null;

            if (lastHovered && lastHovered !== targetBox) {
                lastHovered.style.outline = "";
                lastHovered.style.transform = "";
            }

            if (targetBox) {
                targetBox.style.outline = "2.5px solid #ffffff";
                targetBox.style.transform = "translateY(-6px) scale(1.04)";
                lastHovered = targetBox;
            } else {
                lastHovered = null;
            }

            // हवा में अंगूठा और उंगली सटाने (Pinch Tap) पर बॉक्स खोलना
            const pinchDistance = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);
            if (pinchDistance < 0.05) {
                cursor.style.background = "#00ff88";
                cursor.style.transform = "translate(-50%, -50%) scale(0.75)";
                if (targetBox && !tapCooldown) {
                    tapCooldown = true;
                    targetBox.click();
                    setTimeout(() => { tapCooldown = false; }, 900);
                }
            } else {
                cursor.style.background = "radial-gradient(circle, #ff1e42 25%, transparent 75%)";
                cursor.style.transform = "translate(-50%, -50%) scale(1)";
            }
        } else {
            cursor.style.display = "none";
        }
    });

    const camera = new window.Camera(videoEl, {
        onFrame: async () => { await hands.send({ image: videoEl }); },
        width: 320,
        height: 240
    });
    camera.start();
};
/* === 6. Time-Based Sequential 6-Agent Welcome Roll-Call === */
(function initTimeGreetingRollCall() {
    let hasGreeted = false;

    function getTimeGreeting() {
        const hour = new Date().getHours();
        if (hour >= 4 && hour < 12) return "Good Morning! सुप्रभात";
        if (hour >= 12 && hour < 17) return "Good Afternoon! नमस्कार";
        if (hour >= 17 && hour < 21) return "Good Evening! शुभ संध्या";
        return "Good Night! शुभ रात्रि";
    }

    const rollCallList = [
        { index: -1, name: "🪐 MASS ORBIT CORE", line: `${getTimeGreeting()}! मास ऑर्बिट सिस्टम ऑनलाइन है। सभी एजेंट्स रिपोर्ट दें।` },
        { index: 0,  name: "🔍 Orbit Researcher", line: "गुड, ऑर्बिट रिसर्चर तैयार है।" },
        { index: 1,  name: "📈 Orbit Radar",      line: "ऑर्बिट रडार ट्रेंड्स पर नज़र रखे हुए है।" },
        { index: 2,  name: "📝 Orbit Scripter",   line: "ऑर्बिट स्क्रिप्टर लिखने के लिए तैयार है।" },
        { index: 3,  name: "🎬 Orbit Studio",     line: "ऑर्बिट स्टूडियो एडिटिंग के लिए सक्रिय है।" },
        { index: 4,  name: "🛡️ Orbit Approval",   line: "ऑर्बिट अप्रूवल क्वालिटी जांच के लिए तैयार है।" },
        { index: 5,  name: "🚀 Orbit Auto-Sync",  line: "ऑर्बिट ऑटो-सिंक पब्लिश करने के लिए पूरी तरह तैयार है!" }
    ];

    function startRollCallSequence() {
        if (hasGreeted || !('speechSynthesis' in window)) return;
        hasGreeted = true;
        window.speechSynthesis.cancel();

        const cards = document.querySelectorAll(".agent-card");
        const planet = document.getElementById("planet-canvas");
        let step = 0;

        function speakNextAgent() {
            if (step >= rollCallList.length) {
                // अंत में पहले एजेंट को सक्रिय छोड़ दें
                cards.forEach(c => c.classList.remove("active"));
                if (cards[0]) cards[0].classList.add("active");
                if (planet) planet.classList.remove("holo-speaking");
                return;
            }

            const item = rollCallList[step];
            cards.forEach(c => c.classList.remove("active"));
            if (item.index >= 0 && cards[item.index]) {
                cards[item.index].classList.add("active");
            }

            addChat(`<strong>[${item.name}]:</strong> ${item.line}`, "bot");

            const utter = new SpeechSynthesisUtterance(item.line);
            utter.lang = "hi-IN";
            utter.rate = 1.08;

            utter.onstart = () => {
                if (planet) planet.classList.add("holo-speaking");
            };
            utter.onend = () => {
                if (planet) planet.classList.remove("holo-speaking");
                step++;
                setTimeout(speakNextAgent, 250); // अगले एजेंट के बीच हल्का विराम
            };
            utter.onerror = () => {
                hasGreeted = false; // यदि ब्राउज़र ने बिना क्लिक के रोका हो, तो पहले क्लिक पर फिर चलेगा
            };

            window.speechSynthesis.speak(utter);
        }

        speakNextAgent();
    }

    // पेज लोड होते ही कोशिश करें, और ब्राउज़र रोके तो पहले क्लिक पर तुरंत शुरू करें
    window.addEventListener("load", () => setTimeout(startRollCallSequence, 700));
    document.addEventListener("click", startRollCallSequence, { once: true });
})();
/* === 7. Real Working Modules: Projects, Analytics, Memory & Settings === */
(function initFullWorkModules() {
    let savedProjects = JSON.parse(localStorage.getItem("mo_projects")) || [
        { name: "Minecraft 100 Days Survival Episode 1", status: "Editing" },
        { name: "Mass Orbit AI 3D Website Launch", status: "Published" },
        { name: "Gaming Shorts Viral Hook Series", status: "Pending" }
    ];
    let savedMemories = JSON.parse(localStorage.getItem("mo_memories")) || [
        "चैनल का नाम Mass Orbit है और मालिक खुद Mass Orbit कंपनी है।",
        "वीडियो रोज़ शाम 6:00 बजे YouTube, Instagram और Facebook पर अपलोड होता है।"
    ];
    let voiceEnabled = localStorage.getItem("mo_voice") !== "false";

    const prevSpeak = window.speak;
    window.speak = function(text) {
        if (!voiceEnabled) return;
        if (prevSpeak) prevSpeak(text);
    };

    const dashboard = document.querySelector(".dashboard");
    const moduleBox = document.createElement("section");
    moduleBox.id = "dynamic-module-panel";
    moduleBox.style.cssText = `
        display: none; background: linear-gradient(145deg, #3b040e, #140104);
        border: 1.5px solid #ff4d6d; border-radius: 16px; padding: 18px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.8);
    `;
    if (dashboard) dashboard.prepend(moduleBox);

    function syncStats() {
        const projEl = document.getElementById("stat-projects");
        const appEl = document.getElementById("stat-approvals");
        if (projEl) projEl.innerHTML = `${savedProjects.length} <span class="up">↑ Live</span>`;
        const pendingCount = savedProjects.filter(p => p.status !== "Published").length;
        if (appEl) appEl.innerHTML = `${pendingCount} <span class="amber-dot">●</span>`;
    }
    syncStats();

    window.switchTab = function(tabName, el) {
        document.querySelectorAll(".nav-links a").forEach(a => a.classList.remove("active"));
        if (el) el.classList.add("active");

        const hero = document.querySelector(".hero-grid");
        const agents = document.querySelector(".agents-row");

        if (tabName === "Dashboard") {
            moduleBox.style.display = "none";
            if (hero) hero.style.display = "flex";
            if (agents) agents.style.display = "grid";
            return;
        }

        if (hero) hero.style.display = "none";
        if (agents) agents.style.display = "none";
        moduleBox.style.display = "block";

        if (tabName === "Projects") renderProjects();
        if (tabName === "Memory") renderMemory();
        if (tabName === "Analytics") renderAnalytics();
        if (tabName === "Settings") renderSettings();
    };

    function renderProjects() {
        let listHtml = savedProjects.map((p, i) => `
            <div style="display:flex; justify-content:space-between; align-items:center; background:#240208; padding:10px 14px; border-radius:10px; border:1px solid #ff4d6d44; margin-top:8px;">
                <span>🎬 <b>${p.name}</b></span>
                <div style="display:flex; gap:8px;">
                    <button onclick="cycleProjectStatus(${i})" style="background:#ff1e4233; border:1px solid #ff758f; color:#fff; padding:4px 10px; border-radius:8px; cursor:pointer; font-size:0.78rem;">
                        ${p.status === "Published" ? "✅ Published" : p.status === "Editing" ? "🎬 Editing" : "⏳ Pending"}
                    </button>
                    <button onclick="deleteProject(${i})" style="background:transparent; border:1px solid #ff4d6d55; color:#ff8fa3; padding:4px 8px; border-radius:8px; cursor:pointer;">✖</button>
                </div>
            </div>
        `).join("");

        moduleBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <h3>📁 Mass Orbit Project Manager</h3>
                <button onclick="switchTab('Dashboard', document.querySelector('.nav-links a'))" class="sub-btn">⬅ Back to Dashboard</button>
            </div>
            <div style="display:flex; gap:8px; margin-bottom:10px;">
                <input id="new-proj-input" type="text" placeholder="नया वीडियो या प्रोजेक्ट नाम लिखें..." style="flex:1; padding:9px 14px; border-radius:10px; border:1px solid #ff4d6d; background:#140104; color:#fff;">
                <button onclick="addNewProject()" class="exec-btn">+ Add Project</button>
            </div>
            <div>${listHtml}</div>
        `;
    }

    window.addNewProject = function() {
        const inp = document.getElementById("new-proj-input");
        if (!inp || !inp.value.trim()) return;
        savedProjects.unshift({ name: inp.value.trim(), status: "Pending" });
        localStorage.setItem("mo_projects", JSON.stringify(savedProjects));
        syncStats();
        renderProjects();
    };

    window.cycleProjectStatus = function(idx) {
        const order = ["Pending", "Editing", "Published"];
        const next = order[(order.indexOf(savedProjects[idx].status) + 1) % order.length];
        savedProjects[idx].status = next;
        localStorage.setItem("mo_projects", JSON.stringify(savedProjects));
        syncStats();
        renderProjects();
    };

    window.deleteProject = function(idx) {
        savedProjects.splice(idx, 1);
        localStorage.setItem("mo_projects", JSON.stringify(savedProjects));
        syncStats();
        renderProjects();
    };

    function renderMemory() {
        let memHtml = savedMemories.map((m, i) => `
            <div style="display:flex; justify-content:space-between; align-items:center; background:#240208; padding:9px 14px; border-radius:10px; border-left:3px solid #ff4d6d; margin-top:8px;">
                <span style="font-size:0.88rem;">🧠 ${m}</span>
                <button onclick="deleteMemory(${i})" style="background:transparent; border:none; color:#ff8fa3; cursor:pointer;">✖</button>
            </div>
        `).join("");

        moduleBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <h3>🧠 Mass Orbit Core Memory Bank</h3>
                <button onclick="switchTab('Dashboard', document.querySelector('.nav-links a'))" class="sub-btn">⬅ Back to Dashboard</button>
            </div>
            <div style="display:flex; gap:8px; margin-bottom:10px;">
                <input id="new-mem-input" type="text" placeholder="AI को कुछ नया याद दिलाएं..." style="flex:1; padding:9px 14px; border-radius:10px; border:1px solid #ff4d6d; background:#140104; color:#fff;">
                <button onclick="addNewMemory()" class="exec-btn">Save Memory</button>
            </div>
            <div>${memHtml}</div>
        `;
    }

    window.addNewMemory = function() {
        const inp = document.getElementById("new-mem-input");
        if (!inp || !inp.value.trim()) return;
        savedMemories.unshift(inp.value.trim());
        localStorage.setItem("mo_memories", JSON.stringify(savedMemories));
        renderMemory();
    };

    window.deleteMemory = function(idx) {
        savedMemories.splice(idx, 1);
        localStorage.setItem("mo_memories", JSON.stringify(savedMemories));
        renderMemory();
    };

    function renderAnalytics() {
        const bars = [
            { name: "🔍 Orbit Researcher", pct: "94%" },
            { name: "📈 Orbit Radar", pct: "88%" },
            { name: "📝 Orbit Scripter", pct: "96%" },
            { name: "🎬 Orbit Studio", pct: "85%" },
            { name: "🛡️ Orbit Approval", pct: "99%" },
            { name: "🚀 Orbit Auto-Sync", pct: "92%" }
        ].map(b => `
            <div style="margin-top:10px;">
                <div style="display:flex; justify-content:space-between; font-size:0.84rem; margin-bottom:4px;">
                    <span>${b.name}</span><b>${b.pct}</b>
                </div>
                <div style="background:#140104; height:9px; border-radius:6px; overflow:hidden; border:1px solid #ff4d6d44;">
                    <div style="width:${b.pct}; height:100%; background:linear-gradient(90deg, #ff1e42, #ff8fa3);"></div>
                </div>
            </div>
        `).join("");

        moduleBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <h3>📊 6-Agent Performance Analytics</h3>
                <button onclick="switchTab('Dashboard', document.querySelector('.nav-links a'))" class="sub-btn">⬅ Back to Dashboard</button>
            </div>
            ${bars}
        `;
    }

    function renderSettings() {
        moduleBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <h3>⚙️ System & Voice Settings</h3>
                <button onclick="switchTab('Dashboard', document.querySelector('.nav-links a'))" class="sub-btn">⬅ Back to Dashboard</button>
            </div>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button onclick="toggleSystemVoice()" class="exec-btn">
                    ${voiceEnabled ? "🔊 AI Voice: ON (बंद करें)" : "🔇 AI Voice: OFF (चालू करें)"}
                </button>
                <button onclick="resetAllOrbitData()" class="sub-btn">⚠️ Reset All Saved Data</button>
            </div>
        `;
    }

    window.toggleSystemVoice = function() {
        voiceEnabled = !voiceEnabled;
        localStorage.setItem("mo_voice", voiceEnabled);
        renderSettings();
    };

    window.resetAllOrbitData = function() {
        localStorage.removeItem("mo_projects");
        localStorage.removeItem("mo_memories");
        alert("सारा डेटा रीसेट कर दिया गया है—पेज रिफ्रेश हो रहा है।");
        location.reload();
    };
})();
/* === MASTER FIX: 100% Self-Contained Finger Pointer + 3D Hologram + Air-Tap === */
window.startHandControl = function() {
    const videoEl = document.getElementById("webcam-feed");
    const btn = document.getElementById("hand-btn");
    const planetCanvas = document.getElementById("planet-canvas");

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("कैमरा सपोर्ट नहीं मिल रहा—कृपया Google Chrome का उपयोग करें।");
        return;
    }

    // 1. स्क्रीन पर चमकता हुआ वर्चुअल लेज़र कर्सर बनाना
    let cursor = document.getElementById("air-cursor");
    if (!cursor) {
        cursor = document.createElement("div");
        cursor.id = "air-cursor";
        cursor.style.cssText = `
            position: fixed; width: 28px; height: 28px; border-radius: 50%;
            border: 3px solid #ffffff; background: radial-gradient(circle, #ff1e42 30%, transparent 75%);
            box-shadow: 0 0 20px #ff1e42, 0 0 35px #ff758f; pointer-events: none;
            z-index: 999999; transform: translate(-50%, -50%); transition: left 0.06s linear, top 0.06s linear, transform 0.1s;
        `;
        document.body.appendChild(cursor);
    }

    btn.innerText = "🖐️ Finger AI ON";
    btn.classList.add("listening");
    addChat("<strong>[🖐️ FINGER AI]:</strong> कैमरा चालू है! हवा में अपनी उंगली घुमाएं—3D होलोग्राफ घूमेगा, बॉक्स चमकेंगे, और उंगली को 1 सेकंड एक बॉक्स पर रोकने (या तेज़ झटकने) पर वह खुल जाएगा!", "bot");
    if (window.speak) window.speak("फिंगर कंट्रोल चालू हो गया है।");

    navigator.mediaDevices.getUserMedia({ video: { width: 160, height: 120 } })
        .then((stream) => {
            videoEl.srcObject = stream;
            videoEl.play();

            const trackCanvas = document.createElement("canvas");
            trackCanvas.width = 80;
            trackCanvas.height = 60;
            const tCtx = trackCanvas.getContext("2d", { willReadFrequently: true });

            let prevFrame = null;
            let smoothX = window.innerWidth / 2;
            let smoothY = window.innerHeight / 2;
            let lastHovered = null;
            let hoverTimer = null;

            setInterval(() => {
                if (videoEl.readyState !== videoEl.HAVE_ENOUGH_DATA) return;

                tCtx.drawImage(videoEl, 0, 0, 80, 60);
                const currFrame = tCtx.getImageData(0, 0, 80, 60).data;

                if (prevFrame) {
                    let sumX = 0, sumY = 0, activePixels = 0;

                    for (let y = 0; y < 60; y++) {
                        for (let x = 0; x < 80; x++) {
                            const i = (y * 80 + x) * 4;
                            const diff = Math.abs(currFrame[i] - prevFrame[i]) +
                                         Math.abs(currFrame[i + 1] - prevFrame[i + 1]) +
                                         Math.abs(currFrame[i + 2] - prevFrame[i + 2]);

                            if (diff > 65) {
                                sumX += (80 - x); // मिरर दिशा (दाएं ले जाने पर दाएं)
                                sumY += y;
                                activePixels++;
                            }
                        }
                    }

                    if (activePixels > 12) {
                        const rawX = (sumX / activePixels / 80) * window.innerWidth;
                        const rawY = (sumY / activePixels / 60) * window.innerHeight;

                        // स्मूथ मूवमेंट ताकि कर्सर कांपे नहीं
                        smoothX = smoothX * 0.65 + rawX * 0.35;
                        smoothY = smoothY * 0.65 + rawY * 0.35;

                        cursor.style.display = "block";
                        cursor.style.left = `${smoothX}px`;
                        cursor.style.top = `${smoothY}px`;

                        // 1. 3D होलोग्राफ ग्रह को उंगली के साथ घुमाना और ज़ूम करना
                        if (planetCanvas && !planetCanvas.classList.contains("holo-speaking")) {
                            const rotY = ((smoothX / window.innerWidth) - 0.5) * 55;
                            const rotX = ((smoothY / window.innerHeight) - 0.5) * -55;
                            const zoom = Math.min(Math.max(1 + (activePixels / 1100), 0.95), 1.45);
                            planetCanvas.style.transition = "transform 0.1s ease-out";
                            planetCanvas.style.transform = `perspective(500px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${zoom})`;
                        }

                        // 2. जिस बॉक्स पर उंगली जाए, उसे चमकाना और 1.2 सेकंड रुकने पर खोलना (Air-Dwell Click)
                        const elUnder = document.elementFromPoint(smoothX, smoothY);
                        const targetBox = elUnder ? elUnder.closest(".agent-card, .stat-card, button, .nav-links a") : null;

                        if (lastHovered !== targetBox) {
                            if (lastHovered) {
                                lastHovered.style.outline = "";
                                lastHovered.style.transform = "";
                            }
                            clearTimeout(hoverTimer);
                            lastHovered = targetBox;

                            if (targetBox) {
                                targetBox.style.outline = "3px solid #00ff88";
                                targetBox.style.transform = "translateY(-6px) scale(1.05)";
                                cursor.style.background = "#00ff88";

                                // 1.2 सेकंड तक उंगली उस बॉक्स पर रखने से वह अपने आप क्लिक होकर खुल जाएगा!
                                hoverTimer = setTimeout(() => {
                                    targetBox.click();
                                    cursor.style.transform = "translate(-50%, -50%) scale(1.5)";
                                    setTimeout(() => { cursor.style.transform = "translate(-50%, -50%) scale(1)"; }, 200);
                                }, 1200);
                            } else {
                                cursor.style.background = "radial-gradient(circle, #ff1e42 30%, transparent 75%)";
                            }
                        }
                    }
                }
                prevFrame = new Uint8ClampedArray(currFrame);
            }, 50);
        })
        .catch(() => {
            btn.innerText = "🖐️ Hand AI";
            btn.classList.remove("listening");
            addChat("⚠️ कैमरा चलाने के लिए ब्राउज़र में ऊपर बाईं तरफ 'Allow' पर क्लिक करें।", "bot");
        });
};
