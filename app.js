document.addEventListener("DOMContentLoaded", () => {
  const defaultVideoRate = 4;
  const legacySections = {
    "#top": "#overview",
    "#demos": "#videos",
    "#method": "#how-does-the-system-learn",
    "#method-recon": "#reconstruct-the-scene-from-video",
    "#method-graph": "#imagine-tasks-and-schedule-practice",
    "#method-policy": "#learn-reusable-skills",
    "#library": "#consolidate-experience-and-commit-skills",
    "#baselines": "#performance-comparison",
    "#bl-stage": "#quantitative-comparison",
    "#baseline-example": "#qualitative-comparison",
    "#real-world": "#real-world-transfer"
  };
  function redirectLegacySection() {
    const section = legacySections[location.hash];
    if (!section) return;
    history.replaceState(history.state, "", section);
    requestAnimationFrame(() => document.getElementById(section.slice(1))?.scrollIntoView({ behavior: "instant" }));
  }
  redirectLegacySection();
  window.addEventListener("hashchange", redirectLegacySection);

  const main = document.getElementById("overview");
  const initialAnchor = location.hash;
  const initialNavigation = new AbortController();
  const initialTarget = document.getElementById(initialAnchor.slice(1));
  if (initialTarget) {
    let alignmentTimer;
    let pageLoaded = false;
    const align = () => {
      if (location.hash === initialAnchor) {
        initialTarget.scrollIntoView({ behavior: "instant" });
      }
      if (pageLoaded) {
        clearTimeout(alignmentTimer);
        alignmentTimer = setTimeout(() => initialNavigation.abort(), 1500);
      }
    };
    const observer = new ResizeObserver(align);
    observer.observe(main);
    initialNavigation.signal.addEventListener("abort", () => {
      clearTimeout(alignmentTimer);
      observer.disconnect();
    }, { once: true });
    const options = { passive: true, signal: initialNavigation.signal };
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown", "hashchange"]) {
      window.addEventListener(event, () => initialNavigation.abort(), options);
    }
    window.addEventListener("load", async () => {
      await document.fonts?.ready;
      if (initialNavigation.signal.aborted) return;
      pageLoaded = true;
      align();
    }, { once: true, signal: initialNavigation.signal });
  } else {
    initialNavigation.abort();
  }

  const nav = document.querySelector(".nav");
  const mainSections = Array.from(main.querySelectorAll(":scope > section"));
  let sectionScrollTimer;
  window.addEventListener("scroll", () => {
    clearTimeout(sectionScrollTimer);
    sectionScrollTimer = setTimeout(() => {
      if (!initialNavigation.signal.aborted) return;
      const readingLine = Math.max(76, nav.getBoundingClientRect().bottom) + 1;
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? mainSections.at(-1)
        : mainSections.findLast((section) => section.getBoundingClientRect().top <= readingLine) || mainSections[0];
      const linkedTarget = document.getElementById(location.hash.slice(1));
      const anchor = `#${current.id || main.id}`;
      // Preserve an explicit deep link while its parent section is in view.
      if (location.hash !== anchor && !current.contains(linkedTarget)) {
        history.replaceState(history.state, "", anchor);
      }
    }, 150);
  }, { passive: true });

  const SCENES = {
    "ws001": [
      {
        "title": "Clear the writing area",
        "video": "assets/demos/ws001_demo.mp4?v=variants-023de0fb05b0",
        "timeline": "assets/demos/ws001_timeline.json?v=variants-023de0fb05b0",
        "prompt": "Clear the front of the desk—hang the headphones on the stand, drop the tape rolls and eraser into the mug, tuck the mouse inside the drawer, and straighten the keyboard by the monitor.",
        "variant": "Shapes"
      },
      {
        "title": "Set up a left-handed workspace",
        "video": "assets/demos/ws001/set-up-left-hand-workspace.mp4?v=variants-cdf80bdb86a5",
        "timeline": "assets/demos/ws001/set-up-left-hand-workspace.json?v=variants-cdf80bdb86a5",
        "prompt": "Place the mouse on the desk to the left of the keyboard for left-handed use. Put the eraser in the drawer and leave it closed. Stack all three tape rolls together on the desk in front of the drawer, put the mug on top of the drawer unit, hang the headphones on the stand, and straighten the keyboard.",
        "variant": "Original"
      },
      {
        "title": "Set up a right-handed workspace",
        "video": "assets/demos/ws001/set-up-right-hand-workspace.mp4?v=variants-34770eabbdc2",
        "timeline": "assets/demos/ws001/set-up-right-hand-workspace.json?v=variants-34770eabbdc2",
        "prompt": "Put all the tape rolls and the eraser in the drawer and leave it closed. Hang the headphones on the stand, straighten the keyboard, and place the mouse on the desk to the right of the keyboard for right-handed use.",
        "variant": "Relayout"
      }
    ],
    "cd001": [
      {
        "title": "Clear the tabletop",
        "video": "assets/demos/cd001_demo.mp4?v=variants-626d4437b722",
        "timeline": "assets/demos/cd001_timeline.json?v=variants-626d4437b722",
        "prompt": "Tidy up the tabletop—store the wine bottle inside the cabinet, move the spice jar onto the top, hang the smartwatch on the rack, and put the remaining small items away in the drawers.",
        "variant": "Shapes"
      },
      {
        "title": "Sort items into drawers",
        "video": "assets/demos/cd001/sort-into-drawers.mp4?v=variants-77a92fc37b87",
        "timeline": "assets/demos/cd001/sort-into-drawers.json?v=variants-77a92fc37b87",
        "prompt": "Put all the tape rolls and the eraser in the lower magenta drawer and all the toys in the upper purple drawer. Leave both drawers closed.",
        "variant": "Original"
      },
      {
        "title": "Hang and sort items",
        "video": "assets/demos/cd001/hang-and-sort.mp4?v=variants-67fb275ea4c1",
        "timeline": "assets/demos/cd001/hang-and-sort.json?v=variants-67fb275ea4c1",
        "prompt": "Hang both watches on the rack. Put the eraser in the lower magenta drawer and close it. Put all the toys in the upper purple drawer and close it. Stack all three tape rolls together on the tabletop in front of the drawer unit.",
        "variant": "Relayout"
      }
    ],
    "ts001": [
      {
        "title": "Arrange a row of stacks",
        "video": "assets/demos/ts001_demo.mp4?v=variants-ca2d7b9985be",
        "timeline": "assets/demos/ts001_timeline.json?v=variants-ca2d7b9985be",
        "prompt": "Tidy up the dishes by stacking containers of the same type together and lining the stacks up in a single neat row.",
        "variant": "Original"
      },
      {
        "title": "Put toys in the basket",
        "video": "assets/demos/ts001/basket-toys.mp4?v=variants-eeb08e1c2797",
        "timeline": "assets/demos/ts001/basket-toys.json?v=variants-eeb08e1c2797",
        "prompt": "Put all the toys in the basket.",
        "variant": "Relayout"
      },
      {
        "title": "Sort toys by type",
        "video": "assets/demos/ts001/sort-toy-types.mp4?v=variants-448306e81e42",
        "timeline": "assets/demos/ts001/sort-toy-types.json?v=variants-448306e81e42",
        "prompt": "Sort all the toys into containers by toy type, using the same style of container for toys of the same type. Count the basket as a container style.",
        "variant": "Shapes"
      }
    ],
    "dw001": [
      {
        "title": "Start the fryer and store dishes",
        "video": "assets/demos/dw001_demo.mp4?v=variants-0a1ac27906b9",
        "timeline": "assets/demos/dw001_timeline.json?v=variants-0a1ac27906b9",
        "prompt": "Bake the egg tarts and clear the counter—load both tarts into the air fryer and turn the timer knob, stand the plates upright on the upper dish rack, and tuck all the bowls into the lower tray.",
        "variant": "Original"
      },
      {
        "title": "Stack dishes and serve tarts",
        "video": "assets/demos/dw001/stack-dishes-and-serve-tarts.mp4?v=variants-138baa12e046",
        "timeline": "assets/demos/dw001/stack-dishes-and-serve-tarts.json?v=variants-138baa12e046",
        "prompt": "Stack all three bowls in front of the air fryer, and slide the lower tray of the dish rack back in after taking out its bowl. Stack all three plates in front of the dish rack. Put one egg tart in a bowl and the other on a plate.",
        "variant": "Relayout"
      },
      {
        "title": "Serve tarts in bowls",
        "video": "assets/demos/dw001/serve-tarts-in-bowls.mp4?v=variants-69f8415796d8",
        "timeline": "assets/demos/dw001/serve-tarts-in-bowls.json?v=variants-69f8415796d8",
        "prompt": "Pull out the lower tray of the dish rack, move the bowl from the tray to the countertop in front of the air fryer, and slide the tray back in. Arrange all three plates on the countertop without overlapping, place one bowl on each plate, and put the two egg tarts in different bowls.",
        "variant": "Shapes"
      }
    ]
  };

  if ("IntersectionObserver" in window) {
    const practiceGraph = document.querySelector(".hg-practice-graph");
    const practiceReplay = document.querySelector(".hg-practice-replay");
    const heroAnimationObserver = new IntersectionObserver((entries, observer) => {
      for (const {target, intersectionRatio} of entries) {
        if (intersectionRatio >= 0.6) {
          target.classList.add("is-animating");
          observer.unobserve(target);
        }
      }
    }, { threshold: 0.6 });
    document.querySelectorAll(".hg-practice-figure, .hg-practice-graph")
      .forEach(figure => heroAnimationObserver.observe(figure));

    if (practiceGraph && practiceReplay) {
      practiceReplay.hidden = false;
      practiceReplay.addEventListener("click", () => {
        heroAnimationObserver.unobserve(practiceGraph);
        practiceGraph.classList.remove("is-animating");
        practiceGraph.getBoundingClientRect();
        practiceGraph.classList.add("is-animating");
      });
    }
  }

  const policyPreview = document.querySelector(".hg-policy-code");
  if (policyPreview && "IntersectionObserver" in window) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId;
    let lastFrame;
    let position = 0;
    let returning = false;
    let completed = false;

    function scrollPolicy(now) {
      const elapsed = lastFrame === undefined ? 0 : Math.min(now - lastFrame, 50);
      lastFrame = now;
      const bottom = policyPreview.scrollHeight - policyPreview.clientHeight;

      if (reducedMotion.matches || policyPreview.matches(":hover, :focus-within")) {
        position = policyPreview.scrollTop;
      } else if (bottom > 0) {
        if (returning) {
          position = Math.max(0, position - elapsed * 0.022);
          if (position === 0) {
            policyPreview.scrollTop = 0;
            completed = true;
            policyObserver.disconnect();
            return;
          }
        } else {
          position = Math.min(bottom, position + elapsed * 0.022);
          if (position === bottom) returning = true;
        }
        policyPreview.scrollTop = position;
      }
      frameId = requestAnimationFrame(scrollPolicy);
    }

    const policyObserver = new IntersectionObserver(([entry]) => {
      if (completed) return;
      cancelAnimationFrame(frameId);
      lastFrame = undefined;
      position = policyPreview.scrollTop;
      if (entry.isIntersecting) frameId = requestAnimationFrame(scrollPolicy);
    });
    policyObserver.observe(policyPreview);
  }

  // Nearby clips get metadata immediately, even if another clip is preloading.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        if (target.preload === "none") target.preload = "metadata";
        observer.unobserve(target);
      }
    }, {rootMargin: "240px 0px"});
    document.querySelectorAll('video[preload="none"]').forEach(video => observer.observe(video));
  }

  // After the page loads, give each idle interval to the next video in page order.
  // Native media buffering lets a click play immediately and reuses downloaded data.
  let idlePreloadTimer;
  function scheduleIdlePreload() {
    clearTimeout(idlePreloadTimer);
    if (document.hidden || document.readyState !== "complete") return;
    idlePreloadTimer = setTimeout(() => {
      const videos = Array.from(document.querySelectorAll("video"));
      if (videos.some(v => v.networkState === HTMLMediaElement.NETWORK_LOADING)) return;
      const next = videos.find(v => !v.closest(".hero") && v.preload !== "auto");
      if (next) {
        next.preload = "auto";
        scheduleIdlePreload();
      }
    }, 1200);
  }
  window.addEventListener("load", scheduleIdlePreload, {once: true});
  document.addEventListener("visibilitychange", scheduleIdlePreload);
  for (const event of ["loadstart", "progress", "suspend", "stalled", "abort", "emptied", "error"]) {
    document.addEventListener(event, e => {
      if (e.target instanceof HTMLMediaElement) scheduleIdlePreload();
    }, true);
  }

  // Each visible visit gets one autoplay attempt. Native controls can still pause
  // or play immediately without a pending timer overriding the user's choice.
  const viewportTimers = new Map();
  function cancelVideoStart(video) {
    clearTimeout(viewportTimers.get(video));
    viewportTimers.delete(video);
  }

  const watchedVideos = new Set();
  const videoObserver = new IntersectionObserver(entries => {
    for (const {target: video, isIntersecting, intersectionRatio} of entries) {
      if (!watchedVideos.has(video)) continue;
      cancelVideoStart(video);
      if (document.hidden || !isIntersecting || intersectionRatio < 0.01) {
        video.pause();
      } else if (video.paused) {
        viewportTimers.set(video, setTimeout(() => {
          viewportTimers.delete(video);
          if (!document.hidden && video.isConnected) video.play().catch(() => {});
        }, 500));
      }
    }
  }, {threshold: 0.01});

  function watchVideo(video) {
    video.pause();
    cancelVideoStart(video);
    watchedVideos.add(video);
    videoObserver.unobserve(video);
    videoObserver.observe(video);
  }

  function unwatchVideo(video) {
    cancelVideoStart(video);
    watchedVideos.delete(video);
    videoObserver.unobserve(video);
    video.pause();
  }

  document.addEventListener("play", e => cancelVideoStart(e.target), true);
  document.addEventListener("visibilitychange", () => {
    for (const video of watchedVideos) {
      if (document.hidden) {
        cancelVideoStart(video);
        video.pause();
      } else {
        watchVideo(video);
      }
    }
  });
  document.querySelectorAll("video").forEach(video => {
    if (!video.closest("#recon-stage, #sp-stage")) watchVideo(video);
  });

  const videoEl = document.getElementById("demo-video");
  const taskPicker = document.getElementById("demo-task-picker");
  let demoRequest = 0;
  const promptEl = document.getElementById("featured-prompt");
  const timelineEl = document.getElementById("demo-timeline");

  let activeSteps = [];
  let playbackRate = defaultVideoRate;
  videoEl.defaultPlaybackRate = playbackRate;

  function highlightStep(timeSec) {
    if (!activeSteps.length) return;
    let activeIdx = 0;
    for (let i = 0; i < activeSteps.length; i++) {
      if (timeSec >= activeSteps[i].start - 0.05) activeIdx = i;
    }
    timelineEl.querySelectorAll(".skill-node").forEach((btn, i) => {
      btn.classList.toggle("active", i === activeIdx);
    });
  }

  function loadScene(sceneKey, preload = true) {
    const tasks = SCENES[sceneKey];
    if (!tasks) return;
    taskPicker.replaceChildren();
    for (const task of tasks) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "demo-task";
      button.textContent = task.title;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => loadDemo(task, button));
      taskPicker.append(button);
    }
    loadDemo(tasks[0], taskPicker.firstElementChild, preload);
  }

  async function loadDemo(cfg, selectedButton, preload = true) {
    for (const button of taskPicker.children) {
      button.setAttribute("aria-pressed", String(button === selectedButton));
    }
    const request = ++demoRequest;
    promptEl.textContent = `“${cfg.prompt}”`;
    videoEl.setAttribute("aria-label", cfg.title);
    activeSteps = [];
    timelineEl.replaceChildren();
    if (videoEl.getAttribute("src") !== cfg.video) {
      videoEl.setAttribute("src", cfg.video);
      videoEl.load();
      watchVideo(videoEl);
    }
    if (preload) videoEl.preload = "metadata";
    videoEl.playbackRate = playbackRate;

    try {
      const res = await fetch(cfg.timeline);
      const data = await res.json();
      if (request !== demoRequest) return;
      activeSteps = data.steps || [];

      activeSteps.forEach((step, idx) => {
        if (idx > 0) {
          const arr = document.createElement("span");
          arr.className = "skill-arrow";
          arr.setAttribute("aria-hidden", "true");
          arr.textContent = "→";
          timelineEl.appendChild(arr);
        }
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "skill-node" + (idx === 0 ? " active" : "");
        btn.innerHTML = `<span class="step-idx">${Number(step.index)}.</span>${step.label}`;
        btn.title = `${step.skill} (${step.start.toFixed(1)}s)`;
        btn.addEventListener("click", () => {
          const targetTime = step.start + 0.02;
          const doSeek = () => {
            if (request !== demoRequest) return;
            videoEl.currentTime = targetTime;
            videoEl.playbackRate = playbackRate;
            videoEl.play().catch(() => {});
            highlightStep(step.start);
          };
          if (videoEl.readyState >= 1) {
            doSeek();
          } else {
            videoEl.addEventListener("loadedmetadata", doSeek, { once: true });
            videoEl.preload = "metadata";
          }
        });
        timelineEl.appendChild(btn);
      });
    } catch (err) {
      if (request === demoRequest) timelineEl.textContent = "Action timeline unavailable.";
    }
  }

  videoEl.addEventListener("timeupdate", () => highlightStep(videoEl.currentTime));

  document.querySelectorAll("#videos [data-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      playbackRate = Number(btn.dataset.speed) || defaultVideoRate;
      videoEl.defaultPlaybackRate = playbackRate;
      videoEl.playbackRate = playbackRate;
      document.querySelectorAll("#videos [data-speed]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  const demoTabs = Array.from(document.querySelectorAll("#videos [data-scene]"));
  const sceneTabForHash = () => demoTabs.find((tab) => `#${tab.id}` === location.hash);

  function selectDemoTab(tab, preload) {
    demoTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    loadScene(tab.dataset.scene, preload);
  }

  demoTabs.forEach((tab) => tab.addEventListener("click", () => {
    if (sceneTabForHash()) history.replaceState(history.state, "", `#${tab.id}`);
    selectDemoTab(tab);
  }));
  window.addEventListener("hashchange", () => {
    const tab = sceneTabForHash();
    if (tab && !tab.classList.contains("active")) selectDemoTab(tab);
  });
  selectDemoTab(sceneTabForHash() || demoTabs[0], false);

  // Module 3: Methodology -> Scene Reconstruction 4-scene + 4-beat choreographer
  const reconStage = document.getElementById("recon-stage");
  const obsVideo = document.getElementById("recon-obs-video");
  const obsOverview = document.getElementById("recon-obs-overview");
  const sceneOverview = document.getElementById("recon-scene-overview");
  const leftBoxesSvg = document.getElementById("recon-left-boxes");
  const rigidGrid = document.getElementById("recon-rigid-grid");
  const artGroup = document.getElementById("recon-group-art");
  const artWrap = document.getElementById("recon-art-wrap");
  const artLabel = document.getElementById("recon-art-label");
  const stepBtns = document.querySelectorAll(".recon-step-btn");
  const replayBtn = document.getElementById("recon-replay");
  const reconSceneTabs = document.querySelectorAll("[data-recon-scene]");

  let reconTimer = null;
  let reconManifest = null;

  function getArtVideos() {
    return artWrap ? Array.from(artWrap.querySelectorAll("video")) : [];
  }

  function renderBoxRects(svgEl, boxes) {
    if (!svgEl) return;
    svgEl.innerHTML = (boxes || [])
      .map(
        (b) =>
          `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="1.5" class="rbox ${
            b.kind === "art" ? "rbox-art" : "rbox-rigid"
          }" />`
      )
      .join("");
  }

  function applyReconScene(sceneKey, autoPlay = true) {
    if (!reconManifest || !reconManifest[sceneKey]) return;
    const sc = reconManifest[sceneKey];
    if (obsVideo) {
      obsVideo.pause();
      obsVideo.setAttribute("src", `${sc.dir}/obs_video.mp4?v=continuous-camera`);
      obsVideo.load();
    }
    if (obsOverview) obsOverview.src = `${sc.dir}/obs_overview.png`;
    if (sceneOverview) sceneOverview.src = `${sc.dir}/recon_overview.png`;
    renderBoxRects(leftBoxesSvg, sc.boxes);

    if (rigidGrid) {
      const isDense = sc.rigid.length > 12;
      rigidGrid.classList.toggle("dense", isDense);
      rigidGrid.innerHTML = sc.rigid
        .map(
          (name) =>
            `<div class="rigid-item" title="${name.replace(/_/g, " ")}">` +
            `<img class="rigid-col" src="${sc.dir}/rigid_${name}_col.png" alt="" />` +
            `<img class="rigid-vis" src="${sc.dir}/rigid_${name}_vis.png" alt="${name}" />` +
            `</div>`
        )
        .join("");
    }

    if (artGroup && artWrap) {
      getArtVideos().forEach(unwatchVideo);
      const arts = sc.articulated || [];
      if (arts.length === 0) {
        artGroup.classList.add("hidden");
        artWrap.replaceChildren();
      } else {
        artGroup.classList.remove("hidden");
        if (artLabel) {
          artLabel.hidden = arts.length > 1;
          artLabel.textContent = arts.length === 1 ? "Articulated joint" : "";
        }
        artWrap.innerHTML = arts
          .map((a) => `<video muted playsinline preload="none" src="${a.video}"></video>`)
          .join("");
      }
    }

    setReconPhase(1, autoPlay);
  }

  function setReconPhase(phase, autoAdvance = false) {
    if (!reconStage) return;
    if (reconTimer) {
      clearTimeout(reconTimer);
      reconTimer = null;
    }
    reconStage.dataset.phase = String(phase);
    stepBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.phase) === phase));
    const artVids = getArtVideos();
    if (phase !== 1) unwatchVideo(obsVideo);
    artVids.forEach(v => {
      v.onplaying = null;
      if (phase !== 3) unwatchVideo(v);
    });

    if (phase === 1) {
      artVids.forEach(v => { v.currentTime = 0; });
      if (obsVideo) {
        obsVideo.onended = null;
        obsVideo.currentTime = 0;
        obsVideo.playbackRate = 1.8;
        if (autoAdvance) {
          obsVideo.onended = () => {
            obsVideo.onended = null;
            setReconPhase(2, true);
          };
        }
        watchVideo(obsVideo);
      }
    } else if (phase === 2) {
      artVids.forEach(v => { v.currentTime = 0; });
      if (autoAdvance) {
        reconTimer = setTimeout(() => setReconPhase(3, true), 1800);
      }
    } else if (phase === 3) {
      artVids.forEach((v) => {
        v.currentTime = 0;
        if (autoAdvance) v.onplaying = finishArticulation;
        watchVideo(v);
      });
      function finishArticulation() {
        if (reconTimer === null) {
          reconTimer = setTimeout(() => setReconPhase(4, true), 2600);
        }
      }
      if (autoAdvance && !artVids.length) finishArticulation();
    } else if (phase === 4) {
      artVids.forEach((v) => {
        if (v.readyState >= 1) v.currentTime = v.duration || 1.2;
      });
    }
  }

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => setReconPhase(Number(btn.dataset.phase), false));
  });

  if (replayBtn) {
    replayBtn.addEventListener("click", () => setReconPhase(1, true));
  }

  fetch("assets/method/recon_scenes.json")
    .then((r) => r.json())
    .then((data) => {
      reconManifest = data;
      reconSceneTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          reconSceneTabs.forEach((t) => {
            const active = t === tab;
            t.classList.toggle("active", active);
            t.setAttribute("aria-selected", String(active));
          });
          applyReconScene(tab.dataset.reconScene, true);
        });
      });
    })
    .catch(() => {});

  if (reconStage) setReconPhase(1, true);

  // Methodology 02: Task Proposer & Scheduler (Real ws001 4-phase morph + parallel dev)
  const tpsStage = document.getElementById("tps-stage");
  const tpsSvgMain = document.getElementById("tps-svg-main");
  const tpsSvgLive = document.getElementById("tps-svg-live");
  const tpsStatus = document.getElementById("tps-status");
  const tpsBtns = document.querySelectorAll("[data-tps-phase]");
  const tpsReplay = document.getElementById("tps-replay");
  const tpsPause = document.getElementById("tps-pause");

  const SVG_NS = "http://www.w3.org/2000/svg";
  const proposalHighlightColor = "#273444";
  const graphPathColor = "#475569";

  let tpsData = null;
  let tpsAnimRaf = null;
  let tpsPhaseTimer = null;
  let tpsLiveTimer = null;
  let tpsStarted = false;
  let tpsLiveIdx = 0;
  let tpsSpeed = 1;

  // Store DOM handles for smooth morphing across phases 1 -> 2 -> 3
  let morphItems = []; // { seqNodeEl, seqEdgeEl, srcNodeId, dstNodeId, seqPos, fullPos, minPos, inMin }
  let seqLabelGroup = null;
  let implEdgeEls = [];
  let liveEdgeEls = new Map(); // "u-v" -> lineEl
  let liveNodeEls = new Map(); // nid -> circleEl
  const graphLabelSize = 18;
  const idlePathColor = "#e2e8f0";
  const terminalLabels = new Map();
  let pathLabelBounds = [];
  let taskLabels;

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function buildTpsGraphs(data) {
    if (!tpsSvgMain || !tpsSvgLive) return;
    tpsSvgMain.innerHTML = "";
    tpsSvgLive.innerHTML = "";

    const fullNodeMap = new Map(data.full_nodes.map((n) => [n.id, n]));
    const minEdgeSet = new Set(
      data.full_edges.filter((e) => e.in_min).map((e) => `${e.source}-${e.target}`)
    );

    const gImpl = svgEl("g", { opacity: "0" });
    const gEdges = svgEl("g");
    const gNodes = svgEl("g");
    seqLabelGroup = svgEl("g");
    tpsSvgMain.append(gImpl, gEdges, gNodes, seqLabelGroup);

    // Implication edges (visible in Phase 2 full graph)
    implEdgeEls = data.implication_edges.map((ie) => {
      const a = fullNodeMap.get(ie.source);
      const b = fullNodeMap.get(ie.target);
      const line = svgEl("line", {
        x1: a.x, y1: a.y, x2: b.x, y2: b.y,
        stroke: graphPathColor, "stroke-width": "1.4", "stroke-dasharray": "4 3",
      });
      gImpl.appendChild(line);
      return line;
    });
    tpsSvgMain._gImpl = gImpl;

    // Build every sequence's nodes & edges so they can physically glide & merge into full_pos -> min_pos!
    morphItems = [];
    const seenEdges = new Set();
    const seenNodes = new Set();
    data.sequences.forEach((seq, sIdx) => {
      const color = seq.featured ? proposalHighlightColor : graphPathColor;

      // Featured task instructions placed larger directly ABOVE their left-aligned sequence
      if (seq.featured) {
        const shortIns = seq.short_instruction
          ? `“${seq.short_instruction}”`
          : seq.task_id === 4
          ? "“Set up the desk for computer work.”"
          : "“Clear the writing area at the front of the desk.”";
        const t = svgEl("text", {
          x: 52, y: seq.y - 16,
          fill: "#111111", "font-size": "15.5", "font-weight": "500",
          class: "task-quote",
        });
        t.textContent = shortIns;
        seqLabelGroup.appendChild(t);
      } else if (sIdx === 2) {
        const restCount = Math.max(0, data.sequences.length - 2);
        const t = svgEl("text", {
          x: 52, y: seq.y - 14,
          fill: "#8a8a8a", "font-size": "12",
          "font-family": "Inter, sans-serif",
        });
        t.textContent = `Other ${restCount} proposed tasks`;
        seqLabelGroup.appendChild(t);
      }

      const seqNodePts = seq.nodes;
      for (let i = 0; i < seq.edges.length; i++) {
        const ed = seq.edges[i];
        const p0 = seqNodePts[i];
        const p1 = seqNodePts[i + 1];
        const f0 = fullNodeMap.get(ed.source);
        const f1 = fullNodeMap.get(ed.target);
        const edgeKey = `${ed.source}-${ed.target}`;
        const inMin = minEdgeSet.has(edgeKey);
        const duplicate = seenEdges.has(edgeKey);
        seenEdges.add(edgeKey);

        const line = svgEl("line", {
          x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y,
          stroke: color, "stroke-width": seq.featured ? "2.2" : "1.5",
          "stroke-linecap": "round", opacity: seq.featured ? "0.95" : "0.7",
        });
        gEdges.appendChild(line);

        if (ed.label) {
          const shortLbl = ed.label.replace(/\.$/, "").slice(0, 18);
          const lt = svgEl("text", {
            x: (p0.x + p1.x) / 2, y: p0.y - 10,
            "text-anchor": "middle", fill: "#525252",
            "font-size": "9.5", "font-family": "Inter, sans-serif",
          });
          lt.textContent = shortLbl;
          seqLabelGroup.appendChild(lt);
        }

        morphItems.push({
          kind: "edge", el: line, inMin, color, featured: seq.featured, duplicate,
          p1: [p0.x, p0.y, p1.x, p1.y],
          p2: [f0.x, f0.y, f1.x, f1.y],
          p3: [f0.mx, f0.my, f1.mx, f1.my],
        });
      }

      seqNodePts.forEach((pt, idx) => {
        const fn = fullNodeMap.get(pt.node_id);
        const c = svgEl("circle", {
          cx: pt.x, cy: pt.y,
          r: idx === 0 ? "4.5" : seq.featured ? "3.8" : "2.8",
          fill: idx === 0 ? "#111111" : color,
        });
        gNodes.appendChild(c);
        const duplicate = seenNodes.has(pt.node_id);
        seenNodes.add(pt.node_id);
        morphItems.push({
          kind: "node", el: c, inMin: fn.in_min, featured: seq.featured, duplicate,
          proposalRadius: idx === 0 ? 4.5 : seq.featured ? 3.8 : 2.8,
          mergedRadius: pt.node_id === 0 ? 4.5 : 2.8,
          color: idx === 0 ? "#111111" : color,
          p1: [pt.x, pt.y],
          p2: [fn.x, fn.y],
          p3: [fn.mx, fn.my],
        });
      });
    });

    // Live parallel practice uses one line per edge.
    liveEdgeEls.clear();
    liveNodeEls.clear();
    const lgEdges = svgEl("g");
    const lgNodes = svgEl("g");
    taskLabels = svgEl("g");
    const pathNames = svgEl("g");
    tpsSvgLive.append(lgEdges, lgNodes, pathNames, taskLabels);

    data.full_edges
      .filter((e) => e.in_min)
      .forEach((e) => {
        const a = fullNodeMap.get(e.source);
        const b = fullNodeMap.get(e.target);
        const line = svgEl("line", {
          x1: a.mx, y1: a.my, x2: b.mx, y2: b.my,
          stroke: idlePathColor, "stroke-width": "1.8", "stroke-linecap": "round",
        });
        lgEdges.appendChild(line);
        liveEdgeEls.set(`${e.source}-${e.target}`, line);
      });

    data.full_nodes
      .filter((n) => n.in_min)
      .forEach((n) => {
        const c = svgEl("circle", {
          cx: n.mx, cy: n.my,
          r: n.id === 0 ? "6" : "4.2",
          fill: n.id === 0 ? "#111111" : "#cbd5e1",
        });
        lgNodes.appendChild(c);
        liveNodeEls.set(n.id, c);
      });
    terminalLabels.clear();
    pathLabelBounds = [];
    const intermediateNodes = new Set(data.full_edges.filter(e => e.in_min).map(e => e.source));
    for (const sequence of data.sequences) {
      const name = sequence.name.replace(/_/g, " ");
      const endpoint = fullNodeMap.get(sequence.nodes.at(-1).node_id);
      if (!endpoint.in_min || intermediateNodes.has(endpoint.id)) continue;
      const group = svgEl("g", {class: "tps-task-label"});
      const label = svgEl("text", {class: "task-quote", fill: idlePathColor, stroke: "white",
        "stroke-width": 3, "paint-order": "stroke", "font-size": graphLabelSize, "font-weight": 600});
      label.textContent = `“${name}”`;
      group.append(label);
      pathNames.append(group);
      terminalLabels.set(sequence.name, label);
      const bounds = label.getBBox();
      const box = placeGraphLabel(endpoint.mx, endpoint.my, bounds.width, bounds.height, pathLabelBounds);
      label.setAttribute("x", box.x);
      label.setAttribute("y", box.y - bounds.y);
      group.prepend(svgEl("line", {x1: endpoint.mx, y1: endpoint.my,
        x2: Math.max(box.x, Math.min(box.x + box.width, endpoint.mx)),
        y2: box.y + box.height / 2, stroke: "#94a3b8", "stroke-width": 1.4}));
      pathLabelBounds.push(box);
    }

  }

  let currentMorphPhase = 1;

  function renderMorphState(fromPhase, toPhase, t) {
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const key = (p) => (p === 1 ? "p1" : p === 2 ? "p2" : "p3");
    const kA = key(fromPhase);
    const kB = key(toPhase);
    const proposalPhase = (ease < 0.5 ? fromPhase : toPhase) === 1;
    const mix = (a, b) => a + (b - a) * ease;
    const phaseOpacity = (item, phase) => {
      if (phase === 1) return item.kind === "edge" ? (item.featured ? 0.95 : 0.7) : 1;
      if (item.duplicate || (phase >= 3 && !item.inMin)) return 0;
      return item.kind === "edge" ? 0.85 : 1;
    };

    morphItems.forEach((it) => {
      const color = proposalPhase ? it.color : graphPathColor;
      it.el.setAttribute(it.kind === "edge" ? "stroke" : "fill", color);
      if (it.kind === "edge") {
        const [ax1, ay1, ax2, ay2] = it[kA];
        const [bx1, by1, bx2, by2] = it[kB];
        it.el.setAttribute("x1", (ax1 + (bx1 - ax1) * ease).toFixed(1));
        it.el.setAttribute("y1", (ay1 + (by1 - ay1) * ease).toFixed(1));
        it.el.setAttribute("x2", (ax2 + (bx2 - ax2) * ease).toFixed(1));
        it.el.setAttribute("y2", (ay2 + (by2 - ay2) * ease).toFixed(1));

        const edgeWidth = phase => phase === 1 && it.featured ? 2.2 : 1.5;
        it.el.setAttribute("stroke-width", mix(edgeWidth(fromPhase), edgeWidth(toPhase)));
      } else {
        const [ax, ay] = it[kA];
        const [bx, by] = it[kB];
        it.el.setAttribute("cx", mix(ax, bx).toFixed(1));
        it.el.setAttribute("cy", mix(ay, by).toFixed(1));
        const radius = phase => phase === 1 ? it.proposalRadius : it.mergedRadius;
        it.el.setAttribute("r", mix(radius(fromPhase), radius(toPhase)));
      }
      it.el.setAttribute("opacity", mix(phaseOpacity(it, fromPhase), phaseOpacity(it, toPhase)).toFixed(2));
    });

    if (seqLabelGroup) {
      const lA = fromPhase === 1 ? 1 : 0;
      const lB = toPhase === 1 ? 1 : 0;
      seqLabelGroup.setAttribute("opacity", (lA + (lB - lA) * ease).toFixed(2));
    }
    if (tpsSvgMain && tpsSvgMain._gImpl) {
      const iA = fromPhase === 2 ? 1 : 0;
      const iB = toPhase === 2 ? 1 : 0;
      tpsSvgMain._gImpl.setAttribute("opacity", (iA + (iB - iA) * ease).toFixed(2));
    }
  }

  function animateMorphTo(targetPhase) {
    if (tpsAnimRaf) cancelAnimationFrame(tpsAnimRaf);
    const fromP = currentMorphPhase;
    const toP = Math.min(targetPhase, 3);
    if (fromP === toP) {
      renderMorphState(toP, toP, 1);
      return;
    }
    const startTs = performance.now();
    const dur = 880;
    function tick(now) {
      const t = Math.min(1, (now - startTs) / dur);
      renderMorphState(fromP, toP, t);
      if (t < 1) {
        tpsAnimRaf = requestAnimationFrame(tick);
      } else {
        currentMorphPhase = toP;
        tpsAnimRaf = null;
      }
    }
    tpsAnimRaf = requestAnimationFrame(tick);
  }

  // Pick the nearest free box on either side of the anchor in the 1000 × 460 viewBox.
  function graphLabelsOverlap(a, b) {
    return a.x + a.width + 4 > b.x && b.x + b.width + 4 > a.x &&
      a.y + a.height + 3 > b.y && b.y + b.height + 3 > a.y;
  }

  function placeGraphLabel(ax, ay, width, height, occupied) {
    const clamp = (n, max) => Math.max(4, Math.min(max - 4, n));
    const xs = [ax + 10, ax - width - 10].map(x => clamp(x, 1000 - width));
    for (let offset = 0; offset < 460; offset += 6) {
      for (const dy of offset ? [-offset, offset] : [0]) {
        const y = clamp(ay - height / 2 + dy, 460 - height);
        for (const x of xs) {
          const box = {x, y, width, height};
          if (!occupied.some(other => graphLabelsOverlap(box, other))) return box;
        }
      }
    }
    return {x: xs[0], y: clamp(ay, 460 - height), width, height};
  }

  function placeActionLabel(note, bounds, occupied, graphPoints) {
    const sin = Math.sin(note.tilt);
    const cos = Math.cos(note.tilt);
    const width = Math.abs(cos) * bounds.width + Math.abs(sin) * bounds.height;
    const height = Math.abs(sin) * bounds.width + Math.abs(cos) * bounds.height;
    const gap = 7 + bounds.height / 2;
    let best;

    for (const side of [1, -1]) {
      const preferredX = note.anchorX - side * sin * gap;
      const preferredY = note.anchorY + side * cos * gap;
      for (const offset of [0, 8, 16, 24, 36]) {
        for (const slide of [0, -12, 12, -24, 24, -36, 36]) {
          const x = Math.max(4, Math.min(996 - width,
            preferredX - side * sin * offset + cos * slide - width / 2));
          const y = Math.max(4, Math.min(456 - height,
            preferredY + side * cos * offset + sin * slide - height / 2));
          const centerX = x + width / 2;
          const centerY = y + height / 2;
          const box = {x, y, width, height};
          const dx = centerX - preferredX;
          const dy = centerY - preferredY;
          const displacement = Math.hypot(dx, dy);
          const awayFromEdge = Math.abs(-dx * sin + dy * cos);
          const overlaps = occupied.filter(other => graphLabelsOverlap(box, other)).length;
          const nearbyMarks = graphPoints.filter(point => {
            const markX = point.x - centerX;
            const markY = point.y - centerY;
            return Math.abs(markX * cos + markY * sin) < bounds.width / 2 + 6 &&
              Math.abs(-markX * sin + markY * cos) < bounds.height / 2 + 6;
          }).length;
          const score = overlaps * 100 + nearbyMarks * 8 + displacement + awayFromEdge;
          if (!best || score < best.score) {
            best = {box, centerX, centerY, side, gap, sin, cos, displacement, score};
          }
        }
      }
    }
    return best;
  }

  function applyLiveSnapshot(snap) {
    if (!snap) return;
    const doneSet = new Set(snap.completed_edges.map(([u, v]) => `${u}-${v}`));
    const actSet = new Set(snap.active_edges.map(([u, v]) => `${u}-${v}`));
    const l5Set = new Set(snap.l5_edges.map(([u, v]) => `${u}-${v}`));
    const doneNodes = new Set([0]);
    const actNodes = new Set();
    const l5Nodes = new Set();

    liveEdgeEls.forEach((line, key) => {
      const [u, v] = key.split("-").map(Number);
      if (l5Set.has(key)) {
        line.setAttribute("stroke", "#7c3aed");
        l5Nodes.add(u); l5Nodes.add(v);
      } else if (actSet.has(key)) {
        line.setAttribute("stroke", "#d97706");
        actNodes.add(u); actNodes.add(v);
      } else if (doneSet.has(key)) {
        line.setAttribute("stroke", "#0f766e");
        doneNodes.add(u); doneNodes.add(v);
      } else {
        line.setAttribute("stroke", idlePathColor);
      }
    });

    liveNodeEls.forEach((c, nid) => {
      if (nid === 0) return;
      if (l5Nodes.has(nid)) {
        c.setAttribute("fill", "#7c3aed");
        c.setAttribute("r", "5.6");
      } else if (actNodes.has(nid)) {
        c.setAttribute("fill", "#d97706");
        c.setAttribute("r", "5.2");
      } else if (doneNodes.has(nid)) {
        c.setAttribute("fill", "#0f766e");
        c.setAttribute("r", "4.2");
      } else {
        c.setAttribute("fill", "#cbd5e1");
        c.setAttribute("r", "3.8");
      }
    });

    const verifiedTasks = new Set(tpsData.accepted_task_order.slice(0, snap.accepted_count));
    for (const [name, label] of terminalLabels) {
      const active = snap.active_tasks.includes(name) || snap.l5_tasks.includes(name);
      label.setAttribute("fill", active || verifiedTasks.has(name) ? "#14544b" : idlePathColor);
    }

    taskLabels.replaceChildren();
    const annotations = [];
    const mobileActions = document.getElementById("tps-action-list");
    mobileActions.replaceChildren();
    snap.active_edges.forEach(([source, target, instruction], index) => {
      const line = liveEdgeEls.get(`${source}-${target}`);
      if (!line || !instruction) return;
      const x1 = Number(line.getAttribute("x1"));
      const y1 = Number(line.getAttribute("y1"));
      const x2 = Number(line.getAttribute("x2"));
      const y2 = Number(line.getAttribute("y2"));
      const direction = x2 < x1 ? -1 : 1;
      const tilt = Math.atan2(direction * (y2 - y1), direction * (x2 - x1));
      const name = tpsData.short_action_labels?.[instruction] ?? instruction;
      annotations.push({ name, instruction, tilt, color: "#92400e",
        number: index + 1, anchorX: (x1 + x2) / 2, anchorY: (y1 + y2) / 2 });
      const entry = document.createElement("li");
      entry.textContent = name;
      if (name !== instruction) entry.title = instruction;
      mobileActions.append(entry);
    });
    annotations.sort((a, b) => a.anchorY - b.anchorY);
    // Wrap action descriptions before fitting them around the persistent path names.
    for (const note of annotations) {
      const lines = [""];
      for (const word of note.name.split(" ")) {
        const last = lines.length - 1;
        if (lines[last] && lines[last].length + word.length > 40) lines.push(word);
        else lines[last] += (lines[last] ? " " : "") + word;
      }
      note.lines = lines;
    }
    const occupied = pathLabelBounds.slice();
    const graphPoints = Array.from(liveEdgeEls.values()).flatMap(line => {
      const x1 = Number(line.getAttribute("x1"));
      const y1 = Number(line.getAttribute("y1"));
      const x2 = Number(line.getAttribute("x2"));
      const y2 = Number(line.getAttribute("y2"));
      return [0, 0.25, 0.5, 0.75, 1].map(t => ({
        x: x1 + (x2 - x1) * t,
        y: y1 + (y2 - y1) * t,
      }));
    });
    for (const note of annotations) {
      const { anchorX, anchorY, color } = note;
      const label = svgEl("text", { fill: color, stroke: "white", "stroke-width": 3,
        "paint-order": "stroke", "font-size": graphLabelSize, "font-weight": 600 });
      for (const [i, text] of note.lines.entries()) {
        const row = svgEl("tspan", { x: 0, y: i * (graphLabelSize + 3) });
        row.textContent = text;
        label.append(row);
      }
      const group = svgEl("g", {class: "tps-action-label"});
      if (note.name !== note.instruction) {
        const title = svgEl("title");
        title.textContent = note.instruction;
        group.append(title);
      }
      group.append(label);
      taskLabels.append(group);
      const bounds = label.getBBox();
      const {box, centerX, centerY, side, gap, sin, cos, displacement} =
        placeActionLabel(note, bounds, occupied, graphPoints);
      occupied.push(box);
      const degrees = note.tilt * 180 / Math.PI;
      label.setAttribute("transform",
        `translate(${centerX} ${centerY}) rotate(${degrees}) ` +
        `translate(${-bounds.x - bounds.width / 2} ${-bounds.y - bounds.height / 2})`);
      if (displacement > 52) {
        group.prepend(svgEl("line", {x1: anchorX, y1: anchorY,
          x2: centerX + side * sin * gap, y2: centerY - side * cos * gap,
          stroke: color, "stroke-width": 1}));
      }
      const pin = svgEl("g", {class: "tps-action-pin", transform: `translate(${anchorX} ${anchorY})`});
      const number = svgEl("text", {y: 7, fill: "white", "text-anchor": "middle", "font-size": 21});
      number.textContent = note.number;
      pin.append(svgEl("circle", {r: 15, fill: color}), number);
      taskLabels.append(pin);
    }
  }

  function scheduleLiveTick() {
    if (!tpsData) return;
    const snap = tpsData.timeline[tpsLiveIdx];
    applyLiveSnapshot(snap);
    if (tpsLiveIdx >= tpsData.timeline.length - 1) {
      tpsLiveTimer = null;
      tpsPause.hidden = true;
      return;
    }
    const baseDelay = snap && snap.l5_tasks && snap.l5_tasks.length ? 420 : 200;
    const delay = Math.max(80, Math.round(baseDelay / tpsSpeed));
    tpsLiveTimer = setTimeout(() => {
      tpsLiveIdx += 1;
      scheduleLiveTick();
    }, delay);
  }

  function setTpsPhase(phase, autoAdvance = false) {
    if (!tpsStage || !tpsData) return;
    if (tpsPhaseTimer) { clearTimeout(tpsPhaseTimer); tpsPhaseTimer = null; }
    if (tpsLiveTimer) { clearTimeout(tpsLiveTimer); tpsLiveTimer = null; }

    tpsStage.dataset.phase = String(phase);
    tpsPause.hidden = phase !== 4;
    tpsPause.textContent = "Pause";
    tpsBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.tpsPhase) === phase));
    animateMorphTo(phase);

    const st = tpsData.stats;
    if (phase === 1) {
      if (tpsStatus) tpsStatus.textContent = `${st.tasks} proposed tasks · ${st.raw_edges} action edges`;
      if (autoAdvance) tpsPhaseTimer = setTimeout(() => setTpsPhase(2, true), 2200);
    } else if (phase === 2) {
      if (tpsStatus) tpsStatus.textContent = `Multi-task graph · ${st.full_nodes} states, ${st.full_edges + st.implication_edges} edges`;
      if (autoAdvance) tpsPhaseTimer = setTimeout(() => setTpsPhase(3, true), 2300);
    } else if (phase === 3) {
      if (tpsStatus) tpsStatus.textContent = `Minimal graph · ${st.min_nodes} states, ${st.min_edges} edges (${st.scheduled_tasks} scheduled tasks)`;
      if (autoAdvance) tpsPhaseTimer = setTimeout(() => setTpsPhase(4, true), 2100);
    } else if (phase === 4) {
      tpsStatus.textContent = "";
      tpsLiveIdx = 0;
      scheduleLiveTick();
    }
  }

  tpsBtns.forEach((b) => {
    b.addEventListener("click", () => setTpsPhase(Number(b.dataset.tpsPhase), false));
  });
  tpsPause.addEventListener("click", () => {
    if (tpsLiveTimer !== null) {
      clearTimeout(tpsLiveTimer);
      tpsLiveTimer = null;
      tpsPause.textContent = "Resume";
    } else {
      tpsPause.textContent = "Pause";
      scheduleLiveTick();
    }
  });
  document.querySelectorAll("[data-tps-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      tpsSpeed = Number(btn.dataset.tpsSpeed) || 1;
      document.querySelectorAll("[data-tps-speed]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });
  if (tpsReplay) {
    tpsReplay.addEventListener("click", () => setTpsPhase(1, true));
  }

  const tpsSceneTabs = document.querySelectorAll("[data-tps-scene]");

  function loadTpsScene(sceneKey, autoPlay = false) {
    if (tpsPhaseTimer) { clearTimeout(tpsPhaseTimer); tpsPhaseTimer = null; }
    if (tpsLiveTimer) { clearTimeout(tpsLiveTimer); tpsLiveTimer = null; }
    if (tpsAnimRaf) { cancelAnimationFrame(tpsAnimRaf); tpsAnimRaf = null; }
    fetch(`assets/method/${sceneKey}_task_graph.json?v=short-actions`)
      .then((r) => r.json())
      .then((data) => {
        tpsData = data;
        currentMorphPhase = 1;
        buildTpsGraphs(data);
        renderMorphState(1, 1, 1);
        if (autoPlay) {
          setTpsPhase(1, true);
        } else {
          setTpsPhase(1, false);
        }
      })
      .catch(() => {});
  }

  tpsSceneTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tpsSceneTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      loadTpsScene(tab.dataset.tpsScene, true);
    });
  });

  loadTpsScene("ws001", false);
  if (tpsStage && "IntersectionObserver" in window) {
    const io2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !tpsStarted && tpsData) {
            tpsStarted = true;
            setTpsPhase(1, true);
          }
        });
      },
      { threshold: 0.35 }
    );
    io2.observe(tpsStage);
  }

  // Methodology 03: Skill Policy (7-beat unified single-canvas choreographer + dynamic arrows)
  const spStage = document.getElementById("sp-stage");
  const spArrowsSvg = document.getElementById("sp-arrows-svg");
  const spConnectors = document.getElementById("sp-connectors");
  const spLines = Array.from(document.querySelectorAll("#sp-code-body .cl"));
  const spBtns = document.querySelectorAll("[data-sp-phase]");
  const spReplay = document.getElementById("sp-replay");
  const spExecVideo = document.getElementById("sp-exec-video");
  const spTrajSvg = document.getElementById("sp-traj-svg");
  const spTrajPaths = [
    document.querySelector(".traj-p1"),
    document.querySelector(".traj-p2"),
    document.querySelector(".traj-p3"),
  ];
  const spTrajCasings = [
    document.querySelector(".traj-c1"),
    document.querySelector(".traj-c2"),
    document.querySelector(".traj-c3"),
  ];
  const spTrajDotGroups = [
    document.querySelectorAll(".traj-dot-1"),
    document.querySelectorAll(".traj-dot-2"),
    document.querySelectorAll(".traj-dot-3"),
  ];
  const spTrajPills = document.querySelectorAll("[data-traj-step]");

  let spTimers = [];
  let spStarted = false;

  const SP_ARROW_GROUPS = {
    4: {
      side: "left",
      tokens: ["fit_panel_normal", "isolate_handle", "sample_grasp_poses", "predict_articulation"],
    },
    5: {
      side: "right",
      tokens: ["select_view", "contact_to_eef_pose", "rank_grasp_candidates", "contact_to_eef_motion"],
    },
    6: {
      side: "right",
      tokens: ["mp.collision_test", "mp.solve_ik", "mp.solve_unconstrained", "mp.solve_constrained"],
    },
  };

  function drawSpArrows(phase) {
    if (!spConnectors || !spStage) return;
    spConnectors.replaceChildren();
    if (phase === 8) {
      const bounds = spArrowsSvg.getBoundingClientRect();
      const anchor = (selector) => {
        const rect = spStage.querySelector(selector).getBoundingClientRect();
        return {left: rect.left - bounds.left, middle: rect.top - bounds.top + rect.height / 2};
      };
      const task = anchor(".sp-task-card");
      const execution = anchor(".sp-exec-still");
      const rail = task.left - 23;
      const color = "#99534e";
      const line = svgEl("path", {d: `M ${execution.left} ${execution.middle} Q ${rail} ${execution.middle} ${rail} ${execution.middle - 34} V ${task.middle + 23} Q ${rail} ${task.middle} ${task.left - 2} ${task.middle}`});
      const entity = anchor(".sp-label-card");
      const branch = svgEl("path", {d: `M ${rail} ${entity.middle + 23} Q ${rail} ${entity.middle} ${entity.left - 2} ${entity.middle}`});
      spConnectors.append(line, branch);
      for (const [target, label] of [[task, "Replan"], [entity, "Relabel"]]) {
        const caption = svgEl("text", {x: target.left - 4, y: target.middle - 10, "text-anchor": "end", "font-size": 13, "font-weight": 600, "font-family": "var(--font-sans)", fill: color, stroke: "#f8faf9", "stroke-width": 3, "paint-order": "stroke"});
        caption.textContent = label;
        spConnectors.appendChild(caption);
      }
      return;
    }
    const grp = SP_ARROW_GROUPS[phase];
    if (!grp) return;

    const stageRect = spStage.getBoundingClientRect();
    grp.tokens.forEach((tok) => {
      const srcEl = spStage.querySelector(`[data-token="${tok}"]`);
      const dstEl = spStage.querySelector(`[data-tile="${tok}"]`);
      if (!srcEl || !dstEl) return;
      const sr = srcEl.getBoundingClientRect();
      const dr = dstEl.getBoundingClientRect();
      const x1 = (grp.side === "left" ? sr.left : sr.right) - stageRect.left;
      const y1 = sr.top + sr.height / 2 - stageRect.top;
      const x2 = (grp.side === "left" ? dr.right : dr.left) - stageRect.left;
      const y2 = dr.top + dr.height / 2 - stageRect.top;
      const dx = (x2 - x1) * 0.45;
      const path = svgEl("path", {
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      });
      spConnectors.appendChild(path);
    });
  }

  function clearSpTimers() {
    spTimers.forEach((t) => clearTimeout(t));
    spTimers = [];
  }

  function showCodeLines(upToCount) {
    spLines.forEach((el, idx) => el.classList.toggle("typed", idx < upToCount));
  }

  function resetTrajOverlay() {
    spTrajPaths.forEach((p) => p && p.classList.remove("drawn"));
    spTrajCasings.forEach((c) => c && c.classList.remove("drawn"));
    spTrajDotGroups.forEach((g) => g.forEach((d) => d.classList.remove("drawn")));
    spTrajPills.forEach((p) => p.classList.remove("active"));
  }

  function setSpPhase(phase, autoAdvance = false) {
    if (!spStage) return;
    clearSpTimers();
    const feedbackTransition = phase === 8 && spStage.dataset.phase === "7"
      && window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    spStage.classList.toggle("is-feedback-transition", feedbackTransition);
    spStage.dataset.phase = String(phase);
    spBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.spPhase) === phase));

    if (spExecVideo) {
      spExecVideo.onended = null;
      spExecVideo.onerror = null;
      if (phase !== 7) unwatchVideo(spExecVideo);
    }
    if (phase < 7 && spExecVideo) {
      spExecVideo.pause();
      spExecVideo.currentTime = 0;
    }

    if (phase <= 2) {
      showCodeLines(0);
      drawSpArrows(0);
      if (autoAdvance) {
        spTimers.push(setTimeout(() => setSpPhase(phase + 1, true), phase === 1 ? 1300 : 1400));
      }
    } else if (phase === 3) {
      drawSpArrows(0);
      showCodeLines(0);
      const startDelay = 420;
      spLines.forEach((_, idx) => {
        spTimers.push(setTimeout(() => showCodeLines(idx + 1), startDelay + idx * 65));
      });
      if (autoAdvance) {
        spTimers.push(setTimeout(() => setSpPhase(4, true), startDelay + spLines.length * 65 + 600));
      }
    } else if (phase === 4 || phase === 5 || phase === 6) {
      showCodeLines(spLines.length);
      spTimers.push(setTimeout(() => drawSpArrows(phase), 120));
      if (autoAdvance) {
        spTimers.push(setTimeout(() => setSpPhase(phase + 1, true), 2000));
      }
    } else if (phase === 7 || phase === 8) {
      showCodeLines(spLines.length);
      drawSpArrows(0);
      resetTrajOverlay();
      if (spExecVideo && phase === 7) {
        spExecVideo.pause();
        spExecVideo.currentTime = 0;
      }
      // Draw real EEF trajectory phases (Approach -> Pull -> Retract) in Planned Trajectory, then play Execution
      const stepMs = 520;
      if (phase === 8) {
        if (feedbackTransition) {
          spTimers.push(setTimeout(() => drawSpArrows(8), 350));
        } else {
          drawSpArrows(8);
        }
        return;
      }
      spTrajPaths.forEach((p, idx) => {
        spTimers.push(
          setTimeout(() => {
            if (spTrajCasings[idx]) spTrajCasings[idx].classList.add("drawn");
            if (p) p.classList.add("drawn");
            spTrajDotGroups[idx].forEach((d) => d.classList.add("drawn"));
            spTrajPills.forEach((pl) =>
              pl.classList.toggle("active", Number(pl.dataset.trajStep) <= idx + 1)
            );
          }, 220 + idx * stepMs)
        );
      });
      const executionRate = 1.5;
      if (autoAdvance) {
        const finishExecution = () => setSpPhase(8);
        const trajectoryMs = 220 + spTrajPaths.length * stepMs;
        let finishTimer;
        const scheduleFinish = (delay) => {
          clearTimeout(finishTimer);
          finishTimer = setTimeout(finishExecution, delay);
          spTimers.push(finishTimer);
        };

        if (spExecVideo && !spExecVideo.error) {
          // The viewport player can suspend or skip playback without emitting "ended".
          const duration = Number.isFinite(spExecVideo.duration) ? spExecVideo.duration : 14.7;
          scheduleFinish(Math.max(trajectoryMs, duration * 1000 / executionRate + 3000));
          spExecVideo.onended = finishExecution;
          spExecVideo.onerror = () => scheduleFinish(trajectoryMs);
        } else {
          scheduleFinish(trajectoryMs);
        }
      }
      if (spExecVideo) {
        spExecVideo.playbackRate = executionRate;
        watchVideo(spExecVideo);
      }
    }
  }

  window.addEventListener("resize", () => {
    if (spStage) drawSpArrows(Number(spStage.dataset.phase));
  });

  spBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const phase = Number(btn.dataset.spPhase);
      setSpPhase(phase, phase === 7);
    });
  });
  if (spReplay) {
    spReplay.addEventListener("click", () => setSpPhase(1, true));
  }

  if (spStage && "IntersectionObserver" in window) {
    const io3 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !spStarted) {
            spStarted = true;
            setSpPhase(1, true);
          }
        });
      },
      { threshold: 0.3 }
    );
    io3.observe(spStage);
  }

  // Methodology 04: Skill & Experience Library (Scene-Switchable Explorer)
  const LIB_DATA = {
    ws001: {
      skills: [
        {
          id: "open_sliding_drawer",
          file: "open_sliding_drawer.py",
          ready: true,
          codeHtml: `<span class="kw">def</span> open_sliding_drawer(handle, front, top):
  view   = <span class="hl-logic">select_view</span>(handle, front)
  panel  = <span class="hl-geo">fit_panel_normal</span>(front)
  knob   = <span class="hl-geo">isolate_handle</span>(handle, panel)
  travel = <span class="hl-geo">estimate_travel</span>(top)
  <span class="hl-api">mp.collision_test</span>(start_q)
  grasps = <span class="hl-geo">sample_grasp_poses</span>(knob, panel)
  arms   = <span class="hl-api">mp.solve_ik</span>(<span class="hl-logic">contact_to_eef_pose</span>(grasps))
  opened = <span class="hl-geo">predict_articulation</span>(travel)
  <span class="kw">for</span> arm <span class="kw">in</span> <span class="hl-logic">rank_grasp_candidates</span>(arms):
    app  = <span class="hl-api">mp.solve_unconstrained</span>(start_q, arm)
    pull = <span class="hl-api">mp.solve_constrained</span>(<span class="hl-logic">contact_to_eef_motion</span>(travel))
    traj = compile_primitives(app, pull, retract)
    <span class="kw">return</span> robot.execute(traj)`,
          trajImg: "assets/method/skill_policy/open_drawer_cam1_f0.png",
          trajPaths: [
            { d: "M 96 49.5 C 96 46, 94 43.5, 91 42.2", color: "#4a6b8a", label: "Approach", dot: [96, 49.5] },
            { d: "M 91 42.2 L 78 50.6", color: "#0f766e", label: "Pull", dot: [91, 42.2] },
            { d: "M 78 50.6 C 89 41, 82 22, 52 8.0", color: "#6d5b97", label: "Retract", dot: [78, 50.6], endDot: [52, 8.0] },
          ],
          execVideo: "assets/method/skill_policy/open_drawer_exec_cam1.mp4",
        },
        { id: "close_sliding_drawer", ready: false },
        { id: "grasp_with_vertical_lift", ready: false },
        { id: "place_on_horizontal_surface", ready: false },
        { id: "place_in_open_container", ready: false },
        { id: "hang_held_arch_on_rail", ready: false },
        { id: "push_to_align", ready: false },
        { id: "view_localized_target", ready: false },
      ],
      experiences: [
        {
          id: "hang_headphones",
          title: "Hanging Headphones on Rail",
          ready: true,
          slots: [
            { k: "1. Application condition", v: "Hanging a held open arch (e.g., headphones) onto a horizontal stand rail." },
            { k: "2. Perception cues", v: "Use <code>thin_band=True</code> at the crown center while boxing the full arch; box the straight, robot-nearest rail segment." },
            { k: "3. Active perception", v: "If the gripper occludes the rail segment, invoke <code>view_localized_target</code> to shift viewpoint while maintaining the grasp." },
            { k: "4. Verification", v: "Inspect the entire arch and rail after release; capture a fresh view if contact is occluded before declaring success." },
          ],
        },
        { id: "drawer_shallow", title: "Drawer Access & Shallow Items", ready: false },
        { id: "keyboard_align", title: "Keyboard-to-Monitor Alignment", ready: false },
        { id: "mouse_place", title: "Mouse Isolation & Desk Placement", ready: false },
      ],
    },
    cd001: { skills: [], experiences: [] },
    ts001: { skills: [], experiences: [] },
    dw001: { skills: [], experiences: [] },
  };

  const libSceneTabs = document.querySelectorAll("[data-lib-scene]");
  const libSkillPills = document.getElementById("lib-skill-pills");
  const libSkillContent = document.getElementById("lib-skill-content");
  const libSkillStub = document.getElementById("lib-skill-stub");
  const libSkillFile = document.getElementById("lib-skill-file");
  const libSkillCode = document.getElementById("lib-skill-code");
  const libUsage = document.getElementById("lib-skill-usage");
  const libCall = libUsage.querySelector(".lib-call");
  const libTrajImg = document.getElementById("lib-traj-img");
  const libTrajSvg = document.getElementById("lib-traj-svg");
  const libTrajLegend = document.getElementById("lib-traj-legend");
  const libExecVideo = document.getElementById("lib-exec-video");

  const libExpPills = document.getElementById("lib-exp-pills");
  const libExpContent = document.getElementById("lib-exp-content");
  const libExpStub = document.getElementById("lib-exp-stub");

  let curLibScene = "ws001";
  let selectedLibSkill = null;
  let libraryPlaybackRequested = location.hash === "#consolidate-experience-and-commit-skills";

  function renderLibUsage(skill) {
    // The initial HTML includes the workstation drawer example for offline use.
    if (!skill.usage) {
      libUsage.hidden = curLibScene !== "ws001" || skill.id !== "open_sliding_drawer";
      return;
    }
    libUsage.hidden = false;
    const args = document.createElement("span");
    args.className = "lib-call-args";
    for (const [index, arg] of skill.usage.arguments.entries()) {
      const item = document.createElement("span");
      item.className = "lib-visual-arg";
      item.append(arg.name + " = ");
      if (arg.image) {
        const image = document.createElement("img");
        image.src = arg.image;
        image.alt = arg.name + " input from the " + arg.camera + " camera";
        item.append(image);
      } else {
        const value = document.createElement("span");
        value.className = "lib-arg-value";
        value.textContent = arg.value;
        item.append(value);
      }
      item.append(index === skill.usage.arguments.length - 1 ? ")" : ",");
      args.append(item);
    }
    libCall.replaceChildren(skill.id + "(", args);
  }

  function renderLibSkill(skill, play = false) {
    selectedLibSkill = skill ? skill.id : null;
    if (!skill || !skill.ready) {
      libSkillContent.classList.add("hidden");
      libSkillStub.classList.remove("hidden");
      libSkillStub.textContent = skill
        ? `Simplified policy code, planned trajectory, and execution clip for "${skill.id}" will be populated after layout confirmation.`
        : "Scene skill library will be populated after Workstation Desk layout confirmation.";
      if (libExecVideo) libExecVideo.pause();
      return;
    }
    libSkillStub.classList.add("hidden");
    libSkillContent.classList.remove("hidden");
    renderLibUsage(skill);
    libSkillFile.textContent = skill.file;
    libSkillCode.innerHTML = skill.codeHtml;
    libTrajImg.src = skill.trajImg;
    libTrajSvg.innerHTML = "";
    libTrajLegend.innerHTML = "";
    skill.trajPaths.forEach((seg) => {
      libTrajSvg.appendChild(
        svgEl("path", {
          d: seg.d,
          fill: "none",
          stroke: "rgba(255,255,255,0.85)",
          "stroke-width": "3.1",
          "stroke-linecap": "round",
        })
      );
      libTrajSvg.appendChild(
        svgEl("path", {
          d: seg.d,
          fill: "none",
          stroke: seg.color,
          "stroke-width": "1.75",
          "stroke-linecap": "round",
        })
      );
      const item = document.createElement("span");
      item.innerHTML = `<i style="background:${seg.color}"></i>${seg.label}`;
      libTrajLegend.appendChild(item);
    });
    skill.trajPaths.forEach((seg) => {
      if (seg.dot) {
        libTrajSvg.appendChild(
          svgEl("circle", { cx: seg.dot[0], cy: seg.dot[1], r: "1.7", fill: seg.color, stroke: "#fff", "stroke-width": "0.7" })
        );
      }
      if (seg.endDot) {
        libTrajSvg.appendChild(
          svgEl("circle", { cx: seg.endDot[0], cy: seg.endDot[1], r: "1.7", fill: seg.color, stroke: "#fff", "stroke-width": "0.7" })
        );
      }
    });
    libExecVideo.poster = skill.trajImg;
    const videoChanged = libExecVideo.getAttribute("src") !== skill.execVideo;
    if (videoChanged) {
      libExecVideo.src = skill.execVideo;
      libExecVideo.load();
    }
    if (play || videoChanged) {
      libExecVideo.currentTime = 0;
      watchVideo(libExecVideo);
    }
  }

  function renderLibExp(exp) {
    if (!exp) {
      libExpContent.classList.add("hidden");
      libExpStub.classList.add("hidden");
      return;
    }
    if (!exp.ready) {
      libExpContent.classList.add("hidden");
      libExpStub.classList.remove("hidden");
      libExpStub.textContent = `Structured experience entry for "${exp.title}" will be populated after layout confirmation.`;
      return;
    }
    libExpStub.classList.add("hidden");
    libExpContent.classList.remove("hidden");
    libExpContent.innerHTML = exp.slots
      .map(
        (s) => `
      <div class="lib-exp-slot">
        <div class="lib-exp-slot-k">${s.k}</div>
        <div class="lib-exp-slot-v">${s.v}</div>
      </div>`
      )
      .join("");
  }

  function selectLibScene(sceneId, play = false, preferredSkill = null) {
    curLibScene = sceneId;
    const data = LIB_DATA[sceneId] || { skills: [], experiences: [] };
    libSceneTabs.forEach((t) => {
      const on = t.dataset.libScene === sceneId;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
    });

    libSkillPills.innerHTML = "";
    const selected = data.skills.find(sk => sk.id === preferredSkill) || data.skills[0];
    data.skills.forEach((sk) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lib-pill" + (sk === selected ? " active" : "") + (sk.ready ? "" : " is-stub");
      btn.textContent = sk.id;
      btn.addEventListener("click", () => {
        libSkillPills.querySelectorAll(".lib-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        libraryPlaybackRequested = true;
        renderLibSkill(sk, true);
      });
      libSkillPills.appendChild(btn);
    });
    renderLibSkill(selected || null, play);

    libExpPills.innerHTML = "";
    const firstExperience = data.experiences[0];
    let activeExpId = firstExperience?.id ?? null;
    data.experiences.forEach((ex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lib-pill" + (ex === firstExperience ? " active" : "") + (ex.ready ? "" : " is-stub");
      btn.innerHTML = `<span>${ex.title}</span><span class="lib-exp-caret" aria-hidden="true">&#9662;</span>`;
      btn.addEventListener("click", () => {
        if (activeExpId === ex.id) {
          activeExpId = null;
          btn.classList.remove("active");
          renderLibExp(null);
        } else {
          activeExpId = ex.id;
          libExpPills.querySelectorAll(".lib-pill").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          renderLibExp(ex);
        }
      });
      libExpPills.appendChild(btn);
    });
    renderLibExp(firstExperience);
  }

  libSceneTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      libraryPlaybackRequested = true;
      selectLibScene(tab.dataset.libScene, true);
    });
  });
  document.querySelectorAll('a[href="#consolidate-experience-and-commit-skills"]').forEach(link => {
    link.addEventListener("click", () => {
      libraryPlaybackRequested = true;
      const skill = LIB_DATA[curLibScene]?.skills.find(sk => sk.id === selectedLibSkill);
      if (skill) renderLibSkill(skill, true);
    });
  });

  if (libSkillPills) {
    fetch("assets/method/library_data.json?v=application-condition")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json && typeof json === "object") {
          Object.assign(LIB_DATA, json);
        }
      })
      .catch(() => {})
      .finally(() => selectLibScene(curLibScene, libraryPlaybackRequested, selectedLibSkill));
  }

  // Module 4: Comparison with Baselines (Fig. 5 Editorial SVG Bar Charts + Synchronized Rise)
  const blStage = document.getElementById("quantitative-comparison");
  // Keep native scrubbing available without covering the footage when idle.
  const hoverPlayers = [...document.querySelectorAll("#lib-exec-video, #qualitative-comparison video, #real-world-transfer video")];
  hoverPlayers.forEach(video => {
    let hovered = video.matches(":hover") && matchMedia("(hover: hover)").matches;
    let tapped = false;
    let keyboard = false;
    const updateControls = () => {
      video.controls = hovered || tapped || keyboard || document.fullscreenElement === video;
    };
    video.tabIndex = 0;
    video.addEventListener("pointerenter", e => {
      if (e.pointerType !== "touch") { hovered = true; updateControls(); }
    });
    video.addEventListener("pointerleave", e => {
      if (e.pointerType !== "touch") { hovered = false; updateControls(); }
    });
    video.addEventListener("focusin", () => { keyboard = video.matches(":focus-visible"); updateControls(); });
    video.addEventListener("keydown", () => { keyboard = true; updateControls(); });
    video.addEventListener("focusout", () => { keyboard = false; updateControls(); });
    document.addEventListener("pointerdown", e => {
      keyboard = false;
      tapped = e.pointerType === "touch" && e.composedPath().includes(video);
      updateControls();
    }, { capture: true, passive: true });
    document.addEventListener("fullscreenchange", updateControls);
    updateControls();
  });
  const example = document.getElementById("qualitative-comparison");
  if (example) {
    const players = Array.from(example.querySelectorAll("video"));
    const control = example.querySelector(".bl-group-play");
    const rates = Array.from(example.querySelectorAll("[data-bl-rate]"));
    let rate = defaultVideoRate;
    players.forEach(v => {
      v.defaultPlaybackRate = rate;
      v.playbackRate = rate;
    });
    let started = false;
    const update = () => {
      const playing = players.some(v => !v.paused && !v.ended);
      if (playing) started = true;
      control.textContent = !started ? "Play all" : playing ? "Pause all" :
        players.every(v => v.ended) ? "Replay all" : "Resume all";
    };
    example.querySelector(".bl-controls").hidden = false;
    rates.forEach(button => button.addEventListener("click", () => {
      rate = Number(button.dataset.blRate);
      players.forEach(v => { v.defaultPlaybackRate = rate; v.playbackRate = rate; });
      rates.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    }));
    control.addEventListener("click", () => {
      if (started && players.some(v => !v.paused && !v.ended)) {
        players.forEach(v => {
          cancelVideoStart(v);
          v.pause();
        });
      } else {
        const restart = !started || players.every(v => v.ended);
        started = true;
        players.forEach(v => {
          if (restart) v.currentTime = 0;
          v.playbackRate = rate;
          if (restart || !v.ended) v.play().catch(update);
        });
      }
      update();
    });
    players.forEach(v => ["play", "pause", "ended"].forEach(e => v.addEventListener(e, update)));
  }
  const blTooltip = document.getElementById("bl-tooltip");
  const BL_METHODS = [
    { key: "unirua", label: "uni-robot-agent", fill: "#c5bdd4", err: "#6d5b97" },
    { key: "online", label: "RoboEden-online", fill: "#88abc2", err: "#3d627a" },
    { key: "ours", label: "RoboEden-full (w/ self-practice in the digital replica)", fill: "#0f766e", err: "#084c47" },
  ];
  const BL_HORIZONS = ["Short", "Medium", "Long"];
  const BL_CHARTS = [
    {
      svgId: "bl-svg-success",
      unit: "%",
      yMax: 112,
      ticks: [0, 25, 50, 75, 100],
      decimals: 1,
      data: [
        // Short, Medium, Long: [UniRUA, RoboEden-online, RoboEden]
        [[52.08, 9.46], [60.42, 9.46], [97.92, 2.08]],
        [[43.75, 9.79], [72.92, 9.46], [97.92, 2.08]],
        [[37.50, 8.97], [68.75, 10.26], [100.0, 0.0]],
      ],
    },
    {
      svgId: "bl-svg-time",
      unit: "s",
      yMax: 980,
      ticks: [0, 300, 600, 900],
      decimals: 0,
      data: [
        [[271.09, 8.05], [173.79, 12.88], [102.28, 9.13]],
        [[503.08, 17.03], [373.63, 26.48], [263.20, 21.86]],
        [[851.07, 16.48], [687.25, 55.02], [489.58, 23.73]],
      ],
    },
    {
      svgId: "bl-svg-tokens",
      unit: "k",
      yMax: 205,
      ticks: [0, 50, 100, 150, 200],
      decimals: 1,
      data: [
        [[38.05, 1.89], [22.47, 1.84], [15.93, 1.51]],
        [[82.86, 4.04], [56.99, 4.41], [45.17, 3.95]],
        [[156.12, 5.16], [123.98, 13.68], [105.29, 8.15]],
      ],
    },
  ];

  function renderBaselineChart(cfg) {
    const svg = document.getElementById(cfg.svgId);
    if (!svg) return;
    svg.innerHTML = "";
    const W = 380, H = 250;
    const padL = 42, padR = 12, padT = 16, padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const baseY = padT + plotH;
    const yOf = (v) => baseY - (v / cfg.yMax) * plotH;

    // Give only our series a tonal highlight; the plot scale and bar geometry stay shared.
    const highlightId = cfg.svgId + "-ours-fill";
    const defs = svgEl("defs", {});
    const highlight = svgEl("linearGradient", { id: highlightId, x1: "0%", y1: "0%", x2: "0%", y2: "100%" });
    highlight.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#20857c" }));
    highlight.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#0d6b64" }));
    defs.appendChild(highlight);
    svg.appendChild(defs);

    // Horizontal hairline gridlines + Y-axis labels
    cfg.ticks.forEach((tk) => {
      const y = yOf(tk);
      svg.appendChild(
        svgEl("line", {
          x1: padL,
          y1: y.toFixed(1),
          x2: W - padR,
          y2: y.toFixed(1),
          stroke: tk === 0 ? "#cbd5e1" : "#eef2f1",
          "stroke-width": tk === 0 ? "1.1" : "1",
        })
      );
      const t = svgEl("text", {
        x: padL - 7,
        y: (y + 3.8).toFixed(1),
        "text-anchor": "end",
        "font-size": "11",
        fill: "#737373",
      });
      t.textContent = String(tk);
      svg.appendChild(t);
    });

    // Left Y-axis spine
    svg.appendChild(
      svgEl("line", {
        x1: padL,
        y1: padT,
        x2: padL,
        y2: baseY,
        stroke: "#cbd5e1",
        "stroke-width": "1.1",
      })
    );

    const groupW = plotW / 3;
    const barW = 25;
    const barGap = 5;
    const clusterW = barW * 3 + barGap * 2;

    cfg.data.forEach((group, gIdx) => {
      const gx = padL + gIdx * groupW + (groupW - clusterW) / 2;
      const centerX = padL + (gIdx + 0.5) * groupW;

      // X-axis horizon label
      const xl = svgEl("text", {
        x: centerX.toFixed(1),
        y: (baseY + 20).toFixed(1),
        "text-anchor": "middle",
        "font-size": "12",
        "font-weight": "500",
        fill: "#404040",
      });
      xl.textContent = BL_HORIZONS[gIdx];
      svg.appendChild(xl);

      group.forEach(([val, se], mIdx) => {
        const meth = BL_METHODS[mIdx];
        const isOurs = meth.key === "ours";
        const bx = gx + mIdx * (barW + barGap);
        const by = yOf(val);
        const bh = Math.max(0.5, baseY - by);

        const rect = svgEl("rect", {
          class: isOurs ? "bl-bar-rect bl-ours-bar" : "bl-bar-rect",
          x: bx.toFixed(1),
          y: by.toFixed(1),
          width: barW,
          height: bh.toFixed(1),
          rx: "3",
          fill: isOurs ? `url(#${highlightId})` : meth.fill,
          style: `transform-origin: ${(bx + barW / 2).toFixed(1)}px ${baseY.toFixed(1)}px`,
        });

        // Hover tooltip
        rect.addEventListener("mouseenter", () => {
          if (!blTooltip || !blStage) return;
          const sr = blStage.getBoundingClientRect();
          const rr = rect.getBoundingClientRect();
          const valStr = cfg.decimals ? val.toFixed(cfg.decimals) : Math.round(val);
          const seStr = cfg.decimals ? se.toFixed(cfg.decimals) : Math.round(se);
          blTooltip.innerHTML = `<strong>${meth.label}</strong> &middot; ${BL_HORIZONS[gIdx]}<br>${valStr} &plusmn; ${seStr}${cfg.unit}`;
          blTooltip.style.left = `${rr.left + rr.width / 2 - sr.left}px`;
          blTooltip.style.top = `${rr.top - sr.top}px`;
          blTooltip.classList.add("visible");
        });
        rect.addEventListener("mouseleave", () => {
          if (blTooltip) blTooltip.classList.remove("visible");
        });
        svg.appendChild(rect);

        // Standard error bar (clamped cleanly at y=0..yMax)
        const loY = yOf(Math.max(0, val - se));
        const hiY = yOf(Math.min(cfg.yMax, val + se));
        const cx = bx + barW / 2;
        const eg = svgEl("g", { class: "bl-err-group" });
        if (se > 0.01) {
          eg.appendChild(
            svgEl("line", { x1: cx.toFixed(1), y1: loY.toFixed(1), x2: cx.toFixed(1), y2: hiY.toFixed(1), stroke: meth.err, "stroke-width": "1.5" })
          );
          eg.appendChild(
            svgEl("line", { x1: (cx - 4).toFixed(1), y1: hiY.toFixed(1), x2: (cx + 4).toFixed(1), y2: hiY.toFixed(1), stroke: meth.err, "stroke-width": "1.5" })
          );
          eg.appendChild(
            svgEl("line", { x1: (cx - 4).toFixed(1), y1: loY.toFixed(1), x2: (cx + 4).toFixed(1), y2: loY.toFixed(1), stroke: meth.err, "stroke-width": "1.5" })
          );
        } else {
          eg.appendChild(
            svgEl("line", { x1: (cx - 4).toFixed(1), y1: by.toFixed(1), x2: (cx + 4).toFixed(1), y2: by.toFixed(1), stroke: meth.err, "stroke-width": "1.5" })
          );
        }
        svg.appendChild(eg);

        // Value label above every bar (bold teal for RoboEden, subtle matching ink for baselines)
        const vl = svgEl("text", {
          class: isOurs ? "bl-val-label bl-ours-value" : "bl-val-label",
          x: cx.toFixed(1),
          y: (hiY - 5).toFixed(1),
          "text-anchor": "middle",
          "font-size": "9.5",
          "font-weight": "500",
          fill: meth.err,
        });
        vl.textContent =
          cfg.unit === "%"
            ? val >= 99.95
              ? "100"
              : val.toFixed(1)
            : cfg.decimals
              ? val.toFixed(cfg.decimals)
              : String(Math.round(val));
        svg.appendChild(vl);
      });
    });
  }

  BL_CHARTS.forEach(renderBaselineChart);

  let blPlayedOnce = false;
  function triggerBaselineAnim() {
    if (!blStage) return;
    blStage.classList.remove("is-animated");
    void blStage.offsetWidth; // force reflow so bars cleanly reset & rise together
    requestAnimationFrame(() => blStage.classList.add("is-animated"));
  }

  const navBaselines = document.getElementById("nav-baselines");
  document.querySelectorAll("#nav-baselines, [data-nav-baselines]").forEach((el) => {
    el.addEventListener("click", () => {
      blPlayedOnce = true;
      setTimeout(triggerBaselineAnim, 260);
    });
  });

  // One-click BibTeX copy button
  const bibCopyBtn = document.getElementById("bib-copy-btn");
  const bibCode = document.getElementById("bib-code");
  if (bibCopyBtn && bibCode) {
    bibCopyBtn.addEventListener("click", () => {
      const text = bibCode.textContent.trim();
      const markCopied = () => {
        bibCopyBtn.textContent = "Copied";
        bibCopyBtn.classList.add("copied");
        setTimeout(() => {
          bibCopyBtn.textContent = "Copy BibTeX";
          bibCopyBtn.classList.remove("copied");
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(() => {});
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        markCopied();
      }
    });
  }

  // Clickable info popover for RoboEden-online ablation
  const blOnlineBtn = document.getElementById("bl-online-info-btn");
  const blOnlinePop = document.getElementById("bl-online-popover");
  if (blOnlineBtn && blOnlinePop) {
    blOnlineBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = blOnlinePop.classList.toggle("hidden") === false;
      blOnlineBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (!blOnlinePop.classList.contains("hidden") && !blOnlinePop.contains(e.target) && e.target !== blOnlineBtn) {
        blOnlinePop.classList.add("hidden");
        blOnlineBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (blStage && "IntersectionObserver" in window) {
    const io4 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !blPlayedOnce) {
            blPlayedOnce = true;
            triggerBaselineAnim();
          }
        });
      },
      { threshold: 0.25 }
    );
    io4.observe(blStage);
  }
});
