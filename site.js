(() => {
  "use strict";

  const CARS = [
    {
      id: "vectra",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "VECTRA B",
      model: "VECTRA B 2.2 16V",
      heroImg: "assets/cars/hero_cutout_vectra.webp",
      cardImg: "assets/cars/card_vectra.webp",
      headline: ["FEITO PARA", "AS RUAS.", "NASCIDO EM", "SERRA NEGRA."],
      desc: "Suspensão articulada, rodas BBS e equilíbrio cirúrgico na reta do Posto Aurora. Carros nacionais de 2002 com física real em Godot 4.7.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "MOTOR 2.2 16V",
      torque: "203 N·m",
      rpm: "6.500",
      mass: "1.335 KG",
      kit: "STAGE TURBO",
      tags: ["street", "turbo"],
      lore: "O Vectra B CD 2.2 16V carrega as marcas de quem dominou a Rua das Oficinas. No jogo conta com suspensão articulada completa, farol com refletor e versão preparada com kit turbo."
    },
    {
      id: "gol",
      brand: "volkswagen",
      brandLabel: "VOLKSWAGEN",
      shortName: "GOL GTi G2",
      model: "GOL GTi G2 AP 1.8",
      heroImg: "assets/cars/hero_cutout_gol.webp",
      cardImg: "assets/cars/card_gol.webp",
      headline: ["LEVE NO PESO.", "BRUTAL NO", "CARACOL.", "CLÁSSICO AP."],
      desc: "Apenas 1.000 kg no asfalto úmido. O seu primeiro carro na campanha começa na Oficina do Davi e vira terror nas arrancadas de 800 m.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "MOTOR AP 1.8",
      torque: "160+ N·m",
      rpm: "6.800",
      mass: "1.000 KG",
      kit: "AP TURBO BOV",
      tags: ["street", "turbo"],
      lore: "O hatch que abre a campanha em Serra Negra. Com apenas uma tonelada e quatro opções de válvula de alívio (HKS, TiAL, DV e sem válvula), é a escola de preparação da Oficina do Davi."
    },
    {
      id: "marea",
      brand: "fiat",
      brandLabel: "FIAT",
      shortName: "MAREA TURBO",
      model: "MAREA TURBO 2.0 20V",
      heroImg: "assets/cars/hero_cutout_marea.webp",
      cardImg: "assets/cars/card_marea.webp",
      headline: ["CINCO", "CILINDROS.", "RESPEITO NA", "RETA FINAL."],
      desc: "A perua sleeper do Nando cresce no final dos 800 metros com o famoso 2.0 20V turbo de cinco cilindros girando até 7.000 RPM.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "2.0 20V TURBO",
      torque: "192+ N·m",
      rpm: "7.000",
      mass: "1.310 KG",
      kit: "ARRANCADA",
      tags: ["turbo"],
      lore: "A Fiat Marea Weekend Turbo 2.0 20V é temida nas retas longas. Tem torque steer real no volante e modo preparação de arrancada que transforma o carro em míssil nos 800 metros."
    },
    {
      id: "omega",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "OMEGA 4.1",
      model: "OMEGA CD 4.1",
      heroImg: "assets/cars/hero_cutout_omega.webp",
      cardImg: "assets/cars/card_omega.webp",
      headline: ["SEIS EM LINHA.", "TRAÇÃO", "TRASEIRA.", "SEM PERDÃO."],
      desc: "O carro do Baiano arranca forte com 285 N·m de torque em baixa e diferencial blocante. O único tração traseira da frota principal.",
      drive: "RWD",
      driveLabel: "TRASEIRA RWD",
      engine: "4.1 SEIS EM LINHA",
      torque: "285 N·m",
      rpm: "5.800",
      mass: "1.440 KG",
      kit: "BLOCANTE",
      tags: ["street"],
      lore: "Conhecido nas ruas como o executivo brutal, o Omega CD 4.1 combina distribuição de peso equilibrada, diferencial blocante e 285 N·m de torque em baixa para largadas pesadas."
    },
    {
      id: "astra",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      shortName: "ASTRA 2.0",
      model: "ASTRA G 2.0 16V",
      heroImg: "assets/cars/hero_cutout_astra.webp",
      cardImg: "assets/cars/card_astra.webp",
      headline: ["FECHANDO O", "ESPAÇO.", "O RIVAL DO", "POSTO AURORA."],
      desc: "O hatch 2.0 16V que o Rato usa nas arrancadas. Suspensão articulada, relação curta e resposta imediata no turbo.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "MOTOR 2.0 16V",
      torque: "188 N·m",
      rpm: "6.500",
      mass: "1.190 KG",
      kit: "TURBO RATO",
      tags: ["street", "turbo"],
      lore: "Com 1.190 kg, relação de marchas curta e suspensão totalmente articulada no padrão do Vectra, o Astra G 2.0 16V é o carro de referência nas disputas lado a lado contra o Rato."
    },
    {
      id: "civic",
      brand: "honda",
      brandLabel: "HONDA",
      shortName: "CIVIC 1.6",
      model: "CIVIC EX 1.6 16V",
      heroImg: "assets/cars/hero_cutout_civic.webp",
      cardImg: "assets/cars/card_civic.webp",
      headline: ["GIRO ALTO.", "PRECISÃO", "EM CADA", "MARCHA."],
      desc: "O sedan japonês do Tico gira até 7.200 RPM com baixíssima inércia de motor e 1.120 kg — feito para quem domina Q e E no limite.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "1.6 16V VTEC",
      torque: "146 N·m",
      rpm: "7.200",
      mass: "1.120 KG",
      kit: "TURBO ALTA",
      tags: ["street", "turbo"],
      lore: "Com o maior limite de giro da frota original (7.200 RPM, teto em 7.800) e apenas 1.120 kg, o Civic EX 1999 recompensa quem domina o tempo exato de troca manual nas teclas Q e E."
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
  const heroCursorLight = document.getElementById("hero-cursor-light");
  const heroTextLayer = document.getElementById("hero-parallax-text");
  const heroCarLayer = document.getElementById("hero-parallax-car");

  const heroBrandLine = document.getElementById("hero-brand-line");
  const heroHeadline = document.getElementById("hero-headline");
  const heroDesc = document.getElementById("hero-desc");
  const heroImg = document.getElementById("hero-car-img");
  const modelBtnsWrap = document.getElementById("hero-model-buttons");

  const specDrive = document.getElementById("spec-drive");
  const specDriveSub = document.getElementById("spec-drive-sub");
  const specTorque = document.getElementById("spec-torque");
  const specEngine = document.getElementById("spec-engine");
  const specRpm = document.getElementById("spec-rpm");
  const specMass = document.getElementById("spec-mass");
  const specKit = document.getElementById("spec-kit");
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
    }, 6000);
  }

  function selectHeroCar(index, instant = false) {
    heroIndex = (index + CARS.length) % CARS.length;
    const car = CARS[heroIndex];

    const applyData = () => {
      heroBrandLine.textContent = `${car.brandLabel} · ${car.model}`;
      heroHeadline.innerHTML = `${car.headline[0]}<br><em>${car.headline[1]}</em><br>${car.headline[2]}<br><em>${car.headline[3]}</em>`;
      heroDesc.textContent = car.desc;

      heroImg.src = car.heroImg;
      heroImg.alt = `${car.brandLabel} ${car.model}`;

      specDrive.textContent = car.drive;
      specDriveSub.textContent = car.drive === "RWD" ? "TRAÇÃO TRASEIRA" : "TRAÇÃO DIANTEIRA";
      specTorque.textContent = car.torque;
      specEngine.textContent = car.engine;
      specRpm.textContent = car.rpm;
      specMass.textContent = car.mass;
      specKit.textContent = car.kit;

      renderModelButtons();
    };

    if (instant) {
      applyData();
      resetAutoCycle();
      return;
    }

    heroImg.classList.add("is-switching");
    window.setTimeout(() => {
      applyData();
      requestAnimationFrame(() => heroImg.classList.remove("is-switching"));
    }, 170);
    resetAutoCycle();
  }

  document.getElementById("hero-prev").addEventListener("click", () => selectHeroCar(heroIndex - 1));
  document.getElementById("hero-next").addEventListener("click", () => selectHeroCar(heroIndex + 1));

  // Pause auto-cycle timer cleanly while user hovers buttons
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
      targetX = (px - 0.5) * 2; // -1 .. 1
      targetY = (py - 0.5) * 2;
      heroCursorLight.style.background = `radial-gradient(640px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(228, 163, 83, 0.28), transparent 64%)`;
    });

    heroSection.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    });

    function animateParallax() {
      curX += (targetX - curX) * 0.085;
      curY += (targetY - curY) * 0.085;
      const sy = window.scrollY;
      curScroll += (sy - curScroll) * 0.14;

      const sClamp = Math.min(curScroll, 900);
      // Background street moves opposite to mouse + slow scroll zoom/drift
      heroBgLayer.style.transform = `translate3d(${(-curX * 22).toFixed(1)}px, ${(-curY * 14 + sClamp * 0.22).toFixed(1)}px, 0) scale(${(1.06 + sClamp * 0.00018).toFixed(4)})`;
      // Foreground 4K car shifts strongly with subtle 3D perspective tilt + scroll glide
      heroCarLayer.style.transform = `translate3d(${(curX * 32).toFixed(1)}px, ${(curY * 16 + sClamp * 0.08).toFixed(1)}px, 0) rotateY(${(curX * -5.5).toFixed(2)}deg) rotateX(${(curY * 3.2).toFixed(2)}deg) scale(${(1 + sClamp * 0.0001).toFixed(4)})`;
      // Left headline floats independently
      heroTextLayer.style.transform = `translate3d(${(-curX * 10).toFixed(1)}px, ${(-curY * 8 + sClamp * 0.12).toFixed(1)}px, 0)`;

      requestAnimationFrame(animateParallax);
    }
    requestAnimationFrame(animateParallax);
  }

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
  }, { passive: true });

  // Swipe support on mobile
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
        <div style="grid-column:1/-1;padding:2.6rem;text-align:center;border:1px solid rgba(228,163,83,.35);background:rgba(16,20,28,.8);border-radius:12px;">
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
            <li><strong>Motor:</strong> ${car.engine} · ${car.torque}</li>
            <li><strong>Tração:</strong> ${car.driveLabel}</li>
            <li><strong>Peso / Corte:</strong> ${car.mass} · ${car.rpm} RPM</li>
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
      <div class="modal-spec-box"><span>TRAÇÃO</span><strong>${car.driveLabel}</strong></div>
      <div class="modal-spec-box"><span>MOTOR &amp; TORQUE</span><strong>${car.engine} · ${car.torque}</strong></div>
      <div class="modal-spec-box"><span>CORTE DE GIRO</span><strong>${car.rpm} RPM</strong></div>
      <div class="modal-spec-box"><span>PESO / OFICINA</span><strong>${car.mass} · ${car.kit}</strong></div>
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
