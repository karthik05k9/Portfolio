const year = document.querySelector("#year");
const laTime = document.querySelector("#la-time");
const copyEmail = document.querySelector("#copy-email");

if (year) {
  year.textContent = new Date().getFullYear();
}

function updateLosAngelesTime() {
  if (!laTime) return;

  laTime.textContent = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
}

updateLosAngelesTime();
window.setInterval(updateLosAngelesTime, 60_000);

if (copyEmail) {
  copyEmail.addEventListener("click", async () => {
    const email = copyEmail.dataset.email;
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyEmail.textContent = "copied";
      window.setTimeout(() => {
        copyEmail.textContent = "copy";
      }, 1_500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
