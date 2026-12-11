const s = document.createElement('script');
s.type = 'module';
s.src = 'https://unpkg.com' + '/esp-web-tools@10/dist/web/install-button.js?module';
document.head.appendChild(s);

const badge = document.getElementById('browser-status');
const logBox = document.getElementById('live-status');
const banner = document.getElementById('top-banner');
const bannerText = document.getElementById('banner-text');
const bannerDot = document.getElementById('banner-dot');

if ('serial' in navigator) {
  badge.textContent = 'Web Serial Ready';

  navigator.serial.addEventListener('connect', () => {
    banner.style.borderBottomColor = '#10b981';
    bannerDot.style.backgroundColor = '#10b981';
    bannerDot.style.boxShadow = '0 0 12px #10b981';
    bannerText.textContent = 'USB HARDWARE DETECTED — CLICK CONNECT TO UPLOAD FIRMWARE';
    logBox.innerHTML = '[USB] Hardware link established.<br>[RDY] Click Connect above to begin flashing.';
  });

  navigator.serial.addEventListener('disconnect', () => {
    banner.style.borderBottomColor = '#f59e0b';
    bannerDot.style.backgroundColor = '#f59e0b';
    bannerDot.style.boxShadow = '0 0 12px #f59e0b';
    bannerText.textContent = 'USB CONNECTION LOST — RECONNECT CABLE TO CONTINUE';
    logBox.innerHTML = '[USB] Device disconnected.<br>[SYS] Awaiting USB reconnection...';
  });
} else {
  badge.textContent = 'Use Chrome / Edge';
  badge.style.background = 'rgba(239, 35, 60, 0.12)';
  badge.style.color = '#fb7185';
  badge.style.borderColor = 'rgba(239, 35, 60, 0.3)';
  bannerText.textContent = 'BROWSER INCOMPATIBLE — OPEN IN DESKTOP CHROME OR EDGE';
  logBox.innerHTML = '[ERR] Web Serial API not supported in this browser.';
}
