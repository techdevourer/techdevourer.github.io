const projects = [
  {
    title: 'Dark Fan Ultra V1 — ESP32-S3 Dual PWM & RPM Controller (Normal & Inverted)',
    images: ['./circuit7.png'],
    manifest: './manifest-darkfanultrav1.json',
    note: 'Only ESP32-S3 supported',
    steps: [
      'Connect your ESP32-S3 N16R8 board via data USB cable and click Connect to flash firmware directly.',
      'Wiring & System Overview: Dual-channel 25 kHz fan controller supporting both non-inverted and inverted 4-pin PWM fans with on-the-fly polarity switching. Displays live telemetry on a 1.3" SH1106 I2C OLED (SDA: GPIO 17, SCL: GPIO 18) paired with an onboard NeoPixel (GPIO 48), a DS18B20 temperature probe (GPIO 11 with a 10kΩ pull-up resistor to 3.3V), and a passive piezo buzzer (GPIO 10) for stall and over-temperature alerts.',
      'Controls & Fans: Two B50K rotary potentiometers (GPIO 1 and GPIO 2) for independent manual speed adjustment, plus six tactile push buttons wired to GND: MANUAL (GPIO 12), AUTO (GPIO 13), TEMP LOCK (GPIO 14), DOWN -0.5°C (GPIO 42), UP +0.5°C (GPIO 21), and PWM POLARITY [N/I] (GPIO 15). Dual 25 kHz PWM outputs (GPIO 4 and GPIO 5) and hardware PCNT tachometer inputs (GPIO 38 and GPIO 47, each with a 20kΩ pull-up resistor—or two 10kΩ resistors in series—to 3.3V).',
      'Hardware Required: ESP32-S3 N16R8 board (with onboard NeoPixel), 1.3" SH1106 I2C OLED display, DS18B20 probe, passive piezo buzzer, two B50K potentiometers, six tactile push buttons, one 10kΩ resistor, two 20kΩ resistors (or four 10kΩ resistors in series pairs), a 5V step-down buck converter module, and a 12V DC power supply. Keep circuit away from high magnetic fields.'
    ]
  },
  {
    title: 'Dark Fan Ultra — ESP32-S3 Dual PWM & RPM Controller',
    images: ['./circuit3.png', './circuit4.png', './circuit5.png'],
    manifest: './manifest-darkfanultra.json',
    note: 'Only ESP32-S3 supported',
    steps: [
      'Connect your ESP32-S3 N16R8 board via data USB cable and click Connect to flash firmware directly.',
      'Wiring & Hardware: Utilizes a 1.3" SH1106 I2C OLED display (SDA: GPIO 17, SCL: GPIO 18), an onboard NeoPixel on GPIO 48, a DS18B20 temperature probe on GPIO 11 (with a 4.7kΩ–10kΩ pull-up resistor to 3.3V), and a passive piezo buzzer on GPIO 10.',
      'Controls & Fans: Two B50K potentiometers on GPIO 1 and GPIO 2, plus five push buttons to GND: MANUAL (GPIO 12), AUTO (GPIO 13), TEMP LOCK (GPIO 14), DOWN (GPIO 42), and UP (GPIO 21). Dual 4-pin Delta fans are driven by 25 kHz PWM outputs on GPIO 4 and GPIO 5, with hardware PCNT tachometer inputs on GPIO 38 and GPIO 47 (20kΩ pull-up to 3.3V).',
      'Required Parts: ESP32-S3 N16R8 board, 1.3" SH1106 I2C OLED, DS18B20 probe, passive piezo buzzer, two B50K potentiometers, five tactile buttons, one 10kΩ resistor, two 20kΩ resistors (or four 10kΩ resistors), a 5V buck converter module, and a 12V DC power supply and put circuit away from high magnetic fields.'
    ]
  },
  {
    title: 'Dark Fan Pro V1 — Dual PWM Controller (Normal & Inverted)',
    images: ['./circuit6.png'],
    manifest: './manifest-darkfanprov1.json',
    note: 'Only ESP32 supported',
    steps: [
      'Connect your ESP32 DevKit V1 board via data USB cable and click Connect to flash firmware directly.',
      'Wiring & System Overview: Dual-channel 25 kHz PWM fan controller supporting both normal (non-inverted) and inverted 4-pin PWM fans with on-the-fly polarity switching saved to flash memory. Displays live temperatures, operating modes, and animated fan telemetry on a 0.96" SSD1306 I2C OLED (SDA: GPIO 21, SCL: GPIO 22), with a DS18B20 temperature probe on GPIO 4 (10kΩ pull-up resistor to 3.3V).',
      'Controls & Fans: Two B50K rotary potentiometers on GPIO 34 and GPIO 35 for independent speed control and idle-floor calibration, plus four tactile buttons wired to GND: MODE / IDLE SAVE (GPIO 14), TEMP -1°C (GPIO 12), TEMP +1°C (GPIO 13), and PWM POLARITY [N/I] (GPIO 26). Dual 25 kHz PWM fan outputs on GPIO 25 and GPIO 27 (TACH Pin 3 unused/NC).',
      'Hardware Required: ESP32 DevKit V1 board, 0.96" SSD1306 I2C OLED display, DS18B20 digital temperature probe, one 10kΩ pull-up resistor, two B50K rotary potentiometers, four tactile push buttons, 5V step-down buck converter module, and a 12V DC power supply. Keep circuit away from high electromagnetic fields.'
    ]
  },
  {
    title: 'Dark Fan Pro — Dual PWM Controller',
    images: ['./circuit.png', './circuit2.png'],
    manifest: './manifest-darkfanpro.json',
    note: 'Only ESP32 supported',
    steps: [
      'Connect your ESP32 board via data USB cable, Click Connect to flash firmware directly.',
      'Note that this firmware is for 25khz inverted pwm dual rotor server fans. Wire OLED (D21/D22), DS18B20 (D4 + 10k pull-up), and PWM fans (D25/D27).',
      'Hardware needed is esp32 30 pins, two b50k, 0.96 inch oled, 3 push buttons, header pins, buck converter and one 10k ohms resistor connect it between 3.3v and gpio4 pin and put circuit away from high electro magnetic fields.'
    ]
  }
];

