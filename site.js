(() => {
  "use strict";

  const CARS = [
    {
      id: "marea",
      brand: "fiat",
      brandLabel: "FIAT",
      shortName: "MAREA TURBO",
      model: "MAREA WEEKEND TURBO 2.0 20V",
      buildTag: "FIAT MAREA WEEKEND TURBO · INTERCOOLER FRONTAL & SPLITTER CARBONO",
      fullScene: "assets/cars/hero_scene_marea.webp",
      heroImg: "assets/cars/hero_cutout_marea.webp",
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
      lore: "A perua sleeper 5 cilindros preparada de rua com intercooler frontal exposto, mangueiras de silicone, splitter em carbono, pinos de capô e suspensão coilover. Temida nos 800 metros do Posto Aurora."
    },
    {
      id: "vectra",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "VECTRA B",
      model: "VECTRA B 2.2 16V TURBO",
      buildTag: "CHEVROLET VECTRA B · RODAS BBS & SUSPENSÃO ARTICULADA",
      fullScene: null,
      heroImg: "assets/cars/hero_cutout_vectra.webp",
      cardImg: "assets/cars/card_vectra.webp",
      zero100: "4,9s",
      vmax: "272",
      torqueKgfm: "54 KGFM",
      powerCv: "480",
      rpm: "7.100",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "2.2 16V TURBO",
      mass: "1.335 KG",
      kit: "STAGE TURBO",
      tags: ["street", "turbo"],
      lore: "O Vectra B CD 2.2 16V carrega as marcas de quem dominou a Rua das Oficinas. Suspensão articulada completa, rodas BBS e preparação turbo na Oficina do Davi."
    },
    {
      id: "gol",
      brand: "volkswagen",
      brandLabel: "VOLKSWAGEN",
      shortName: "GOL GTi G2",
      model: "GOL GTi G2 AP 1.8 TURBO",
      buildTag: "VOLKSWAGEN GOL GTi G2 · AP 1.8 FORJADO + BOV HKS",
      fullScene: null,
      heroImg: "assets/cars/hero_cutout_gol.webp",
      cardImg: "assets/cars/card_gol.webp",
      zero100: "4,4s",
      vmax: "268",
      torqueKgfm: "58 KGFM",
      powerCv: "520",
      rpm: "7.400",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "AP 1.8 FORJADO TURBO",
      mass: "1.000 KG",
      kit: "AP TURBO BOV",
      tags: ["street", "turbo"],
      lore: "Apenas 1.000 kg no asfalto úmido com quatro opções reais de válvula de alívio (HKS, TiAL, DV e sem válvula). O primeiro carro da campanha que vira terror nas arrancadas."
    },
    {
      id: "omega",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "OMEGA 4.1",
      model: "OMEGA CD 4.1 TURBO",
      buildTag: "CHEVROLET OMEGA CD 4.1 · SEIS EM LINHA TRAÇÃO TRASEIRA",
      fullScene: null,
      heroImg: "assets/cars/hero_cutout_omega.webp",
      cardImg: "assets/cars/card_omega.webp",
      zero100: "4,5s",
      vmax: "284",
      torqueKgfm: "74 KGFM",
      powerCv: "590",
      rpm: "6.400",
      drive: "RWD",
      driveLabel: "TRASEIRA RWD",
      engine: "4.1 6 CILINDROS TURBO",
      mass: "1.440 KG",
      kit: "BLOCANTE + TURBO",
      tags: ["street"],
      lore: "O executivo brutal de tração traseira com diferencial blocante e torque avassalador de seis cilindros em linha para largadas pesadas no Posto Aurora."
    },
    {
      id: "astra",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "ASTRA 2.0",
      model: "ASTRA G 2.0 16V TURBO",
      buildTag: "CHEVROLET ASTRA G · CARRO DO RATO · STAGE TURBO",
      fullScene: null,
      heroImg: "assets/cars/hero_cutout_astra.webp",
      cardImg: "assets/cars/card_astra.webp",
      zero100: "4,8s",
      vmax: "270",
      torqueKgfm: "52 KGFM",
      powerCv: "460",
      rpm: "7.000",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "2.0 16V TURBO",
      mass: "1.190 KG",
      kit: "TURBO RATO",
      tags: ["street", "turbo"],
      lore: "Com 1.190 kg, relação curta e suspensão totalmente articulada, o Astra G 2.0 16V preparado é a máquina de referência nas disputas lado a lado contra o Rato."
    },
    {
      id: "civic",
      brand: "honda",
      brandLabel: "HONDA",
      shortName: "CIVIC 1.6",
      model: "CIVIC EX 1.6 16V TURBO",
      buildTag: "HONDA CIVIC EK · VTEC TURBO DE ALTA ROTAÇÃO",
      fullScene: null,
      heroImg: "assets/cars/hero_cutout_civic.webp",
      cardImg: "assets/cars/card_civic.webp",
      zero100: "5,0s",
      vmax: "264",
      torqueKgfm: "44 KGFM",
      powerCv: "430",
      rpm: "8.200",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "1.6 16V VTEC TURBO",
      mass: "1.120 KG",
      kit: "TURBO ALTA",
      tags: ["street", "turbo"],
      lore: "Leve, ágil e com o maior limite de giro da frota. Feito para quem domina trocas manuais no limite nas teclas Q e E."
    }
  ];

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
  const heroCarLayer = document.getElementById("hero-parallax-car");
  const heroCutoutZone = document.getElementById("hero-cutout-zone");
  const heroImg = document.getElementById("hero-car-img");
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

      if (car.fullScene) {
        heroSection.classList.add("is-fullscene");
        heroCutoutZone.hidden = true;
        heroBgPhoto.src = car.fullScene;
      } else {
        heroSection.classList.remove("is-fullscene");
        heroBgPhoto.src = "assets/hero-street.webp";
        heroCutoutZone.hidden = false;
        heroImg.src = car.heroImg;
        heroImg.alt = `${car.brandLabel} ${car.model}`;
      }

      renderModelButtons();
    };

    if (instant) {
      applyData();
      resetAutoCycle();
      return;
    }

    heroBgPhoto.classList.add("is-fading");
    heroImg.classList.add("is-switching");
    window.setTimeout(() => {
      applyData();
      requestAnimationFrame(() => {
        heroBgPhoto.classList.remove("is-fading");
        heroImg.classList.remove("is-switching");
      });
    }, 170);
    resetAutoCycle();
  }

  document.getElementById("hero-prev").addEventListener("click", () => selectHeroCar(heroIndex - 1));
  document.getElementById("hero-next").addEventListener("click", () => selectHeroCar(heroIndex + 1));

  const switcherEl = document.querySelector(".hero-switcher");
  switcherEl.addEventListener("pointerenter", () => { heroHovered = true; heroSection.classList.add("is-paused"); });
  switcherEl.addEventListener("pointerleave", () => { heroHovered = false; heroSection.classList.remove("is-paused"); });

  // ==================== SMOOTH 60FPS MOUSE + SCROLL 3D PARALLAX ====================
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
      heroCursorLight.style.background = `radial-gradient(660px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(243, 108, 29, 0.24), transparent 62%)`;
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
      heroBgLayer.style.transform = `translate3d(${(-curX * 18).toFixed(1)}px, ${(-curY * 12 + sClamp * 0.18).toFixed(1)}px, 0) scale(${(1.04 + sClamp * 0.00016).toFixed(4)})`;
      if (!heroCutoutZone.hidden) {
        heroCarLayer.style.transform = `translate3d(${(curX * 28).toFixed(1)}px, ${(curY * 14 + sClamp * 0.08).toFixed(1)}px, 0) rotateY(${(curX * -4.8).toFixed(2)}deg) rotateX(${(curY * 2.8).toFixed(2)}deg)`;
      }
      heroTextLayer.style.transform = `translate3d(${(curX * 10).toFixed(1)}px, ${(curY * 8 + sClamp * 0.1).toFixed(1)}px, 0)`;

      requestAnimationFrame(animateParallax);
    }
    requestAnimationFrame(animateParallax);
  }

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  }, { passive: true });

  // Swipe on mobile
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
            <img src="${car.cardImg}" width="1280" height="720" loading="lazy" alt="${car.brandLabel} ${car.model}">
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
    document.getElementById("modal-car-img").src = car.cardImg;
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
