const projects = [
  {
    title: 'Dark Fan Pro — Dual PWM Controller',
    images: ['./circuit.png', './circuit2.png'],
    manifest: './manifest-darkfanpro.json',
    note: 'Only ESP32 supported',
    steps: [
      'Connect your ESP32 board via data USB cable.',
      'Wire OLED (D21/D22), DS18B20 (D4 + 10k pull-up), and PWM fans (D25/D27).',
      'Click Connect to flash firmware directly.'
    ],
    guideUrl: '#',
    guideText: 'Watch Setup Video'
  }
];

const container = document.getElementById('projects-container');

projects.forEach((proj) => {
  let slideIdx = 0;
  const block = document.createElement('section');
  block.className = 'project-block';

  const stepsHtml = proj.steps.map(step => `<li>${step}</li>`).join('');
  const arrowsHtml = proj.images.length > 1
    ? `<button class="arrow prev">&#10094;</button><button class="arrow next">&#10095;</button>`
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
      <a href="${proj.guideUrl}" target="_blank">${proj.guideText} &rarr;</a>
    </div>
  `;

  container.appendChild(block);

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

const s = document.createElement('script');
s.type = 'module';
s.src = 'https://unpkg.com' + '/esp-web-tools@10/dist/web/install-button.js?module';
document.head.appendChild(s);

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
