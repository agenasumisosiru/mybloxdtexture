(() => {
  const style = document.createElement("style");
  style.textContent = `
    .loading-screen {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: grid;
      place-items: center;
      padding: 16px;
      background-color: #008080;
      background-image:
        radial-gradient(ellipse at 18% 20%, rgba(255, 255, 255, 0.12), transparent 32%),
        radial-gradient(ellipse at 82% 78%, rgba(0, 0, 0, 0.1), transparent 38%);
      transition: opacity 220ms ease, visibility 220ms ease;
    }

    .loading-screen.is-hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .loading-window {
      width: min(360px, 100%);
      overflow: hidden;
      border: 1px solid #003c74;
      border-radius: 8px 8px 4px 4px;
      background: #ece9d8;
      box-shadow:
        0 0 0 1px rgba(255, 255, 255, 0.65) inset,
        0 12px 32px rgba(0, 0, 0, 0.35);
    }

    .loading-titlebar {
      min-height: 30px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 4px 7px 4px 10px;
      color: #fff;
      background: linear-gradient(180deg, #3a93ff 0%, #1466d5 45%, #0053c9 100%);
      font: bold 13px Tahoma, "Segoe UI", sans-serif;
      text-shadow: 1px 1px #164b91;
    }

    .loading-titlebar-button {
      width: 21px;
      height: 20px;
      display: grid;
      place-items: center;
      border: 1px solid #fff;
      border-radius: 3px;
      background: linear-gradient(180deg, #ff8b72, #d52209 55%, #a80000);
      box-shadow: 0 0 0 1px #7f1308;
      font: bold 14px Arial, sans-serif;
      line-height: 1;
    }

    .loading-body {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
      padding: 22px 28px 24px;
      font-family: Tahoma, "Segoe UI", sans-serif;
    }

    .loading-icon {
      width: 112px;
      height: 112px;
      object-fit: contain;
      filter: drop-shadow(0 4px 5px rgba(0, 0, 0, 0.2));
    }

    .loading-label {
      margin: 0;
      color: #222;
      font-size: 13px;
      text-align: center;
    }

    .loading-progress {
      width: 100%;
      height: 18px;
      padding: 2px;
      overflow: hidden;
      border: 1px solid #7f9db9;
      background: #fff;
      box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.2);
    }

    .loading-progress-fill {
      width: 0;
      height: 100%;
      background: repeating-linear-gradient(
        90deg,
        #2f8ee8 0 10px,
        transparent 10px 13px
      );
      transition: width 100ms linear;
    }

    @media (prefers-reduced-motion: reduce) {
      .loading-screen,
      .loading-progress-fill {
        transition: none;
      }
    }
  `;
  document.head.append(style);

  const loadingScreen = document.createElement("div");
  loadingScreen.className = "loading-screen";
  loadingScreen.id = "loadingScreen";
  loadingScreen.setAttribute("role", "status");
  loadingScreen.setAttribute("aria-live", "polite");
  loadingScreen.innerHTML = `
    <section class="loading-window">
      <div class="loading-titlebar">
        <span data-i18n="setupTitle">agenasu minecraft風texture - Setup.exe</span>
        <span class="loading-titlebar-button" aria-hidden="true">×</span>
      </div>
      <div class="loading-body">
        <img
          class="loading-icon"
          src="https://images.icon-icons.com/3053/PNG/512/minecraft_macos_bigsur_icon_189943.png"
          alt="Minecraft"
          width="112"
          height="112"
          fetchpriority="high"
        />
        <p class="loading-label" data-i18n="loadingLabel">読み込み中...</p>
        <div
          class="loading-progress"
          id="loadingProgress"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
          aria-label="読み込み状況"
          data-i18n-aria="loadingProgressAria"
        >
          <div class="loading-progress-fill" id="loadingProgressFill"></div>
        </div>
      </div>
    </section>
  `;
  document.body.prepend(loadingScreen);

  const loadingDuration = 10000;
  const loadingStartedAt = performance.now();
  const loadingProgress = document.getElementById("loadingProgress");
  const loadingProgressFill = document.getElementById("loadingProgressFill");

  function updateLoadingProgress(value) {
    const progress = Math.min(100, value);
    loadingProgress.setAttribute("aria-valuenow", String(progress));
    loadingProgressFill.style.width = `${progress}%`;
  }

  const loadingInterval = window.setInterval(() => {
    const elapsed = performance.now() - loadingStartedAt;
    updateLoadingProgress(Math.min(90, (elapsed / loadingDuration) * 90));
  }, 100);

  window.setTimeout(() => {
    window.clearInterval(loadingInterval);
    updateLoadingProgress(100);
    loadingScreen.classList.add("is-hidden");
  }, loadingDuration);
})();
