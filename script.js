/* Nisha's Birthday Universe — interactive experience */
(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const rand = (min, max) => Math.random() * (max - min) + min;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const memories = [
    ["Ye smile kabhi mat change karna ❤️", "#ff6db7", "#5f278c"],
    ["Main character energy, always ✨", "#712c90", "#ff4fa0"],
    ["Our kind of beautiful chaos 🌸", "#371259", "#dd5fa8"],
    ["Good days, better company 🌙", "#25307c", "#a33d9d"],
    ["Iss moment ko frame kar lete hain 💫", "#bf4a85", "#4b1a68"],
    ["More laughs, more memories, always 🫶", "#7e316f", "#e67aad"]
  ];

  const reasons = [
    "Tum sabse caring ho.", "Tumhari smile genuinely priceless hai.", "Tum bina try kiye sabko happy kar deti ho.",
    "Tumhara heart bahut kind hai.", "Tumhari energy sabse alag hai.", "Tum har moment ko memorable bana deti ho.",
    "Tum best listener ho.", "Tumhari honesty refreshing hai.", "Tum beautifully weird ho—and that’s perfect.",
    "Tum chhoti cheezein bhi yaad rakhti ho.", "Tumhare saath silence bhi comfortable hai.", "Tum logon mein best dekh leti ho.",
    "Tum strong ho, even when you forget it.", "Tumhari laugh instant therapy hai.", "Tum always show up when it matters.",
    "Tum dreams ko seriously leti ho.", "Tum ordinary days ko special banati ho.", "Tum warmth ho, human form mein.",
    "Tum bilkul one of one ho.", "Aur sabse important—tum simply Nisha ho."
  ];

  const wishes = [
    "Hamesha khush rehna, dil se ❤️", "Kabhi apni beautiful smile mat khona.", "Tumhare saare dreams poore hon.",
    "Har subah ek nayi hope lekar aaye.", "Tumhe endless laughter mile.", "Tumhari life mein sirf green flags aayein.",
    "Har trip window seat wali ho ✈️", "Tumhe apna dream life mile.", "Bad hair days bhi cute lagen.",
    "Tumhara confidence har din grow kare.", "Har wish right time par poori ho.", "Tumhe peaceful nights aur exciting mornings milein.",
    "Tumhara inner child hamesha happy rahe.", "Tumhe woh love mile jo safe feel ho.", "Har playlist mein perfect song aaye.",
    "Tumhari coffee kabhi cold na ho ☕", "Tumhe spontaneous adventures milte rahein.", "Har photo tumhari favourite bane.",
    "Tum apne aap par hamesha proud raho.", "Duniya tumhari softness ko protect kare.", "Tumhe success ke saath sukoon bhi mile.",
    "Tumhari sparkle kabhi dim na ho.", "Har hard day ke baad easy days aayein.", "Tumhe reasons se zyada happiness mile.",
    "Aur humari dosti aise hi beautifully weird rahe 🫶"
  ];

  const compliments = [
    "Tumhari presence hi safe place jaisi hai.", "You make kindness look effortlessly cool.", "Tumhari eyes mein alag hi sparkle hai.",
    "You are sunshine with a little bit of moonlight.", "Tum sabse pyaari kind of chaos ho.", "Your heart is your prettiest feature.",
    "Tum kisi ka bhi mood better kar sakti ho.", "You are much stronger than you realise.", "Tumhari vibe copy nahi ho sakti.",
    "You listen with your whole heart.", "Tumhara sense of humour elite hai.", "You turn moments into memories.",
    "Tum real ho—and that is rare.", "Your smile deserves its own constellation.", "Tumhari loyalty pure gold hai.",
    "You carry warmth wherever you go.", "Tum graceful bhi ho aur goofy bhi. Perfect combo.", "Your dreams look good on you.",
    "Tum jaisi ho, kaafi se bhi zyada ho.", "You make people feel seen.", "Tumhari laugh favourite sound ban sakti hai.",
    "You have the softest heart and a brave soul.", "Tum always worth celebrating ho.", "You glow differently when you're happy.",
    "Tum ordinary bilkul bhi nahi ho.", "Your energy feels like a good song.", "Tumhara honesty wala charm unbeatable hai.",
    "You are a beautiful chapter in many lives.", "Tum magic ho, bas human outfit mein.", "The universe did excellent work with you."
  ];

  const photoFiles = ["photo-1.jpeg", "photo-2.jpeg", "photo-3.png", "photo-4.jpeg", "photo-5.png", "photo-6.png"];

  // Build repeatable content.
  $("#memorySlides").innerHTML = memories.map((m, i) => `
    <div class="swiper-slide memory-slide">
      <article class="memory-card" style="--tilt:${i % 2 ? 2 : -2}deg">
        <div class="memory-photo" style="--c1:${m[1]};--c2:${m[2]}">
          <img src="assets/images/${photoFiles[i]}" alt="Memory photo ${i + 1}">
          <i class="fa-regular fa-image"></i>
        </div>
      </article>
    </div>`).join("");

  $("#reasonGrid").innerHTML = reasons.map((reason, i) =>
    `<article class="reason-card reveal-card"><span>${String(i + 1).padStart(2, "0")}</span><p>${reason}</p></article>`
  ).join("");

  $("#constellation").innerHTML = compliments.map((text, i) =>
    `<button class="star-button" style="left:${(i * 37 + 7) % 96}%;top:${(i * 53 + 11) % 90}%;--speed:${rand(1, 2.8)}s" aria-label="Reveal compliment ${i + 1}" data-message="${text}"></button>`
  ).join("");

  $("#candles").innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<button class="candle" aria-label="Blow out candle ${i + 1}"><span class="flame"></span></button>`
  ).join("");

  $("#balloons").innerHTML = Array.from({ length: 10 }, (_, i) => {
    const colors = ["#ff4fa0", "#f4d790", "#8c5bdb", "#ff9bc9"];
    return `<i class="balloon" style="left:${i * 10 + rand(-2, 2)}%;--balloon:${colors[i % colors.length]};--duration:${rand(9, 16)}s;--delay:-${rand(0, 14)}s"></i>`;
  }).join("");

  // Animated star field.
  const sky = $("#skyCanvas");
  const skyCtx = sky.getContext("2d");
  let starField = [];
  const resizeSky = () => {
    const dpr = Math.min(devicePixelRatio, 2);
    sky.width = innerWidth * dpr;
    sky.height = innerHeight * dpr;
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    starField = Array.from({ length: Math.floor(innerWidth / 6) }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: rand(.2, 1.5), a: Math.random(), d: rand(.003, .014)
    }));
  };
  const drawSky = () => {
    skyCtx.clearRect(0, 0, innerWidth, innerHeight);
    starField.forEach(s => {
      s.a += s.d;
      if (s.a > 1 || s.a < .15) s.d *= -1;
      skyCtx.fillStyle = `rgba(255,245,255,${s.a})`;
      skyCtx.beginPath(); skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2); skyCtx.fill();
    });
    requestAnimationFrame(drawSky);
  };
  addEventListener("resize", resizeSky);
  resizeSky(); drawSky();

  // Custom soundtrack with a generated instrumental fallback.
  const customSong = $("#customSong");
  let selectedSongUrl = "";
  let usingCustomSong = false;
  let audioContext, masterGain, musicTimer, musicPlaying = false, noteIndex = 0;
  const melody = [261.63, 329.63, 392, 493.88, 440, 392, 329.63, 293.66];
  const guitarHarmony = [130.81, 164.81, 196, 164.81, 146.83, 196, 164.81, 146.83];
  function initAudio() {
    if (audioContext) return;
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioContext.createGain();
    masterGain.gain.value = .08;
    masterGain.connect(audioContext.destination);
  }
  function playPiano(freq, startTime) {
    if (!audioContext || !musicPlaying) return;
    const pianoGain = audioContext.createGain();
    const warmTone = audioContext.createOscillator();
    const shimmer = audioContext.createOscillator();
    warmTone.type = "triangle";
    shimmer.type = "sine";
    warmTone.frequency.value = freq;
    shimmer.frequency.value = freq * 2;
    pianoGain.gain.setValueAtTime(.0001, startTime);
    pianoGain.gain.exponentialRampToValueAtTime(.11, startTime + .025);
    pianoGain.gain.exponentialRampToValueAtTime(.001, startTime + 2.3);
    warmTone.connect(pianoGain);
    shimmer.connect(pianoGain);
    pianoGain.connect(masterGain);
    warmTone.start(startTime);
    shimmer.start(startTime);
    warmTone.stop(startTime + 2.35);
    shimmer.stop(startTime + 2.35);
  }
  function playGuitar(freq, startTime) {
    if (!audioContext || !musicPlaying) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    osc.type = "sawtooth";
    osc.frequency.value = freq;
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1700, startTime);
    filter.frequency.exponentialRampToValueAtTime(420, startTime + 1.7);
    gain.gain.setValueAtTime(.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(.045, startTime + .012);
    gain.gain.exponentialRampToValueAtTime(.001, startTime + 1.8);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    osc.start(startTime);
    osc.stop(startTime + 1.85);
  }
  function playDuetStep() {
    if (!audioContext || !musicPlaying) return;
    const step = noteIndex % melody.length;
    const now = audioContext.currentTime;
    playPiano(melody[step], now);
    playGuitar(guitarHarmony[step], now + .16);
    noteIndex += 1;
  }
  function setMusic(playing, restart = false) {
    initAudio();
    if (restart) {
      noteIndex = 0;
      customSong.currentTime = 0;
    }
    musicPlaying = playing;
    $("#musicToggle i").className = `fa-solid fa-${playing ? "volume-high" : "volume-xmark"}`;
    clearInterval(musicTimer);
    if (!playing) {
      customSong.pause();
      usingCustomSong = false;
      return;
    }
    audioContext.resume();
    customSong.play().then(() => {
      usingCustomSong = true;
      clearInterval(musicTimer);
    }).catch(() => {
      usingCustomSong = false;
      playDuetStep();
      musicTimer = setInterval(playDuetStep, 900);
    });
  }

  // Loader opens the experience with a user gesture.
  document.body.classList.add("no-scroll");
  $("#enterExperience").addEventListener("click", () => {
    setMusic(true, true);
    document.body.classList.remove("no-scroll");
    if (window.gsap) gsap.to("#loader", { opacity: 0, duration: 1.2, ease: "power2.inOut", onComplete: () => $("#loader").remove() });
    else $("#loader").remove();
  });

  $("#musicToggle").addEventListener("click", () => setMusic(!musicPlaying));
  $("#songPicker").addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    if (selectedSongUrl) URL.revokeObjectURL(selectedSongUrl);
    selectedSongUrl = URL.createObjectURL(file);
    customSong.src = selectedSongUrl;
    setMusic(true, true);
    showToast(`${file.name} ab poori website par play hoga 🎵`);
  });

  // Full-page vertical slide navigation.
  const mainScroller = $("main");
  const slides = $$(".section");
  let currentSlide = 0;
  function updateSlideControls(index) {
    currentSlide = Math.max(0, Math.min(slides.length - 1, index));
    $("#slideCounter").textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    $("#prevSlide").disabled = currentSlide === 0;
    $("#nextSlide").disabled = currentSlide === slides.length - 1;
  }
  function goToSlide(index) {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    slides[next].scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start", inline: "nearest" });
    updateSlideControls(next);
  }
  $("#prevSlide").addEventListener("click", () => goToSlide(currentSlide - 1));
  $("#nextSlide").addEventListener("click", () => goToSlide(currentSlide + 1));
  addEventListener("keydown", event => {
    if (["INPUT", "BUTTON"].includes(document.activeElement.tagName)) return;
    if (event.key === "ArrowDown" || event.key === "PageDown") goToSlide(currentSlide + 1);
    if (event.key === "ArrowUp" || event.key === "PageUp") goToSlide(currentSlide - 1);
  });
  let slideScrollFrame = 0;
  mainScroller.addEventListener("scroll", () => {
    if (slideScrollFrame) return;
    slideScrollFrame = requestAnimationFrame(() => {
      slideScrollFrame = 0;
      const center = innerHeight / 2;
      let closest = 0, distance = Infinity;
      slides.forEach((slide, index) => {
        const rect = slide.getBoundingClientRect();
        const nextDistance = Math.abs(rect.top + Math.min(rect.height, innerHeight) / 2 - center);
        if (nextDistance < distance) { distance = nextDistance; closest = index; }
      });
      updateSlideControls(closest);
    });
  }, { passive: true });
  updateSlideControls(0);

  $$("[data-scroll]").forEach(button => button.addEventListener("click", () => {
    const target = $(button.dataset.scroll);
    goToSlide(slides.indexOf(target));
  }));

  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.defaults({ scroller: mainScroller });
    gsap.utils.toArray(".reveal").forEach(el => gsap.from(el, {
      y: 60, opacity: 0, filter: "blur(10px)", duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 82%", once: true }
    }));
    gsap.from(".hero-content > *", { y: 28, opacity: 0, duration: 1, stagger: .12, delay: .5, ease: "power3.out" });
    gsap.utils.toArray(".reveal-card").forEach((el, i) => gsap.from(el, {
      y: 35, opacity: 0, duration: .65, delay: (i % 4) * .06,
      scrollTrigger: { trigger: el, start: "top 92%", once: true }
    }));
    gsap.to(".hero-moon", { yPercent: 18, scale: 1.15, scrollTrigger: { trigger: ".hero", scrub: 1 } });
    gsap.to(".final-moon", { yPercent: 10, scrollTrigger: { trigger: ".finale", scrub: 1 } });
  }

  if (window.Typed) {
    new Typed("#typedWelcome", {
      strings: ["Hii Nisha ❤️<br><br>Aaj ka din sirf tumhare liye hai.<br>Isliye maine tumhare liye ek chhoti si magical duniya banayi hai."],
      typeSpeed: 28, startDelay: 600, showCursor: true
    });
  } else {
    $("#typedWelcome").innerHTML = "Hii Nisha ❤️<br><br>Aaj ka din sirf tumhare liye hai.<br>Isliye maine tumhare liye ek chhoti si magical duniya banayi hai.";
  }

  if (window.Swiper) {
    new Swiper(".memory-swiper", {
      slidesPerView: "auto", centeredSlides: true, grabCursor: true, loop: true, spaceBetween: 30,
      pagination: { el: ".swiper-pagination", clickable: true },
      autoplay: { delay: 2600, disableOnInteraction: false },
      effect: "coverflow", coverflowEffect: { rotate: 12, stretch: 0, depth: 120, modifier: 1, slideShadows: false }
    });
  }

  // Wish jar.
  let remainingWishes = [...wishes];
  $("#wishJar").addEventListener("click", () => {
    if (!remainingWishes.length) remainingWishes = [...wishes];
    const wish = remainingWishes.splice(Math.floor(Math.random() * remainingWishes.length), 1)[0];
    $("#wishCount").textContent = remainingWishes.length;
    if (window.gsap) {
      gsap.fromTo("#wishJar", { rotate: -4 }, { rotate: 4, repeat: 3, yoyo: true, duration: .08, clearProps: "transform" });
      gsap.fromTo("#wishNote", { y: 20, opacity: 0, rotate: 3 }, { y: 0, opacity: 1, rotate: -1, duration: .6 });
    }
    $("#wishNote").textContent = wish;
    burst(window.innerWidth / 2, window.innerHeight * .65, 25);
  });

  // Star compliments.
  $$(".star-button").forEach(star => star.addEventListener("click", () => {
    $("#starMessage").textContent = star.dataset.message;
    if (window.gsap) {
      gsap.fromTo("#starMessage", { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .5 });
      gsap.fromTo(star, { scale: 1 }, { scale: 3, opacity: 0, duration: .35, yoyo: true, repeat: 1 });
    }
  }));

  // Gift reveal and celebration.
  let giftOpened = false;
  $("#giftBox").addEventListener("click", () => {
    if (giftOpened) return;
    giftOpened = true;
    $("#giftBox").classList.add("open");
    $("#award").classList.add("show");
    burst(innerWidth / 2, innerHeight * .45, 180);
    showToast("Plot twist: tum hi gift ho ✨");
  });

  // Candles.
  $$(".candle").forEach(candle => candle.addEventListener("click", () => {
    candle.classList.add("out");
    const left = $$(".candle:not(.out)").length;
    $("#cakeStatus").textContent = left ? `${left} candle${left > 1 ? "s" : ""} aur… wish secret rakhna!` : "Wish made. Universe ne note kar liya. ❤️";
    if (!left) {
      $(".cake-section").classList.add("wished");
      burst(innerWidth / 2, innerHeight * .45, 120);
      setTimeout(() => showToast("Yaaay! Happy Birthday, Nisha! 🎉"), 350);
    }
  }));

  function burst(x, y, count = 100) {
    if (!window.confetti) return;
    confetti({
      particleCount: count, spread: 85, startVelocity: 38,
      origin: { x: x / innerWidth, y: y / innerHeight },
      colors: ["#FF4FA0", "#FF6DB7", "#F4D790", "#FFFFFF", "#8c5bdb"]
    });
  }

  // Canvas fireworks.
  const fw = $("#fireworksCanvas");
  const fwCtx = fw.getContext("2d");
  let particles = [], fireworksActive = false;
  const resizeFireworks = () => { fw.width = fw.clientWidth * Math.min(devicePixelRatio, 2); fw.height = fw.clientHeight * Math.min(devicePixelRatio, 2); };
  addEventListener("resize", resizeFireworks); resizeFireworks();
  function firework() {
    const dpr = Math.min(devicePixelRatio, 2), x = rand(.15, .85) * fw.width, y = rand(.15, .65) * fw.height;
    const hue = rand(300, 360);
    for (let i = 0; i < 55; i++) {
      const a = Math.PI * 2 * i / 55, speed = rand(1.2, 4.5) * dpr;
      particles.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: 1, hue });
    }
  }
  function drawFireworks() {
    fwCtx.clearRect(0, 0, fw.width, fw.height);
    particles = particles.filter(p => p.life > .02);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += .025; p.life *= .965;
      fwCtx.fillStyle = `hsla(${p.hue},100%,75%,${p.life})`;
      fwCtx.beginPath(); fwCtx.arc(p.x, p.y, 2, 0, Math.PI * 2); fwCtx.fill();
    });
    if (fireworksActive && Math.random() < .035) firework();
    requestAnimationFrame(drawFireworks);
  }
  drawFireworks();

  if (window.IntersectionObserver) {
    new IntersectionObserver(entries => {
      fireworksActive = entries[0].isIntersecting;
      if (fireworksActive) { firework(); burst(innerWidth / 2, innerHeight * .55, 100); }
    }, { threshold: .3 }).observe($("#celebration"));
  }
  $("#celebrateBtn").addEventListener("click", () => { firework(); firework(); burst(innerWidth / 2, innerHeight * .5, 220); });

  // Petals, cursor glow, ripples.
  if (!reducedMotion) setInterval(() => {
    const petal = document.createElement("i");
    petal.className = "petal";
    petal.textContent = Math.random() > .45 ? "♥" : "❀";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.fontSize = `${rand(8, 18)}px`;
    petal.style.setProperty("--drift", `${rand(-130, 130)}px`);
    petal.style.animationDuration = `${rand(7, 13)}s`;
    $("#petals").appendChild(petal);
    setTimeout(() => petal.remove(), 14000);
  }, 780);

  let lastCursorMagic = 0;
  addEventListener("pointermove", e => {
    const glow = $(".cursor-glow");
    glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`;
    const now = Date.now();
    if (reducedMotion || e.pointerType === "touch" || now - lastCursorMagic < 38) return;
    lastCursorMagic = now;
    const magic = document.createElement("i");
    const isHeart = Math.random() > .5;
    magic.className = `cursor-particle${isHeart ? "" : " sparkle"}`;
    magic.textContent = isHeart ? "♥" : "✦";
    magic.style.left = `${e.clientX}px`;
    magic.style.top = `${e.clientY}px`;
    magic.style.fontSize = `${rand(8, 15)}px`;
    magic.style.setProperty("--x", `${rand(-13, 13)}px`);
    magic.style.setProperty("--y", `${rand(-13, 13)}px`);
    magic.style.setProperty("--x2", `${rand(-32, 32)}px`);
    magic.style.setProperty("--y2", `${rand(-48, -22)}px`);
    document.body.appendChild(magic);
    setTimeout(() => magic.remove(), 900);
  }, { passive: true });

  $$(".ripple").forEach(button => button.addEventListener("click", e => {
    const dot = document.createElement("span"), rect = button.getBoundingClientRect(), size = Math.max(rect.width, rect.height);
    dot.className = "ripple-dot"; dot.style.width = dot.style.height = `${size}px`;
    dot.style.left = `${e.clientX - rect.left - size / 2}px`; dot.style.top = `${e.clientY - rect.top - size / 2}px`;
    button.appendChild(dot); setTimeout(() => dot.remove(), 650);
  }));

  function showToast(message) {
    $("#toast").textContent = message; $("#toast").classList.add("show");
    clearTimeout(showToast.timer); showToast.timer = setTimeout(() => $("#toast").classList.remove("show"), 3000);
  }

  $("#replayBtn").addEventListener("click", () => {
    goToSlide(0);
    setMusic(true, true);
  });

  $("#downloadBtn").addEventListener("click", () => {
    const memory = `Happy Birthday, Nisha! ❤️🎉

I hope today brings you countless reasons to smile because you truly deserve every bit of happiness. Thank you for being such an amazing person and for spreading positivity wherever you go. Your kindness, your hard work, your dedication, and the way you always keep moving forward is genuinely inspiring.

May this new year of your life be filled with beautiful memories, endless laughter, good health, and lots of success. I hope every dream you've been working so hard for slowly turns into reality. There might be ups and downs on the journey, but I know you'll always come back stronger because that's the kind of person you are.

And one wish that I genuinely want to come true is seeing you achieve your biggest milestone—1 Million Subscribers! ❤️ I hope one day your channel reaches millions of people, your content gets the recognition it deserves, and you proudly receive that Golden Play Button. I know how much effort, patience, and consistency it takes, and I truly believe you'll make it.

Never stop believing in yourself, never lose that beautiful smile, and never let anyone make you doubt your potential. Keep shining, keep growing, and keep making people smile with everything you do.

May this birthday mark the beginning of your best chapter yet—filled with happiness, achievements, unforgettable memories, and endless blessings.

Once again, Happy Birthday, Nisha! 🥳🎂✨

Stay happy, stay blessed, and keep chasing your dreams. The best is yet to come. 💖🌸`;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([memory], { type: "text/plain" }));
    link.download = "A-Memory-For-Nisha.txt"; link.click();
    URL.revokeObjectURL(link.href);
    showToast("A little memory, saved forever 💌");
  });
})();
