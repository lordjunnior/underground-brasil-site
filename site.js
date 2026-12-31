(() => {
  "use strict";

  const CARS = [
    {
      id: "marea",
      brand: "fiat",
      brandLabel: "FIAT",
      shortName: "MAREA TURBO",
      model: "MAREA WEEKEND TURBO 2.0 20V",
      buildTag: "FIAT MAREA WEEKEND TURBO · FMIC + SPLITTER CARBONO + COILOVERS",
      heroScene: "assets/cars/gearhead_marea.webp",
      cardImg: "assets/cars/card_marea.webp",
      zero100: "4,2s",
      vmax: "295",
      torqueKgfm: "68 KGFM",
      powerCv: "650",
      rpm: "7.800",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "2.0 20V TURBO FORJADO",
      mass: "1.310 KG",
      kit: "STAGE ARRANCADA",
      tags: ["turbo"],
      lore: "A perua sleeper 5 cilindros preparada de rua com intercooler frontal exposto, mangueiras de silicone azul, splitter em carbono com tirantes, pinos de capô, rodas 10 raios grafite e pinças Brembo."
    },
    {
      id: "vectra",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "VECTRA B",
      model: "VECTRA B 2.2 16V TURBO",
      buildTag: "CHEVROLET VECTRA B · BBS LM TALA LARGA + FMIC + SPLITTER CARBONO",
      heroScene: "assets/cars/gearhead_vectra.webp",
      cardImg: "assets/cars/card_vectra.webp",
      zero100: "4,6s",
      vmax: "278",
      torqueKgfm: "56 KGFM",
      powerCv: "510",
      rpm: "7.200",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "2.2 16V TURBO FORJADO",
      mass: "1.335 KG",
      kit: "STAGE TURBO",
      tags: ["street", "turbo"],
      lore: "Vectra B CD 2.2 16V montado no padrão gearhead: intercooler frontal exposto, splitter de carbono, faróis fumê, BBS LM deep-dish com freios Brembo e suspensão articulada."
    },
    {
      id: "gol",
      brand: "volkswagen",
      brandLabel: "VOLKSWAGEN",
      shortName: "GOL GTi G2",
      model: "GOL GTi G2 AP 1.8 TURBO",
      buildTag: "VOLKSWAGEN GOL GTi G2 · AP 1.8 FORJADO + TE37 BRONZE + BOV HKS",
      heroScene: "assets/cars/gearhead_gol.webp",
      cardImg: "assets/cars/card_gol.webp",
      zero100: "4,1s",
      vmax: "274",
      torqueKgfm: "60 KGFM",
      powerCv: "540",
      rpm: "7.500",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "AP 1.8 FORJADO TURBO",
      mass: "1.000 KG",
      kit: "AP TURBO BOV",
      tags: ["street", "turbo"],
      lore: "Apenas 1.000 kg no asfalto molhado com intercooler frontal gigante, splitter em carbono, TE37 bronze, freios Brembo e quatro opções de válvula de alívio (HKS, TiAL, DV e sem válvula)."
    },
    {
      id: "omega",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "OMEGA 4.1",
      model: "OMEGA CD 4.1 TURBO",
      buildTag: "CHEVROLET OMEGA CD 4.1 · 6 CILINDROS TURBO TRAÇÃO TRASEIRA",
      heroScene: "assets/cars/gearhead_omega.webp",
      cardImg: "assets/cars/card_omega.webp",
      zero100: "4,0s",
      vmax: "292",
      torqueKgfm: "78 KGFM",
      powerCv: "620",
      rpm: "6.500",
      drive: "RWD",
      driveLabel: "TRASEIRA RWD",
      engine: "4.1 6 CILINDROS TURBO",
      mass: "1.440 KG",
      kit: "BLOCANTE + TURBO",
      tags: ["street"],
      lore: "O executivo preto espelhado de tração traseira com intercooler frontal, pinos de capô, diferencial blocante e 78 kgfm de torque bruto de seis cilindros em linha."
    },
    {
      id: "astra",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "ASTRA 2.0",
      model: "ASTRA G 2.0 16V TURBO",
      buildTag: "CHEVROLET ASTRA G · ESCAPE LATERAL + FMIC + CARRO DO RATO",
      heroScene: "assets/cars/gearhead_astra.webp",
      cardImg: "assets/cars/card_astra.webp",
      zero100: "4,5s",
      vmax: "276",
      torqueKgfm: "55 KGFM",
      powerCv: "490",
      rpm: "7.200",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "2.0 16V TURBO",
      mass: "1.190 KG",
      kit: "TURBO RATO",
      tags: ["street", "turbo"],
      lore: "O hatch preparado do Rato com escapamento lateral, intercooler frontal exposto, splitter de carbono, suspensão articulada e resposta imediata nos 800 metros."
    },
    {
      id: "civic",
      brand: "honda",
      brandLabel: "HONDA",
      shortName: "CIVIC 1.6",
      model: "CIVIC EX 1.6 16V TURBO",
      buildTag: "HONDA CIVIC EK · CAPÔ CARBONO + TE37 BRONZE + VTEC TURBO",
      heroScene: "assets/cars/gearhead_civic.webp",
      cardImg: "assets/cars/card_civic.webp",
      zero100: "4,7s",
      vmax: "270",
      torqueKgfm: "46 KGFM",
      powerCv: "450",
      rpm: "8.400",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "1.6 16V VTEC TURBO",
      mass: "1.120 KG",
      kit: "TURBO ALTA",
      tags: ["street", "turbo"],
      lore: "Civic EK montado no padrão JDM/Brasil: capô ventilado em fibra de carbono, intercooler frontal gigante, TE37 bronze, freios Brembo e corte lá em cima nos 8.400 RPM."
    }
  ];

  // Preload all 6 4K gearhead scenes so switching is instantaneous
  CARS.forEach((c) => { const pre = new Image(); pre.src = c.heroScene; });

  let heroIndex = 0;
  let activeBrand = "all";
  let activeDrive = "all";
  let activeTag = "all";
  let modalCarId = null;
  let autoTimer = null;
  let heroHovered = false;

  const navbar = document.getElementById("navbar");
  const heroSection = document.getElementById("showroom");
  const heroBgLayer = document.getElementById("hero-bg-layer");
  const heroBgPhoto = document.getElementById("hero-bg-photo");
  const heroCursorLight = document.getElementById("hero-cursor-light");
  const heroTextLayer = document.getElementById("hero-parallax-text");
  const heroBuildTag = document.getElementById("hero-build-tag");
  const modelBtnsWrap = document.getElementById("hero-model-buttons");

  const specZero100 = document.getElementById("spec-zero100");
  const specVmax = document.getElementById("spec-vmax");
  const specTorque = document.getElementById("spec-torque");
  const specPower = document.getElementById("spec-power");
  const specRpm = document.getElementById("spec-rpm");
  const fleetGrid = document.getElementById("fleet-grid");

  // ==================== MODEL SWITCHER + AUTO SHOWCASE ====================
  function renderModelButtons() {
    modelBtnsWrap.innerHTML = "";
    CARS.forEach((car, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "model-chip" + (idx === heroIndex ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === heroIndex));
      btn.innerHTML = `${String(idx + 1).padStart(2, "0")} ${car.shortName}<span class="chip-progress"></span>`;
      btn.addEventListener("click", () => selectHeroCar(idx));
      modelBtnsWrap.appendChild(btn);
    });
  }

  function resetAutoCycle() {
    if (autoTimer) window.clearInterval(autoTimer);
    autoTimer = window.setInterval(() => {
      const modalOpen = !document.getElementById("game-modal").hidden ||
        !document.getElementById("car-modal").hidden ||
        !document.getElementById("lightbox-modal").hidden;
      if (!heroHovered && !modalOpen && window.scrollY < 500) {
        selectHeroCar(heroIndex + 1);
      }
    }, 7000);
  }

  function selectHeroCar(index, instant = false) {
    heroIndex = (index + CARS.length) % CARS.length;
    const car = CARS[heroIndex];

    const applyData = () => {
      heroBuildTag.textContent = car.buildTag;
      specZero100.textContent = car.zero100;
      specVmax.textContent = car.vmax;
      specTorque.textContent = car.torqueKgfm;
      specPower.textContent = car.powerCv;
      specRpm.textContent = car.rpm;
      heroBgPhoto.src = car.heroScene;
      heroBgPhoto.alt = `${car.brandLabel} ${car.model} preparado na pista molhada`;
      renderModelButtons();
    };

    if (instant) {
      applyData();
      resetAutoCycle();
      return;
    }

    heroBgPhoto.classList.add("is-fading");
    window.setTimeout(() => {
      applyData();
      requestAnimationFrame(() => heroBgPhoto.classList.remove("is-fading"));
    }, 140);
    resetAutoCycle();
  }

  document.getElementById("hero-prev").addEventListener("click", () => selectHeroCar(heroIndex - 1));
  document.getElementById("hero-next").addEventListener("click", () => selectHeroCar(heroIndex + 1));

  const switcherEl = document.querySelector(".hero-switcher");
  switcherEl.addEventListener("pointerenter", () => { heroHovered = true; heroSection.classList.add("is-paused"); });
  switcherEl.addEventListener("pointerleave", () => { heroHovered = false; heroSection.classList.remove("is-paused"); });

  // ==================== SMOOTH 60FPS MOUSE + SCROLL PARALLAX ====================
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let targetX = 0, targetY = 0;
  let curX = 0, curY = 0;
  let curScroll = 0;

  if (!prefersReduced) {
    heroSection.addEventListener("pointermove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      targetX = (px - 0.5) * 2;
      targetY = (py - 0.5) * 2;
      heroCursorLight.style.background = `radial-gradient(660px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(243, 108, 29, 0.2), transparent 62%)`;
    });

    heroSection.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    });

    function animateParallax() {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      const sy = window.scrollY;
      curScroll += (sy - curScroll) * 0.14;

      const sClamp = Math.min(curScroll, 900);
      heroBgLayer.style.transform = `translate3d(${(-curX * 22).toFixed(1)}px, ${(-curY * 14 + sClamp * 0.2).toFixed(1)}px, 0) scale(${(1.045 + sClamp * 0.00018).toFixed(4)})`;
      heroTextLayer.style.transform = `translate3d(${(curX * 14).toFixed(1)}px, ${(curY * 10 + sClamp * 0.1).toFixed(1)}px, 0)`;

      requestAnimationFrame(animateParallax);
    }
    requestAnimationFrame(animateParallax);
  }

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  }, { passive: true });

  let touchX = 0;
  heroSection.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  heroSection.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) selectHeroCar(heroIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  window.addEventListener("keydown", (e) => {
    const anyModal = !document.getElementById("game-modal").hidden ||
      !document.getElementById("car-modal").hidden ||
      !document.getElementById("lightbox-modal").hidden;
    if (e.key === "Escape") {
      closeGameModal();
      closeCarModal();
      closeLightbox();
      return;
    }
    if (anyModal) return;
    if (e.key === "ArrowRight") selectHeroCar(heroIndex + 1);
    if (e.key === "ArrowLeft") selectHeroCar(heroIndex - 1);
  });

  // ==================== CATALOG RENDER & FILTERS ====================
  function renderFleet() {
    const filtered = CARS.filter((c) => {
      if (activeBrand !== "all" && c.brand !== activeBrand) return false;
      if (activeDrive !== "all" && c.drive !== activeDrive) return false;
      if (activeTag !== "all" && !c.tags.includes(activeTag)) return false;
      return true;
    });

    if (filtered.length === 0) {
      fleetGrid.innerHTML = `
        <div style="grid-column:1/-1;padding:2.6rem;text-align:center;border:1px solid rgba(240,106,29,.35);background:rgba(16,20,28,.8);border-radius:12px;">
          <p style="margin:0 0 1rem;color:#c8d0d8;">O <strong>Mitsubishi Eclipse GSX 1995 (AWD)</strong> é a lenda secreta desbloqueável durante a campanha de Serra Negra.</p>
          <button type="button" class="hero-btn-outline" id="reset-fleet-btn">VER TODOS OS 6 CARROS</button>
        </div>`;
      const rb = document.getElementById("reset-fleet-btn");
      if (rb) rb.addEventListener("click", () => { activeBrand = "all"; activeDrive = "all"; activeTag = "all"; syncFilters(); renderFleet(); });
      return;
    }

    fleetGrid.innerHTML = filtered.map((car) => `
      <article class="showroom-card" data-car-id="${car.id}">
        <div class="showroom-card-inner">
          <div class="showroom-photo-wrap">
            <img src="${car.cardImg}" width="1120" height="672" decoding="async" alt="${car.brandLabel} ${car.model}">
          </div>
          <span class="showroom-brand">${car.brandLabel}</span>
          <h3 class="showroom-model">${car.model}</h3>
          <ul class="showroom-specs">
            <li><strong>Potência / Torque:</strong> ${car.powerCv} CV · ${car.torqueKgfm}</li>
            <li><strong>0-100 / Máx:</strong> ${car.zero100} · ${car.vmax} km/h</li>
            <li><strong>Tração / Corte:</strong> ${car.driveLabel} · ${car.rpm} RPM</li>
          </ul>
          <button type="button" class="showroom-btn" data-open-car="${car.id}">EXPLORAR CARRO</button>
        </div>
      </article>
    `).join("");

    fleetGrid.querySelectorAll("[data-open-car]").forEach((btn) => {
      btn.addEventListener("click", () => openCarModal(btn.dataset.openCar));
    });
  }

  function syncFilters() {
    document.querySelectorAll("#brands-grid .emblem-cell").forEach((b) => b.classList.toggle("is-selected", b.dataset.brand === activeBrand));
    document.querySelectorAll("#drive-grid .emblem-cell").forEach((b) => b.classList.toggle("is-selected", b.dataset.drive === activeDrive));
    document.querySelectorAll("[data-tag]").forEach((p) => p.classList.toggle("is-active", p.dataset.tag === activeTag));
  }

  document.querySelectorAll("[data-brand-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.brandMode;
      document.querySelectorAll("[data-brand-mode]").forEach((b) => {
        const active = b.dataset.brandMode === mode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.getElementById("brands-grid").hidden = mode !== "brands";
      document.getElementById("drive-grid").hidden = mode !== "drive";
    });
  });

  document.querySelectorAll("#brands-grid .emblem-cell").forEach((tile) => {
    tile.addEventListener("click", () => {
      activeBrand = tile.dataset.brand;
      activeDrive = "all";
      syncFilters();
      renderFleet();
      document.getElementById("frota").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("#drive-grid .emblem-cell").forEach((tile) => {
    tile.addEventListener("click", () => {
      activeDrive = tile.dataset.drive;
      activeBrand = "all";
      syncFilters();
      renderFleet();
      document.getElementById("frota").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-tag]").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeTag = pill.dataset.tag;
      syncFilters();
      renderFleet();
    });
  });

  // ==================== GAMEPLAY VIDEO ====================
  const videoCard = document.getElementById("gameplay-video-card");
  const video = document.getElementById("gameplay-video");
  const videoBtn = document.getElementById("video-toggle-btn");

  function toggleVideo() {
    if (video.paused) {
      video.play().then(() => videoCard.classList.add("is-playing")).catch(() => {});
    } else {
      video.pause();
      videoCard.classList.remove("is-playing");
    }
  }
  videoBtn.addEventListener("click", toggleVideo);
  video.addEventListener("click", toggleVideo);

  // ==================== LIVE GODOT WEB GAME MODAL ====================
  const gameModal = document.getElementById("game-modal");
  const godotIframe = document.getElementById("godot-iframe");
  const theaterStage = document.getElementById("theater-stage");

  function openGameModal() {
    if (!video.paused) {
      video.pause();
      videoCard.classList.remove("is-playing");
    }
    gameModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (!godotIframe.getAttribute("src")) {
      godotIframe.setAttribute("src", "jogar/index.html");
    }
    window.setTimeout(() => { try { godotIframe.focus(); } catch (_) {} }, 350);
  }

  function closeGameModal() {
    if (gameModal.hidden) return;
    godotIframe.removeAttribute("src");
    gameModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-launch-web]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openGameModal();
    });
  });

  document.getElementById("theater-close").addEventListener("click", closeGameModal);
  document.getElementById("game-backdrop").addEventListener("click", closeGameModal);
  document.getElementById("theater-reload").addEventListener("click", () => {
    godotIframe.setAttribute("src", "jogar/index.html?t=" + Date.now());
  });
  document.getElementById("theater-fullscreen").addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (theaterStage.requestFullscreen) {
      theaterStage.requestFullscreen().catch(() => {});
    }
  });

  // ==================== CAR DETAIL MODAL ====================
  const carModal = document.getElementById("car-modal");
  function openCarModal(id) {
    const car = CARS.find((c) => c.id === id);
    if (!car) return;
    modalCarId = id;
    document.getElementById("modal-car-img").src = car.heroScene;
    document.getElementById("modal-car-img").alt = `${car.brandLabel} ${car.model}`;
    document.getElementById("modal-car-brand").textContent = car.brandLabel;
    document.getElementById("modal-car-name").textContent = car.model;
    document.getElementById("modal-car-lore").textContent = car.lore;
    document.getElementById("modal-specs-grid").innerHTML = `
      <div class="modal-spec-box"><span>0-100 / VEL. MÁX</span><strong>${car.zero100} · ${car.vmax} KM/H</strong></div>
      <div class="modal-spec-box"><span>POTÊNCIA / TORQUE</span><strong>${car.powerCv} CV · ${car.torqueKgfm}</strong></div>
      <div class="modal-spec-box"><span>TRAÇÃO / CORTE</span><strong>${car.driveLabel} · ${car.rpm} RPM</strong></div>
      <div class="modal-spec-box"><span>PESO / PREPARO</span><strong>${car.mass} · ${car.kit}</strong></div>
    `;
    carModal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeCarModal() {
    if (carModal.hidden) return;
    carModal.hidden = true;
    document.body.style.overflow = "";
  }
  carModal.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeCarModal));
  const modal3dBtn = document.getElementById("modal-3d-btn");
  if (modal3dBtn) {
    modal3dBtn.addEventListener("click", () => {
      const id = modalCarId;
      closeCarModal();
      if (typeof window.openOficina3D === "function") window.openOficina3D(id);
    });
  }
  document.getElementById("modal-hero-btn").addEventListener("click", () => {
    const idx = CARS.findIndex((c) => c.id === modalCarId);
    closeCarModal();
    if (idx >= 0) selectHeroCar(idx);
    document.getElementById("showroom").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("modal-play-btn").addEventListener("click", () => {
    closeCarModal();
    openGameModal();
  });

  // ==================== LIGHTBOX ====================
  const lightbox = document.getElementById("lightbox-modal");
  function openLightbox(src, caption) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-img").alt = caption || "";
    document.getElementById("lightbox-caption").textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }
  lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));
  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => openLightbox(el.dataset.lightbox, el.dataset.caption));
  });

  // Init
  selectHeroCar(0, true);
  renderFleet();
})();
