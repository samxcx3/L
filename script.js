const button = document.querySelector("#open-letter");
const stage = document.querySelector(".letter-stage");
const letter = document.querySelector("#letter");
const hint = document.querySelector("#action-hint");
const intro = document.querySelector(".intro");
const photoInputs = document.querySelectorAll(".photo-input");
const loveNote = document.querySelector(".love-note");
const catMemePicker = document.querySelector(".cat-meme-picker");
const catMemeInputs = document.querySelectorAll(".cat-meme-input");
const photoMemories = document.querySelector(".photo-memories");
const bottomPageButton = document.querySelector("#open-bottom-page");
const bottomLetter = document.querySelector("#bottom-letter");
const questionToggle = document.querySelector("#question-toggle");
const loveCondition = document.querySelector("#love-condition");
const loveAnswerButtons = document.querySelectorAll(".love-answer");
const yesAnswerButton = document.querySelector(".love-answer--yes");
const noAnswerButton = document.querySelector(".love-answer--no");
const loveAnswerResponse = document.querySelector(".love-answer-response");
const emailNotificationStatus = document.querySelector(".email-notification-status");
const fireworks = document.querySelector(".fireworks");

async function sendEmailNotification(answer) {
  emailNotificationStatus.textContent = "Sending email notification…";
  loveAnswerButtons.forEach((answerButton) => {
    answerButton.disabled = true;
  });

  try {
    const response = await fetch("https://formspree.io/f/xnpvqyab", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answer }),
    });

    if (!response.ok) {
      throw new Error(`Notification request failed with status ${response.status}.`);
    }

    emailNotificationStatus.textContent = "Email notification sent.";
  } catch (error) {
    console.error("Email notification failed.", error);
    emailNotificationStatus.textContent = "Could not send the email. Please try again later.";
  } finally {
    loveAnswerButtons.forEach((answerButton) => {
      answerButton.disabled = false;
    });
  }
}

function clearFireworks() {
  fireworks.replaceChildren();
}

function startFireworks() {
  clearFireworks();

  const burstPositions = [
    { left: 14, top: 20 },
    { left: 32, top: 34 },
    { left: 50, top: 18 },
    { left: 68, top: 31 },
    { left: 86, top: 19 },
  ];

  burstPositions.forEach(({ left, top }, burstIndex) => {
    const burst = document.createElement("span");
    burst.className = "firework-burst";
    burst.style.left = `${left}%`;
    burst.style.top = `${top}%`;

    for (let sparkIndex = 0; sparkIndex < 16; sparkIndex += 1) {
      const spark = document.createElement("span");
      spark.className = "firework-spark";
      spark.style.setProperty("--angle", `${sparkIndex * 22.5}deg`);
      spark.style.setProperty(
        "--distance",
        `${65 + ((sparkIndex + burstIndex) % 3) * 20}px`,
      );
      spark.style.setProperty("--delay", `${burstIndex * 280}ms`);
      burst.append(spark);
    }

    fireworks.append(burst);
  });
}

button.addEventListener("click", () => {
  const isOpen = button.getAttribute("aria-expanded") === "true";

  button.setAttribute("aria-expanded", String(!isOpen));
  button.querySelector(".button-label").textContent = isOpen
    ? "OPEN"
    : "CLOSE";
  button.querySelector(".button-arrow").textContent = isOpen ? "↗" : "↙";
  stage.classList.toggle("is-open", !isOpen);
  loveNote.classList.toggle("letter-open", !isOpen);
  intro.classList.toggle("intro--hidden", !isOpen);
  intro.setAttribute("aria-hidden", String(!isOpen));
  letter.setAttribute("aria-hidden", String(isOpen));
  letter.inert = isOpen;
  letter.tabIndex = isOpen ? 0 : -1;
  catMemePicker.setAttribute("aria-hidden", String(!isOpen));
  catMemePicker.inert = !isOpen;
  photoMemories.hidden = isOpen;
  photoMemories.setAttribute("aria-hidden", String(isOpen));
  photoMemories.inert = isOpen;

  if (isOpen) {
    bottomLetter.hidden = true;
    bottomLetter.setAttribute("aria-hidden", "true");
    bottomLetter.inert = true;
    bottomPageButton.setAttribute("aria-expanded", "false");
    bottomPageButton.querySelector(".button-label").textContent = "SPOILER: THIS COMES WITH A QUESTION.";
    bottomPageButton.querySelector(".button-arrow").textContent = "↓";
    clearFireworks();
  }

  hint.textContent = isOpen
    ? "Whenever you are ready po"
    : "a little reminder, whenever you need it";
});

