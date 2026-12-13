const projects = [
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

// Fierce Angled Demon Slit Eyes in Background
const eyesLayer = document.getElementById('bg-eyes');
const eyeColors = ['#ff2a00', '#ef233c', '#ff6b00', '#d90429', '#ff9e00', '#ff003c'];
const eyeSpots = [, [88, 18], [7, 36], [91, 40], [4, 60], [87, 63], [9, 82], [90, 85],
, [78, 28], [17, 52], [80, 55], [20, 75], [76, 78]
];

if (eyesLayer) {
  eyeSpots.forEach(([xPct, yPct], idx) => {
    const color = eyeColors[idx % eyeColors.length];
    const tilt = (idx % 2 === 0) ? -14 : 14;
    const wrap = document.createElement('div');
    wrap.className = 'eye-wrap';
    wrap.style.left = xPct + '%';
    wrap.style.top = yPct + '%';
    wrap.style.setProperty('--eye-color', color);
    wrap.style.setProperty('--tilt', tilt + 'deg');
    wrap.style.animationDelay = ((idx * 0.8) % 6) + 's';
    wrap.innerHTML = `<div class="demon-eye"><div class="slit-pupil"></div></div>`;
    eyesLayer.appendChild(wrap);
  });

  window.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.eye-wrap').forEach((wrap) => {
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(8, Math.hypot(e.clientX - cx, e.clientY - cy) / 35);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * (dist * 0.45);
      const lx = (dx + dy) * 0.707;
      const ly = (dy - dx) * 0.707;
      wrap.querySelector('.slit-pupil').style.transform = `translate(${lx}px, ${ly}px) rotate(-45deg)`;
    });
  });
}

// Load ESP Web Tools
const s = document.createElement('script');
s.type = 'module';
s.src = 'https://unpkg.com' + '/esp-web-tools@10/dist/web/install-button.js?module';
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