const container = document.getElementById('projects-container');
const noResults = document.getElementById('no-results');

projects.forEach((proj) => {
  let slideIdx = 0;
  const block = document.createElement('section');
  block.className = 'project-block';

  const stepsHtml = proj.steps.map(step => `<li>${step}</li>`).join('');
  const arrowsHtml = proj.images.length > 1
    ? `<button class="arrow prev">❮</button><button class="arrow next">❯</button>`
    : '';

  block.innerHTML = `
    <h2 class="project-title">${proj.title}</h2>
    <div class="carousel">
      ${arrowsHtml}
      <img src="${proj.images[0]}" alt="${proj.title}">
    </div>
    <div class="dots"></div>
    <div class="btn-row">
      <esp-web-install-button manifest="${proj.manifest}"></esp-web-install-button>
      <a href="${proj.images[0]}" download class="btn-dl">Download Image</a>
    </div>
    <p class="support-note">${proj.note}</p>
    <div class="desc-box">
      <ul>${stepsHtml}</ul>
    </div>
  `;

  if (noResults) {
    container.insertBefore(block, noResults);
  } else {
    container.appendChild(block);
  }

  const imgEl = block.querySelector('.carousel img');
  const dlEl = block.querySelector('.btn-dl');
  const dotsEl = block.querySelector('.dots');

  function updateBlockSlide() {
    imgEl.src = proj.images[slideIdx];
    dlEl.href = proj.images[slideIdx];
    dotsEl.innerHTML = '';
    if (proj.images.length > 1) {
      proj.images.forEach((_, i) => {
        const d = document.createElement('span');
        if (i === slideIdx) d.classList.add('active');
        d.onclick = () => { slideIdx = i; updateBlockSlide(); };
        dotsEl.appendChild(d);
      });
    }
  }

  if (proj.images.length > 1) {
    block.querySelector('.prev').onclick = () => {
      slideIdx = (slideIdx - 1 + proj.images.length) % proj.images.length;
      updateBlockSlide();
    };
    block.querySelector('.next').onclick = () => {
      slideIdx = (slideIdx + 1) % proj.images.length;
      updateBlockSlide();
    };
  }
  updateBlockSlide();
});

// Live Project Search Bar
const searchInput = document.getElementById('project-search');
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    let visible = 0;
    document.querySelectorAll('.project-block').forEach((card) => {
      const match = card.textContent.toLowerCase().includes(q);
      card.style.display = match ? 'block' : 'none';
      if (match) visible++;
    });
    if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
  });
}

