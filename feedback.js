const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");
const feedbackButton = feedbackForm.querySelector("button[type=submit]");

feedbackButton.disabled = false;
feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (feedbackButton.disabled) return;

  feedbackButton.disabled = true;
  feedbackStatus.textContent = "Sending…";
  const report = Object.fromEntries(new FormData(feedbackForm));

  try {
    const response = await fetch(feedbackForm.action, {
      method: "POST",
      credentials: "omit",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(report),
    });
    if (response.status === 429) {
      feedbackStatus.textContent = "Too many reports were sent. Try again in a few minutes.";
      return;
    }
    const result = await response.json();
    if (!response.ok || !result.accepted) {
      feedbackStatus.textContent = result.error || "Feedback could not be sent. Please try again.";
      return;
    }
    feedbackForm.reset();
    feedbackStatus.textContent = "Feedback sent. Thank you for trying livre.";
  } catch {
    feedbackStatus.textContent = "Feedback could not be sent. Please try again.";
  } finally {
    feedbackButton.disabled = false;
  }
});
