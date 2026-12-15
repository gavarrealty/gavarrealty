document.addEventListener("DOMContentLoaded", function () {
    const grid = document.getElementById("properties-grid");
    const countEl = document.getElementById("results-count");
    const headingEl = document.getElementById("catalog-heading");
    const roomsSelect = document.getElementById("filter-rooms");
    const maxPriceInput = document.getElementById("filter-max-price");
    const resetBtn = document.getElementById("reset-filters");
    const catButtons = document.querySelectorAll(".nav-pill");
  
    let currentCat = "all";
  
    const catTitles = {
      all: "Բոլոր առաջարկները",
      apartment: "Բնակարաններ",
      house: "Առանձնատներ",
      rent: "Վարձակալություն",
      commercial: "Կոմերցիոն տարածքներ"
    };
  
    function renderProperties() {
      if (!grid || typeof PROPERTIES_DB === "undefined") return;
      grid.innerHTML = "";
  
      const selectedRooms = roomsSelect ? roomsSelect.value : "all";
      const maxPrice = maxPriceInput && maxPriceInput.value ? Number(maxPriceInput.value) : Infinity;
  
      const entries = Object.entries(PROPERTIES_DB).filter(([id, item]) => {
        if (currentCat !== "all" && item.type !== currentCat) return false;
        if (selectedRooms !== "all") {
          if (selectedRooms === "4" && Number(item.rooms) < 4) return false;
          if (selectedRooms !== "4" && item.rooms !== selectedRooms) return false;
        }
        if (item.numericPrice && item.numericPrice > maxPrice) return false;
        return true;
      });
  
      if (countEl) countEl.textContent = `${entries.length} գույք`;
      if (headingEl) headingEl.textContent = catTitles[currentCat] || "Առաջարկներ";
  
      if (entries.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:40px; color:#64748b;">Նշված պայմաններով գույք չի գտնվել։</p>`;
        return;
      }
  
      entries.forEach(([id, item]) => {
        const card = document.createElement("div");
        card.className = "card";
        if (item.type === "commercial") {
          card.classList.add("commercial-card");
        }
        card.setAttribute("data-id", id);
  
        const festiveBadge = item.isFestive ? `<span class="badge-festive">🎄 Տոնական գին</span>` : "";
        const typeBadge = `<span class="badge-type ${item.type === 'commercial' ? 'badge-comm' : ''}">${item.badge || "Առաջարկ"}</span>`;
        const imgSrc = (item.images && item.images.length > 0) ? item.images[0] : "";
  
        // Կոմերցիոնի համար առանձին պրոֆեսիոնալ տվյալներ, մյուսների համար՝ սենյակ/հարկ (առանց undefined-ի)
        let metaHTML = "";
        if (item.type === "commercial") {
          const cType = item.commercialType || "Կոմերցիոն";
          const cArea = item.area || "";
          const cEntr = item.entrance || "Առանձին մուտք";
          metaHTML = `
            <span>🏢 ${cType}</span>
            ${cArea ? `<span>📐 ${cArea}</span>` : ""}
            <span>🚪 ${cEntr}</span>
          `;
        } else {
          const rText = item.rooms ? `<span>🚪 ${item.rooms} սենյակ</span>` : "";
          const aText = item.area ? `<span>📐 ${item.area}</span>` : "";
          const fText = item.floor ? `<span>🏢 ${item.floor}</span>` : "";
          metaHTML = `${rText}${aText}${fText}`;
        }
  
        card.innerHTML = `
          <div class="card-img-box">
            <img src="${imgSrc}" alt="${item.title || ''}">
            ${festiveBadge}
            ${typeBadge}
          </div>
          <div class="card-body">
            <div class="card-price">${item.price || ""}</div>
            <div class="card-title">${item.title || ""}</div>
            <div class="card-address">📍 ${item.address || "Գավառ"}</div>
            <div class="card-meta">
              ${metaHTML}
            </div>
          </div>
        `;
  
        card.addEventListener("click", () => {
          window.location.href = `property.html?id=${id}`;
        });
  
        grid.appendChild(card);
        const activeLang = localStorage.getItem("gavar_lang") || "hy";
if (activeLang !== "hy" && typeof translateEntirePage === "function") {
  translateEntirePage(activeLang);
}
      });
    }
  
    // Կատեգորիաների կոճակներ (Header և Mobile)
    catButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        currentCat = btn.getAttribute("data-cat");
        catButtons.forEach(b => b.classList.toggle("active", b.getAttribute("data-cat") === currentCat));
        renderProperties();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      });
    });
  
    if (roomsSelect) roomsSelect.addEventListener("change", renderProperties);
    if (maxPriceInput) maxPriceInput.addEventListener("input", renderProperties);
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        currentCat = "all";
        if (roomsSelect) roomsSelect.value = "all";
        if (maxPriceInput) maxPriceInput.value = "";
        catButtons.forEach(b => b.classList.toggle("active", b.getAttribute("data-cat") === "all"));
        renderProperties();
      });
    }
  
    renderProperties();
  
    // ================= ՏՈՆԱԿԱՆ ՍԿՐԻՊՏԵՐ =================
    function updateCountdown() {
      const now = new Date();
      const nextYear = now.getFullYear() + 1;
      const diff = new Date(`January 1, ${nextYear} 00:00:00`) - now;
      if (diff > 0) {
        document.getElementById("ny-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
        document.getElementById("ny-hours").textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
        document.getElementById("ny-mins").textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
        document.getElementById("ny-secs").textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
      }
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();
  
    // Ձյուն
    const canvas = document.getElementById("snow-canvas");
    const ctx = canvas.getContext("2d");
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    window.addEventListener("resize", () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });
    const count = w < 768 ? 35 : 65;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.5 + 1, d: Math.random() + 0.5, wind: Math.random() * 0.5 - 0.25
    }));
    function drawSnow() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      flakes.forEach(f => {
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        f.y += f.d; f.x += f.wind;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
      });
      ctx.fill();
      requestAnimationFrame(drawSnow);
    }
    drawSnow();
  
    // Սահնակ
    const sleigh = document.getElementById("santa-sleigh");
    function launchSanta() {
      if (!sleigh) return;
      sleigh.classList.remove("fly");
      void sleigh.offsetWidth;
      sleigh.classList.add("fly");
    }
    setTimeout(launchSanta, 1500);
    setInterval(launchSanta, 18000);
  
    // Հաջողակ առաջարկ (Ձյան գունդ)
    const globeBtn = document.getElementById("snow-globe-btn");
    const luckyModal = document.getElementById("lucky-modal");
    let luckyId = "1";
    if (globeBtn) {
      globeBtn.addEventListener("click", () => {
        const keys = Object.keys(PROPERTIES_DB);
        luckyId = keys[Math.floor(Math.random() * keys.length)];
        const item = PROPERTIES_DB[luckyId];
        document.getElementById("lucky-img").src = item.images[0] || "";
        document.getElementById("lucky-title").textContent = item.title;
        document.getElementById("lucky-address").textContent = item.address;
        document.getElementById("lucky-price").textContent = item.price;
        luckyModal.classList.add("open");
      });
    }
    document.getElementById("lucky-close").onclick = () => luckyModal.classList.remove("open");
    document.getElementById("lucky-go-btn").onclick = () => { window.location.href = `property.html?id=${luckyId}`; };
  
    // Ավտոմատ Jingle Bells
    const musicBtn = document.getElementById("ny-music-btn");
    const musicIcon = document.getElementById("ny-music-icon");
    let audioCtx = null, isPlaying = true, userMuted = false, started = false, timer = null;
    const notes = [[659.25,0.25],[659.25,0.25],[659.25,0.5],[659.25,0.25],[659.25,0.25],[659.25,0.5],[659.25,0.25],[783.99,0.25],[523.25,0.35],[587.33,0.15],[659.25,0.8]];
    function playNote(f, d) {
      if (!audioCtx || audioCtx.state !== "running") return;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(0.14, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + d * 1.3);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + d * 1.3);
    }
    function startMelody() {
      if (started) return;
      started = true; let i = 0;
      (function next() {
        if (!isPlaying) { started = false; return; }
        playNote(notes[i][0], notes[i][1]);
        i = (i + 1) % notes.length;
        timer = setTimeout(next, notes[i][1] * 1000 + 60);
      })();
    }
    function unlock() {
      if (userMuted || !isPlaying) return;
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume().then(startMelody);
      else startMelody();
    }
    ["click", "touchstart", "scroll"].forEach(e => document.addEventListener(e, unlock, { once: true, passive: true }));
    musicBtn.onclick = (e) => {
      e.stopPropagation();
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      isPlaying = !isPlaying;
      userMuted = !isPlaying;
      musicIcon.textContent = isPlaying ? "🔔" : "🔕";
      if (isPlaying) { audioCtx.resume().then(startMelody); } else { clearTimeout(timer); started = false; }
    };
    const HOME_LANGS = {
        hy: { all: "Բոլորը", apartment: "Բնակարաններ", house: "Առանձնատներ", rent: "Վարձակալություն", commercial: "Կոմերցիոն", cta: "Կապ մեզ հետ", rooms: "Սենյակներ", maxPrice: "Առավելագույն գին ($)", reset: "Մաքրել" },
        ru: { all: "Все", apartment: "Квартиры", house: "Частные дома", rent: "Аренда", commercial: "Коммерческая", cta: "Связаться", rooms: "Комнаты", maxPrice: "Макс. цена ($)", reset: "Сбросить" },
        en: { all: "All", apartment: "Apartments", house: "Houses", rent: "For Rent", commercial: "Commercial", cta: "Contact Us", rooms: "Rooms", maxPrice: "Max Price ($)", reset: "Reset" }
      };
    
      function applyHomeLang(lang) {
        localStorage.setItem("gavar_lang", lang);
        const t = HOME_LANGS[lang] || HOME_LANGS.hy;
        document.querySelectorAll(".nav-pill").forEach(btn => {
          const cat = btn.getAttribute("data-cat");
          if (t[cat]) btn.textContent = t[cat];
        });
        const cta = document.querySelector(".header-cta");
        if (cta) cta.textContent = t.cta;
        if (resetBtn) resetBtn.textContent = t.reset;
        document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-lang") === lang));
      }
    
      document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => applyHomeLang(btn.getAttribute("data-lang")));
      });
      applyHomeLang(localStorage.getItem("gavar_lang") || "hy");
  });