// Random Swirling Portals in Background
const portalsLayer = document.getElementById('bg-portals');
if (portalsLayer) {
  function spawnPortal() {
    const p = document.createElement('div');
    p.className = 'portal';
    const onLeft = Math.random() < 0.5;
    const x = onLeft ? (Math.random() * 20 + 4) : (Math.random() * 20 + 76);
    const y = Math.random() * 78 + 14;
    const size = Math.random() * 70 + 110;
    p.style.left = x + '%';
    p.style.top = y + '%';
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    portalsLayer.appendChild(p);
    setTimeout(() => p.remove(), 6600);
  }
  setInterval(spawnPortal, 2500);
  spawnPortal();
}

// Sparse Multi-Size Crescent Demon Eyes in Background
const eyesLayer = document.getElementById('bg-eyes');
const eyeSpots = [
  [8, 22, 1.15, -6],
  [90, 20, 1.2, 7],
  [18, 38, 0.55, 4],
  [82, 42, 0.6, -5],
  [6, 56, 1.25, -8],
  [91, 60, 1.1, 6],
  [16, 74, 0.65, -4],
  [80, 76, 0.55, 5],
  [9, 88, 1.0, 5],
  [89, 89, 1.15, -7]
];

if (eyesLayer) {
  eyeSpots.forEach(([xPct, yPct, scale, tilt], idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'eye-wrap';
    wrap.style.left = xPct + '%';
    wrap.style.top = yPct + '%';
    wrap.style.setProperty('--scale', scale);
    wrap.style.setProperty('--tilt', tilt + 'deg');
    wrap.style.setProperty('--alpha', scale > 0.8 ? '0.9' : '0.65');
    wrap.style.animationDelay = ((idx * 0.9) % 6) + 's';
    wrap.innerHTML = `<div class="demon-eye"><div class="slit-pupil"></div></div>`;
    eyesLayer.appendChild(wrap);
  });

  window.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.eye-wrap').forEach((wrap) => {
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const maxMove = rect.width * 0.24;
      const dist = Math.min(maxMove, Math.hypot(e.clientX - cx, e.clientY - cy) / 35);
      const px = Math.cos(angle) * dist;
      const py = Math.sin(angle) * (dist * 0.25);
      wrap.querySelector('.slit-pupil').style.transform = `translate(${px}px, ${py}px)`;
    });
  });
}

// DEVOURX Interactive AI Chat (Connected to Cloudflare Worker)
const aiInput = document.getElementById('ai-input');
const aiSend = document.getElementById('ai-send');
const aiChatBox = document.getElementById('ai-chat-box');
const aiMessages = document.getElementById('ai-messages');
const aiClear = document.getElementById('ai-clear');
const WORKER_URL = ['https://devourx.', 'shafilio123.workers.dev'].join('');

let chatHistory = [];

if (aiInput && aiSend && aiChatBox && aiMessages) {
  function appendBubble(text, role) {
    aiChatBox.style.display = 'block';
    const div = document.createElement('div');
    div.className = 'chat-bubble ' + role;
    div.innerHTML = text.replace(/\n/g, '<br>');
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return div;
  }

  async function runAsk(customQ) {
    const query = (customQ || aiInput.value).trim();
    if (!query) return;
    aiInput.value = '';
    appendBubble(query, 'user');
    chatHistory.push({ role: 'user', content: query });

    const typingBubble = appendBubble('DEVOURX is thinking...', 'bot');

    try {
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query, history: chatHistory.slice(-6) })
      });
      const data = await res.json();
      typingBubble.innerHTML = data.reply.replace(/\n/g, '<br>');
      chatHistory.push({ role: 'assistant', content: data.reply });
    } catch (err) {
      typingBubble.innerHTML = 'DEVOURX connection error. Please try again.';
    }
  }

  aiSend.onclick = () => runAsk();
  aiInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runAsk();
  });
  document.querySelectorAll('.ai-chip').forEach((chip) => {
    chip.onclick = () => runAsk(chip.getAttribute('data-q'));
  });
  if (aiClear) {
    aiClear.onclick = () => {
      chatHistory = [];
      aiMessages.innerHTML = '';
      aiChatBox.style.display = 'none';
    };
  }
}

