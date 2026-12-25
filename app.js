JavaScript

// CRYPTO HUNTER AI - NAVIGATION ENGINE

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  const nav = document.querySelector(".bottom-nav");

  if (!main || !nav) return;

  const homeContent = main.innerHTML;

  const style = document.createElement("style");
  style.textContent = `
    .app-page { padding: 20px 0; }
    .app-page .panel {
      background: #142832;
      border: 1px solid #29404a;
      border-radius: 18px;
      padding: 20px;
      margin-bottom: 16px;
    }
    .app-page h2 { color: #e5f5f2; }
    .app-page p { color: #9db2b9; line-height: 1.7; }
    .app-page .status {
      color: #e8c66b;
      font-weight: bold;
    }
    .bottom-nav span { cursor: pointer; }
    .bottom-nav span.active { color: #58d6b1; }
  `;
  document.head.appendChild(style);

  function showPage(page) {
    if (page === "Beranda") {
      main.innerHTML = homeContent;
      return;
    }

    const pages = {
      Scanner: `
        <div class="app-page">
          <p class="eyebrow">MARKET INTELLIGENCE</p>
          <h2>Market Scanner</h2>
          <div class="panel">
            <h3>Status koneksi</h3>
            <p class="status">DATA BELUM TERHUBUNG</p>
            <p>Scanner belum melakukan pemindaian pasar.</p>
          </div>
          <div class="panel">
            <h3>Filter kandidat</h3>
            <p>Pasangan: Spot Tokocrypto</p>
            <p>Timeframe: 15M · 1H · 4H · 1D</p>
            <p>Indikator: RSI · MA · Volume</p>
          </div>
          <div class="panel">
            <h3>Hasil screening</h3>
            <p>Belum ada kandidat yang dapat dinilai.</p>
          </div>
        </div>`,

      Watchlist: `
        <div class="app-page">
          <p class="eyebrow">PORTFOLIO MONITOR</p>
          <h2>Watchlist</h2>
          <div class="panel">
            <h3>ENA / USDT</h3>
            <p>Pantau struktur harga dan likuiditas.</p>
            <p class="status">MENUNGGU DATA</p>
          </div>
          <div class="panel">
            <h3>ROBO / USDT</h3>
            <p>Pantau harga, volume dan potensi pullback.</p>
            <p class="status">MENUNGGU DATA</p>
          </div>
          <p>Data posisi dan harga belum diperbarui.</p>
        </div>`,

      Pengaturan: `
        <div class="app-page">
          <p class="eyebrow">SYSTEM CONFIGURATION</p>
          <h2>Pengaturan</h2>
          <div class="panel">
            <h3>Platform</h3>
            <p>Tokocrypto Spot</p>
          </div>
          <div class="panel">
            <h3>Modal simulasi</h3>
            <p>Rp600.000</p>
          </div>
          <div class="panel">
            <h3>Mode operasi</h3>
            <p>Riset saja · Tanpa transaksi otomatis</p>
          </div>
          <div class="panel">
            <h3>Status sistem</h3>
            <p class="status">PROTOTYPE</p>
          </div>
        </div>`
    };

    main.innerHTML = pages[page] || homeContent;
  }

  nav.querySelectorAll("span").forEach(item => {
    const label = item.innerText.trim();
    const page = ["Beranda", "Scanner", "Watchlist", "Pengaturan"]
      .find(name => label.includes(name));

    if (!page) return;

    item.addEventListener("click", () => {
      nav.querySelectorAll("span").forEach(el =>
        el.classList.remove("active")
      );
      item.classList.add("active");
      showPage(page);
      window.scrollTo(0, 0);
    });
  });
});
