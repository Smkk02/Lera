
const app = document.querySelector("#app");

let currentScreen = 0;
let isTransitioning = false;

function renderScreen(number) {
  currentScreen = number;

  if (number === 0) {
    app.innerHTML = `
      <section class="screen welcome-screen" id="welcome-screen">
        <div class="welcome-content">
          <h1 class="opening-title">не грусти</h1>

          <div class="envelope-scene" id="envelope-scene" role="button" tabindex="0" aria-label="Открыть конверт">
            <div class="envelope">
              <div class="envelope-back"></div>

              <div class="envelope-letter">
                <span class="letter-mark">L</span>
              </div>

              <div class="envelope-front"></div>

              <div class="envelope-flap"></div>

              <div class="envelope-seal">
                <span>L</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    const envelope = document.querySelector("#envelope-scene");

    envelope.addEventListener("click", openEnvelope);
    envelope.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEnvelope();
      }
    });

    return;
  }

  if (number === 1) {
    app.innerHTML = `
      <section class="screen message-screen" id="message-screen">
        <div class="message-content">
          <div class="message-decoration"></div>

          <article class="message">
            <p>Ты реально красивая девочка.</p>

            <p>И я не выёбываюсь, с тобой за такое малое время я будто стал самим собой. За столь короткое время ты уже стала мне другом. Как будто я тебя знаю не час, а уже неделю, я хз, как это объяснить.</p>

            <p>Ну а тот хуесос пусть идёт нахуй. Он тебя ни грамма не достоин.</p>

            <p>Завтра жду. Погуляем, поболтаем, словим ахуенный вайбик.</p>

            <p class="message-ending">Обнял, поднял.</p>
          </article>

          <div class="continue-hint" aria-hidden="true">
            <span></span>
          </div>
        </div>
      </section>
    `;

    const messageScreen = document.querySelector("#message-screen");

    messageScreen.addEventListener("click", () => {
      if (!isTransitioning) transitionScreen(2);
    });

    return;
  }

  if (number === 2) {
    app.innerHTML = `
      <section class="screen final-screen" id="final-screen">
        <div class="final-content">
          <div class="bouquet" id="bouquet">
            <svg class="lily lily-one" viewBox="0 0 180 240" aria-hidden="true">
              <path class="stem" d="M91 226 C88 175 102 125 91 68"/>
              <path class="leaf" d="M91 178 C53 146 27 159 25 173 C47 188 68 188 91 178Z"/>
              <path class="leaf" d="M94 153 C126 119 153 132 157 146 C139 165 116 166 94 153Z"/>
              <g class="flower">
                <path class="petal" d="M91 91 C55 66 48 28 69 18 C88 10 96 49 91 91Z"/>
                <path class="petal" d="M91 91 C103 49 133 18 148 34 C164 52 127 83 91 91Z"/>
                <path class="petal" d="M91 91 C135 81 170 95 163 116 C155 137 116 113 91 91Z"/>
                <path class="petal" d="M91 91 C123 122 125 158 103 161 C81 163 79 120 91 91Z"/>
                <path class="petal" d="M91 91 C63 127 27 135 20 114 C14 93 57 83 91 91Z"/>
                <path class="petal" d="M91 91 C47 77 26 45 45 31 C63 18 82 59 91 91Z"/>
                <circle class="flower-center" cx="91" cy="91" r="5"/>
                <path class="stamen" d="M91 89 L75 59 M92 89 L109 55 M89 91 L62 83 M94 91 L121 81"/>
                <circle class="pollen" cx="75" cy="59" r="2.5"/>
                <circle class="pollen" cx="109" cy="55" r="2.5"/>
                <circle class="pollen" cx="62" cy="83" r="2.5"/>
                <circle class="pollen" cx="121" cy="81" r="2.5"/>
              </g>
            </svg>

            <svg class="lily lily-two" viewBox="0 0 180 240" aria-hidden="true">
              <path class="stem" d="M89 228 C105 174 83 131 91 73"/>
              <path class="leaf" d="M96 178 C130 149 154 158 158 174 C139 190 114 190 96 178Z"/>
              <path class="leaf" d="M91 151 C57 121 32 134 30 149 C49 167 72 166 91 151Z"/>
              <g class="flower">
                <path class="petal" d="M91 91 C55 66 48 28 69 18 C88 10 96 49 91 91Z"/>
                <path class="petal" d="M91 91 C103 49 133 18 148 34 C164 52 127 83 91 91Z"/>
                <path class="petal" d="M91 91 C135 81 170 95 163 116 C155 137 116 113 91 91Z"/>
                <path class="petal" d="M91 91 C123 122 125 158 103 161 C81 163 79 120 91 91Z"/>
                <path class="petal" d="M91 91 C63 127 27 135 20 114 C14 93 57 83 91 91Z"/>
                <path class="petal" d="M91 91 C47 77 26 45 45 31 C63 18 82 59 91 91Z"/>
                <circle class="flower-center" cx="91" cy="91" r="5"/>
                <path class="stamen" d="M91 89 L75 59 M92 89 L109 55 M89 91 L62 83 M94 91 L121 81"/>
                <circle class="pollen" cx="75" cy="59" r="2.5"/>
                <circle class="pollen" cx="109" cy="55" r="2.5"/>
                <circle class="pollen" cx="62" cy="83" r="2.5"/>
                <circle class="pollen" cx="121" cy="81" r="2.5"/>
              </g>
            </svg>

            <svg class="lily lily-three" viewBox="0 0 180 240" aria-hidden="true">
              <path class="stem" d="M90 229 C80 174 104 130 91 70"/>
              <path class="leaf" d="M89 181 C52 151 29 163 27 178 C47 195 70 191 89 181Z"/>
              <path class="leaf" d="M93 155 C130 126 151 139 155 153 C137 170 112 169 93 155Z"/>
              <g class="flower">
                <path class="petal" d="M91 91 C55 66 48 28 69 18 C88 10 96 49 91 91Z"/>
                <path class="petal" d="M91 91 C103 49 133 18 148 34 C164 52 127 83 91 91Z"/>
                <path class="petal" d="M91 91 C135 81 170 95 163 116 C155 137 116 113 91 91Z"/>
                <path class="petal" d="M91 91 C123 122 125 158 103 161 C81 163 79 120 91 91Z"/>
                <path class="petal" d="M91 91 C63 127 27 135 20 114 C14 93 57 83 91 91Z"/>
                <path class="petal" d="M91 91 C47 77 26 45 45 31 C63 18 82 59 91 91Z"/>
                <circle class="flower-center" cx="91" cy="91" r="5"/>
                <path class="stamen" d="M91 89 L75 59 M92 89 L109 55 M89 91 L62 83 M94 91 L121 81"/>
                <circle class="pollen" cx="75" cy="59" r="2.5"/>
                <circle class="pollen" cx="109" cy="55" r="2.5"/>
                <circle class="pollen" cx="62" cy="83" r="2.5"/>
                <circle class="pollen" cx="121" cy="81" r="2.5"/>
              </g>
            </svg>

            <svg class="lily lily-four" viewBox="0 0 180 240" aria-hidden="true">
              <path class="stem" d="M90 228 C105 180 80 132 91 72"/>
              <path class="leaf" d="M94 178 C130 149 154 158 158 174 C139 190 114 190 94 178Z"/>
              <g class="flower">
                <path class="petal" d="M91 91 C55 66 48 28 69 18 C88 10 96 49 91 91Z"/>
                <path class="petal" d="M91 91 C103 49 133 18 148 34 C164 52 127 83 91 91Z"/>
                <path class="petal" d="M91 91 C135 81 170 95 163 116 C155 137 116 113 91 91Z"/>
                <path class="petal" d="M91 91 C123 122 125 158 103 161 C81 163 79 120 91 91Z"/>
                <path class="petal" d="M91 91 C63 127 27 135 20 114 C14 93 57 83 91 91Z"/>
                <path class="petal" d="M91 91 C47 77 26 45 45 31 C63 18 82 59 91 91Z"/>
                <circle class="flower-center" cx="91" cy="91" r="5"/>
                <path class="stamen" d="M91 89 L75 59 M92 89 L109 55 M89 91 L62 83 M94 91 L121 81"/>
                <circle class="pollen" cx="75" cy="59" r="2.5"/>
                <circle class="pollen" cx="109" cy="55" r="2.5"/>
                <circle class="pollen" cx="62" cy="83" r="2.5"/>
                <circle class="pollen" cx="121" cy="81" r="2.5"/>
              </g>
            </svg>

            <div class="bouquet-ribbon"></div>
          </div>

          <div class="final-message">
            <p>И пусть дальше будет побольше поводов улыбаться.</p>
          </div>
        </div>

        <div class="petal-container" id="petal-container"></div>
      </section>
    `;

    createPetals();
    requestAnimationFrame(() => {
      document.querySelector(".bouquet")?.classList.add("bouquet-visible");
    });
  }
}

function openEnvelope() {
  if (isTransitioning || currentScreen !== 0) return;

  isTransitioning = true;

  const envelope = document.querySelector(".envelope");
  const title = document.querySelector(".opening-title");

  envelope?.classList.add("opening");
  title?.classList.add("title-fade");

  setTimeout(() => {
    const screen = document.querySelector("#welcome-screen");
    screen?.classList.add("screen-leave");
  }, 1250);

  setTimeout(() => {
    isTransitioning = false;
    renderScreen(1);
  }, 1900);
}

function transitionScreen(nextScreen) {
  if (isTransitioning) return;

  isTransitioning = true;

  const screen = document.querySelector(".screen");
  screen?.classList.add("screen-leave");

  setTimeout(() => {
    isTransitioning = false;
    renderScreen(nextScreen);
  }, 750);
}

function createPetals() {
  const container = document.querySelector("#petal-container");
  if (!container) return;

  const amount = 24;

  for (let i = 0; i < amount; i++) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";

    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDelay = `${Math.random() * 12}s`;
    petal.style.animationDuration = `${9 + Math.random() * 9}s`;
    petal.style.setProperty("--drift", `${-45 + Math.random() * 90}px`);
    petal.style.opacity = `${0.25 + Math.random() * 0.55}`;

    container.appendChild(petal);
  }
}

renderScreen(0);