// Load ESP Web Tools
const s = document.createElement('script');
s.type = 'module';
s.src = ['https://unpkg.com', '/esp-web-tools@10/dist/web/install-button.js?module'].join('');
document.head.appendChild(s);

// Live USB Status Indicator
const liveText = document.getElementById('live-text');
const dot = document.getElementById('dot');

if ('serial' in navigator) {
  navigator.serial.addEventListener('connect', () => {
    dot.style.background = '#10b981';
    liveText.textContent = 'LIVE // USB CONNECTED';
  });
  navigator.serial.addEventListener('disconnect', () => {
    dot.style.background = '#f59e0b';
    liveText.textContent = 'LIVE // USB DISCONNECTED';
  });
} else {
  liveText.textContent = 'USE CHROME OR EDGE';
}

// Rainbow Wi-Fi Speed Test Modal Logic (with Live Header Badge)
const wifiBtn = document.getElementById('wifi-test-btn');
const wifiBackdrop = document.getElementById('wifi-modal-backdrop');
const wifiClose = document.getElementById('wifi-close');
const wifiRetest = document.getElementById('wifi-retest');
const wifiPingEl = document.getElementById('wifi-ping');
const wifiSpeedEl = document.getElementById('wifi-speed');
const wifiBarEl = document.getElementById('wifi-bar-fill');
const wifiStatusEl = document.getElementById('wifi-status');

if (wifiBtn && wifiBackdrop) {
  let testingWifi = false;

  async function runWifiSpeedTest() {
    if (testingWifi) return;
    testingWifi = true;
    wifiRetest.disabled = true;
    wifiPingEl.textContent = '--';
    wifiSpeedEl.textContent = '--';
    wifiBarEl.style.width = '10%';
    wifiStatusEl.textContent = 'Measuring ping latency...';
    wifiBtn.textContent = '⚡ Testing...';

    try {
      // 1. Measure Ping (3 quick samples)
      const pings = [];
      for (let i = 0; i < 3; i++) {
        const t0 = performance.now();
        await fetch('https://speed.cloudflare.com/__down?bytes=0&r=' + Math.random(), { cache: 'no-store' });
        pings.push(performance.now() - t0);
      }
      const bestPing = Math.round(Math.min(...pings));
      wifiPingEl.textContent = bestPing;
      wifiBarEl.style.width = '35%';

      // 2. Measure Download Speed (2MB + 8MB progressive bursts)
      wifiStatusEl.textContent = 'Testing download speed...';
      const chunks = [2000000, 8000000];
      let totalBytes = 0;
      let totalSeconds = 0;
      let latestMbps = '0.0';

      for (let idx = 0; idx < chunks.length; idx++) {
        const bytes = chunks[idx];
        const tStart = performance.now();
        const res = await fetch(`https://speed.cloudflare.com/__down?bytes=${bytes}&r=${Math.random()}`, { cache: 'no-store' });
        const buf = await res.arrayBuffer();
        const elapsedSec = (performance.now() - tStart) / 1000;

        totalBytes += buf.byteLength;
        totalSeconds += elapsedSec;
        latestMbps = ((totalBytes * 8) / totalSeconds / 1e6).toFixed(1);

        wifiSpeedEl.textContent = latestMbps;
        wifiBtn.textContent = `⚡ ${latestMbps} Mbps`;
        wifiBarEl.style.width = idx === 0 ? '70%' : '100%';
      }

      wifiBtn.textContent = `⚡ ${latestMbps} Mbps`;
      wifiBtn.title = `Download: ${latestMbps} Mbps | Ping: ${bestPing} ms — Click to retest`;
      wifiStatusEl.textContent = 'Speed test complete!';
    } catch (err) {
      wifiStatusEl.textContent = 'Test failed — check internet or ad-blocker.';
      wifiBtn.textContent = '⚡ Retry Speed';
      wifiBarEl.style.width = '0%';
    } finally {
      testingWifi = false;
      wifiRetest.disabled = false;
    }
  }

  wifiBtn.onclick = () => {
    wifiBackdrop.style.display = 'flex';
    runWifiSpeedTest();
  };
  wifiRetest.onclick = runWifiSpeedTest;
  wifiClose.onclick = () => { wifiBackdrop.style.display = 'none'; };
  wifiBackdrop.onclick = (e) => {
    if (e.target === wifiBackdrop) wifiBackdrop.style.display = 'none';
  };
}