bottomPageButton.addEventListener("click", () => {
  const isOpen = bottomPageButton.getAttribute("aria-expanded") === "true";

  bottomPageButton.setAttribute("aria-expanded", String(!isOpen));
  bottomPageButton.querySelector(".button-label").textContent = isOpen
    ? "SPOILER: THIS COMES WITH A QUESTION."
    : "YOU OPEN IT!!?";
  bottomPageButton.querySelector(".button-arrow").textContent = isOpen ? "↓" : "↑";
  bottomLetter.hidden = isOpen;
  bottomLetter.setAttribute("aria-hidden", String(isOpen));
  bottomLetter.inert = isOpen;

  if (isOpen) {
    questionToggle.setAttribute("aria-expanded", "false");
    questionToggle.textContent = "Show the question";
    loveCondition.hidden = true;
    clearFireworks();
  } else if (yesAnswerButton.getAttribute("aria-pressed") === "true") {
    startFireworks();
  }
});

questionToggle.addEventListener("click", () => {
  const isExpanded = questionToggle.getAttribute("aria-expanded") === "true";

  questionToggle.setAttribute("aria-expanded", String(!isExpanded));
  questionToggle.textContent = isExpanded ? "Show the question" : "Hide the question";
  loveCondition.hidden = isExpanded;
});

loveAnswerButtons.forEach((answerButton) => {
  answerButton.addEventListener("click", () => {
    const answer = answerButton.dataset.answer;

    loveAnswerButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button === answerButton));
    });
    noAnswerButton.hidden = answer === "yes";

    loveAnswerResponse.textContent = answer === "yes"
      ? "Then my heart has found its safest place. I LOVE YOU BABYY <3"
      : "I will always understand — and I am grateful for your honesty.";

    sendEmailNotification(answer);

    if (answer === "yes") {
      startFireworks();
    } else {
      clearFireworks();
    }
  });
});

catMemeInputs.forEach((input, index) => {
  const upload = input.closest(".cat-meme-upload");
  const preview = upload.querySelector(".cat-meme-preview");
  const error = upload.querySelector(".cat-meme-error");
  let catMemeUrl = "";

  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;

    if (file.type !== "image/gif" && !file.name.toLowerCase().endsWith(".gif")) {
      error.textContent = "Please choose a GIF file.";
      error.hidden = false;
      return;
    }

    error.hidden = true;
    if (catMemeUrl) URL.revokeObjectURL(catMemeUrl);
    catMemeUrl = URL.createObjectURL(file);
    preview.src = catMemeUrl;
    preview.alt = `Selected cat meme GIF ${index + 1}`;
    input.setAttribute("aria-label", `Replace cat meme GIF ${index + 1}`);
  });
});

photoInputs.forEach((input, index) => {
  let previewUrl = "";

  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;

    const slot = input.closest(".photo-slot");
    const image = slot.querySelector(".photo-preview");
    const placeholder = slot.querySelector(".photo-placeholder");
    const error = slot.querySelector(".photo-error");

    if (!file.type.startsWith("image/")) {
      error.textContent = "Please choose an image file.";
      error.hidden = false;
      return;
    }

    error.hidden = true;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    image.src = previewUrl;
    image.alt = `Selected memory photo ${index + 1}`;
    image.hidden = false;
    placeholder.hidden = true;
    input.setAttribute("aria-label", `Replace photo ${index + 1}`);
  });
});
