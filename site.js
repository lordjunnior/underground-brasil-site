(() => {
  "use strict";

  const CARS = [
    {
      id: "vectra",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      model: "VECTRA B 2.2 16V",
      heroTitle: "VECTRA B",
      railTag: "2.2 16V",
      heroImg: "assets/cars/hero_vectra.webp",
      heroMode: "topdown",
      cardImg: "assets/cars/card_vectra.webp",
      subtitle: "O Sedan Clássico das Noites de Serra Negra",
      desc: "Suspensão articulada, rodas BBS e equilíbrio cirúrgico na reta do Posto Aurora. Um dos ícones de 2002 na Rua das Oficinas.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "MOTOR 2.2 16V",
      torque: "203 N·m",
      rpm: "6.500 RPM",
      mass: "1.335 KG",
      kit: "STAGE TURBO",
      badge: "CARRO DE CAPA",
      tags: ["street", "turbo"],
      lore: "O Vectra B CD 2.2 16V carrega as marcas de quem dominou a Rua das Oficinas. No jogo conta com suspensão articulada completa, farol com refletor e versão preparada com kit turbo."
    },
    {
      id: "gol",
      brand: "volkswagen",
      brandLabel: "VOLKSWAGEN",
      model: "GOL GTi G2 AP 1.8",
      heroTitle: "GOL GTi G2",
      railTag: "AP 1.8",
      heroImg: "assets/cars/hero_gol.webp",
      heroMode: "topdown",
      cardImg: "assets/cars/card_gol.webp",
      subtitle: "Leve, Ágil e Pronto para Receber Caracol",
      desc: "Apenas 1.000 kg no asfalto úmido. O seu primeiro carro na campanha começa humilde na Oficina do Davi e vira terror nas arrancadas.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "MOTOR AP 1.8",
      torque: "160+ N·m",
      rpm: "6.800 RPM",
      mass: "1.000 KG",
      kit: "AP TURBO BOV",
      badge: "PRIMEIRO CARRO",
      tags: ["street", "turbo"],
      lore: "O hatch que abre a campanha em Serra Negra. Com apenas uma tonelada e quatro opções de válvula de alívio (HKS, TiAL, DV e sem válvula), é a escola de preparação da Oficina do Davi."
    },
    {
      id: "marea",
      brand: "fiat",
      brandLabel: "FIAT",
      model: "MAREA TURBO 2.0 20V",
      heroTitle: "MAREA TURBO",
      railTag: "5 CIL 20V",
      heroImg: "assets/cars/card_marea.webp",
      heroMode: "studio",
      cardImg: "assets/cars/card_marea.webp",
      subtitle: "Cinco Cilindros, Ronco Inconfundível e Fama de Reta",
      desc: "A perua sleeper do Nando cresce no final dos 800 metros com o famoso 2.0 20V turbo de cinco cilindros girando até 7.000 RPM.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "2.0 20V TURBO",
      torque: "192+ N·m",
      rpm: "7.000 RPM",
      mass: "1.310 KG",
      kit: "ARRANCADA",
      badge: "CARRO DO NANDO",
      tags: ["turbo", "legend"],
      lore: "A Fiat Marea Weekend Turbo 2.0 20V é temida nas retas longas. Tem torque steer real no volante e modo preparação de arrancada que transforma o carro em míssil nos 800 metros."
    },
    {
      id: "omega",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      model: "OMEGA CD 4.1",
      heroTitle: "OMEGA 4.1",
      railTag: "6 EM LINHA",
      heroImg: "assets/cars/card_omega.webp",
      heroMode: "studio",
      cardImg: "assets/cars/card_omega.webp",
      subtitle: "Tração Traseira e 285 N·m de Seis em Linha",
      desc: "O carro do Baiano arranca forte e sai de traseira com autoridade. O único tração traseira da frota principal de Serra Negra.",
      drive: "RWD",
      driveLabel: "TRASEIRA RWD",
      engine: "4.1 SEIS EM LINHA",
      torque: "285 N·m",
      rpm: "5.800 RPM",
      mass: "1.440 KG",
      kit: "BLOCANTE + TURBO",
      badge: "TRAÇÃO TRASEIRA",
      tags: ["street", "legend"],
      lore: "Conhecido nas ruas como o executivo brutal, o Omega CD 4.1 combina distribuição de peso equilibrada, diferencial blocante e 285 N·m de torque em baixa para largadas pesadas."
    },
    {
      id: "astra",
      brand: "chevrolet",
      brandLabel: "CHEVROLET",
      model: "ASTRA G 2.0 16V",
      heroTitle: "ASTRA 2.0",
      railTag: "2.0 16V",
      heroImg: "assets/cars/card_astra.webp",
      heroMode: "studio",
      cardImg: "assets/cars/card_astra.webp",
      subtitle: "O Rival Agressivo da Reta do Posto Aurora",
      desc: "O hatch 2.0 16V que o Rato usa para fechar espaço na pista. Suspensão articulada, acerto firme e resposta imediata de turbo.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "MOTOR 2.0 16V",
      torque: "188 N·m",
      rpm: "6.500 RPM",
      mass: "1.190 KG",
      kit: "TURBO DO RATO",
      badge: "CARRO DO RATO",
      tags: ["street", "turbo"],
      lore: "Com 1.190 kg, relação de marchas curta e suspensão totalmente articulada no padrão do Vectra, o Astra G 2.0 16V é o carro de referência nas disputas lado a lado contra o Rato."
    },
    {
      id: "civic",
      brand: "honda",
      brandLabel: "HONDA",
      model: "CIVIC EX 1.6 16V",
      heroTitle: "CIVIC 1.6",
      railTag: "7.200 RPM",
      heroImg: "assets/cars/card_civic.webp",
      heroMode: "studio",
      cardImg: "assets/cars/card_civic.webp",
      subtitle: "Giro Alto, Leveza e Precisão nas Trocas",
      desc: "O sedan japonês do Tico gira até 7.200 RPM com baixíssima inércia de motor e 1.120 kg — feito para quem troca marcha no limite.",
      drive: "FWD",
      driveLabel: "DIANTEIRA FWD",
      engine: "1.6 16V VTEC",
      torque: "146 N·m",
      rpm: "7.200 RPM",
      mass: "1.120 KG",
      kit: "TURBO ALTA",
      badge: "GIRO ALTO",
      tags: ["street", "turbo"],
      lore: "Com o maior limite de giro da frota original (7.200 RPM, teto em 7.800) e apenas 1.120 kg, o Civic EX 1999 recompensa quem domina o tempo exato de troca manual nas teclas Q e E."
    }
  ];

  // State
  let heroIndex = 0;
  let activeBrand = "all";
  let activeDrive = "all";
  let activeTag = "all";
  let wheelLock = false;
  let modalCarId = null;

  // DOM Elements
  const navbar = document.getElementById("navbar");
  const heroFrame = document.getElementById("hero-frame");
  const heroGlow = document.getElementById("hero-glow");
  const heroTitle = document.getElementById("hero-car-title");
  const heroImg = document.getElementById("hero-car-img");
  const heroBrandLabel = document.getElementById("hero-brand-label");
  const heroCounter = document.getElementById("hero-counter");
  const heroRailTag = document.getElementById("hero-rail-tag");
  const heroSubtitle = document.getElementById("hero-subtitle");
  const heroDesc = document.getElementById("hero-desc");
  const heroParallaxTitle = document.getElementById("hero-parallax-title");
  const heroParallaxCar = document.getElementById("hero-parallax-car");

  const specDrive = document.getElementById("spec-drive");
  const specTorque = document.getElementById("spec-torque");
  const specEngine = document.getElementById("spec-engine");
  const specRpm = document.getElementById("spec-rpm");
  const specMass = document.getElementById("spec-mass");
  const specKit = document.getElementById("spec-kit");

  const dotsLeft = document.getElementById("rail-dots-left");
  const dotsRight = document.getElementById("rail-dots-right");
  const fleetGrid = document.getElementById("fleet-grid");

  // Build Hero Smart Selector Dots
  function renderDots() {
    dotsLeft.innerHTML = "";
    dotsRight.innerHTML = "";
    CARS.forEach((car, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rail-dot" + (idx === heroIndex ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === heroIndex));
      btn.setAttribute("aria-label", `Selecionar ${car.model}`);
      btn.title = car.model;
      btn.addEventListener("click", () => selectHeroCar(idx));
      dotsLeft.appendChild(btn);

      const dotR = document.createElement("span");
      dotR.className = "rail-dot" + (idx === heroIndex ? " is-active" : "");
      dotsRight.appendChild(dotR);
    });
  }

  function selectHeroCar(index, instant = false) {
    heroIndex = (index + CARS.length) % CARS.length;
    const car = CARS[heroIndex];

    const applyData = () => {
      heroTitle.textContent = car.heroTitle;
      heroBrandLabel.textContent = car.brandLabel;
      heroCounter.textContent = `${String(heroIndex + 1).padStart(2, "0")} / ${String(CARS.length).padStart(2, "0")}`;
      heroRailTag.textContent = car.railTag;
      heroSubtitle.textContent = car.subtitle;
      heroDesc.textContent = car.desc;

      heroImg.src = car.heroImg;
      heroImg.alt = `${car.brandLabel} ${car.model} em estúdio`;
      heroImg.classList.toggle("is-topdown", car.heroMode === "topdown");
      heroImg.classList.toggle("is-studio", car.heroMode !== "topdown");

      specDrive.textContent = car.driveLabel;
      specTorque.textContent = car.torque;
      specEngine.textContent = car.engine;
      specRpm.textContent = car.rpm;
      specMass.textContent = car.mass;
      specKit.textContent = car.kit;

      renderDots();
    };

    if (instant) {
      applyData();
      return;
    }

    heroImg.classList.add("is-switching");
    heroTitle.classList.add("is-switching");
    window.setTimeout(() => {
      applyData();
      requestAnimationFrame(() => {
        heroImg.classList.remove("is-switching");
        heroTitle.classList.remove("is-switching");
      });
    }, 180);
  }

  // Hero Controls: Prev/Next + Keyboard + Smart Horizontal/Shift Wheel on Stage
  document.getElementById("hero-prev").addEventListener("click", () => selectHeroCar(heroIndex - 1));
  document.getElementById("hero-next").addEventListener("click", () => selectHeroCar(heroIndex + 1));

  // Dial segment highlight click (also cycles car if clicked on outer segments for fun interactivity)
  document.querySelectorAll(".dial-item").forEach((el) => {
    el.addEventListener("click", () => {
      document.querySelectorAll(".dial-item").forEach((d) => d.classList.remove("is-active"));
      el.classList.add("is-active");
    });
  });

  // Mouse Parallax on Hero + Scroll Parallax
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced) {
    heroFrame.addEventListener("pointermove", (e) => {
      const rect = heroFrame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      heroParallaxCar.style.transform = `translate3d(${nx * -18}px, ${ny * -10}px, 0)`;
      heroParallaxTitle.style.transform = `translate3d(${nx * 14}px, ${ny * 8}px, 0)`;
      heroGlow.style.transform = `translateX(calc(-50% + ${nx * 36}px)) translateY(${ny * 18}px)`;
    });

    heroFrame.addEventListener("pointerleave", () => {
      heroParallaxCar.style.transform = "";
      heroParallaxTitle.style.transform = "";
      heroGlow.style.transform = "translateX(-50%)";
    });

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      navbar.classList.toggle("is-scrolled", y > 24);
      if (y < 900) {
        heroParallaxTitle.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
        heroParallaxCar.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
      }
    }, { passive: true });
  } else {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 24);
    }, { passive: true });
  }

  // Smart horizontal wheel / trackpad swipe inside hero showcase
  heroFrame.addEventListener("wheel", (e) => {
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 12;
    if (!horizontal && !e.shiftKey) return;
    e.preventDefault();
    if (wheelLock) return;
    wheelLock = true;
    const dir = (horizontal ? e.deltaX : e.deltaY) > 0 ? 1 : -1;
    selectHeroCar(heroIndex + dir);
    window.setTimeout(() => { wheelLock = false; }, 380);
  }, { passive: false });

  // Touch swipe on Hero Car
  let touchX = 0;
  heroFrame.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  heroFrame.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) selectHeroCar(heroIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    const theaterOpen = !document.getElementById("game-theater").hidden;
    const modalOpen = !document.getElementById("car-modal").hidden || !document.getElementById("lightbox-modal").hidden;
    if (e.key === "Escape") {
      closeCarModal();
      closeLightbox();
      return;
    }
    if (theaterOpen || modalOpen) return;
    if (e.key === "ArrowRight") selectHeroCar(heroIndex + 1);
    if (e.key === "ArrowLeft") selectHeroCar(heroIndex - 1);
  });

  // ==================== FLEET RENDERING & FILTERING ====================
  function renderFleet() {
    const filtered = CARS.filter((c) => {
      if (activeBrand !== "all" && c.brand !== activeBrand) return false;
      if (activeDrive !== "all" && c.drive !== activeDrive) return false;
      if (activeTag !== "all" && !c.tags.includes(activeTag)) return false;
      return true;
    });

    if (filtered.length === 0) {
      fleetGrid.innerHTML = `
        <div style="grid-column:1/-1;padding:2.5rem;text-align:center;border:1px solid var(--line);background:rgba(16,23,34,.6);">
          <p style="margin:0 0 1rem;color:var(--muted);">Nenhum carro na frota principal corresponde a esse filtro (o <strong>Mitsubishi Eclipse GSX 95</strong> é desbloqueado na campanha — veja a seção da Lenda abaixo!).</p>
          <button type="button" class="cta-secondary" id="reset-fleet-btn">MOSTRAR TODOS OS CARROS</button>
        </div>`;
      const resetBtn = document.getElementById("reset-fleet-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeBrand = "all"; activeDrive = "all"; activeTag = "all";
          syncFilterUI();
          renderFleet();
        });
      }
      return;
    }

    fleetGrid.innerHTML = filtered.map((car) => `
      <article class="car-card" data-car-id="${car.id}">
        <div class="car-card-media">
          <img src="${car.cardImg}" width="1280" height="720" loading="lazy" alt="${car.brandLabel} ${car.model} em estúdio">
          <span class="car-card-tag">${car.badge}</span>
        </div>
        <span class="car-card-brand">${car.brandLabel}</span>
        <h3 class="car-card-name">${car.model}</h3>
        <ul class="car-card-specs">
          <li><strong>Motor:</strong> ${car.engine} · ${car.torque}</li>
          <li><strong>Tração:</strong> ${car.driveLabel}</li>
          <li><strong>Peso / Corte:</strong> ${car.mass} · ${car.rpm}</li>
        </ul>
        <button type="button" class="car-card-btn" data-open-car="${car.id}">EXPLORAR CARRO</button>
      </article>
    `).join("");

    fleetGrid.querySelectorAll("[data-open-car]").forEach((btn) => {
      btn.addEventListener("click", () => openCarModal(btn.dataset.openCar));
    });
  }

  function syncFilterUI() {
    document.querySelectorAll("#brands-grid .brand-tile").forEach((b) => {
      b.classList.toggle("is-selected", b.dataset.brand === activeBrand);
    });
    document.querySelectorAll("#drive-grid .brand-tile").forEach((b) => {
      b.classList.toggle("is-selected", b.dataset.drive === activeDrive);
    });
    document.querySelectorAll(".filter-pills .pill-toggle").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.tag === activeTag);
    });
  }

  // Brand / Drive mode switch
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

  // Brand tiles click -> filter + smooth scroll to Fleet (or Legend if Mitsubishi)
  document.querySelectorAll("#brands-grid .brand-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      activeBrand = tile.dataset.brand;
      activeDrive = "all";
      syncFilterUI();
      renderFleet();
      if (activeBrand === "mitsubishi") {
        document.getElementById("lenda-card").scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        document.getElementById("frota").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Drive tiles click
  document.querySelectorAll("#drive-grid .brand-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      activeDrive = tile.dataset.drive;
      activeBrand = "all";
      syncFilterUI();
      renderFleet();
      if (activeDrive === "AWD") {
        document.getElementById("lenda-card").scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        document.getElementById("frota").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Tag filter pills
  document.querySelectorAll(".filter-pills .pill-toggle").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeTag = pill.dataset.tag;
      syncFilterUI();
      renderFleet();
    });
  });

  // ==================== CAR DETAIL MODAL ====================
  const carModal = document.getElementById("car-modal");
  function openCarModal(id) {
    const car = CARS.find((c) => c.id === id);
    if (!car) return;
    modalCarId = id;
    document.getElementById("modal-car-img").src = car.cardImg;
    document.getElementById("modal-car-img").alt = `${car.brandLabel} ${car.model}`;
    document.getElementById("modal-car-badge").textContent = car.badge;
    document.getElementById("modal-car-brand").textContent = car.brandLabel;
    document.getElementById("modal-car-name").textContent = car.model;
    document.getElementById("modal-car-lore").textContent = car.lore;
    document.getElementById("modal-specs-grid").innerHTML = `
      <div class="modal-spec-cell"><span>TRAÇÃO</span><strong>${car.driveLabel}</strong></div>
      <div class="modal-spec-cell"><span>MOTOR & TORQUE</span><strong>${car.engine} · ${car.torque}</strong></div>
      <div class="modal-spec-cell"><span>CORTE DE GIRO</span><strong>${car.rpm}</strong></div>
      <div class="modal-spec-cell"><span>PESO / OFICINA</span><strong>${car.mass} · ${car.kit}</strong></div>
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
    launchWebGame();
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

  // ==================== GAMEPLAY VIDEO PLAYER ====================
  const videoCard = document.getElementById("gameplay-video-card");
  const video = document.getElementById("gameplay-video");
  const videoBtn = document.getElementById("video-toggle-btn");

  function toggleGameplayVideo() {
    if (video.paused) {
      video.play().then(() => videoCard.classList.add("is-playing")).catch(() => {});
    } else {
      video.pause();
      videoCard.classList.remove("is-playing");
    }
  }
  videoBtn.addEventListener("click", toggleGameplayVideo);
  video.addEventListener("click", toggleGameplayVideo);

  // ==================== LIVE GODOT WEB PLAYER ====================
  const gameTheater = document.getElementById("game-theater");
  const godotIframe = document.getElementById("godot-iframe");
  const theaterStage = document.getElementById("theater-stage");

  function launchWebGame() {
    if (!video.paused) {
      video.pause();
      videoCard.classList.remove("is-playing");
    }
    gameTheater.hidden = false;
    if (!godotIframe.getAttribute("src")) {
      godotIframe.setAttribute("src", "jogar/index.html");
    }
    gameTheater.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      try { godotIframe.focus(); } catch (_) {}
    }, 500);
  }

  document.querySelectorAll("[data-launch-web]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      launchWebGame();
    });
  });

  document.getElementById("theater-reload").addEventListener("click", () => {
    godotIframe.setAttribute("src", "jogar/index.html?t=" + Date.now());
  });

  document.getElementById("theater-fullscreen").addEventListener("click", () => {
    const target = theaterStage;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {});
    }
  });

  document.getElementById("theater-close").addEventListener("click", () => {
    godotIframe.removeAttribute("src");
    gameTheater.hidden = true;
  });

  // Init
  selectHeroCar(0, true);
  renderFleet();
})();
