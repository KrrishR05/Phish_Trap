const form = document.getElementById("phishing-form");
const input = document.getElementById("url");
const spinner = document.getElementById("spinner");
const resultBox = document.getElementById("resultBox");

// =========Replace with your Google Safe Browsing API key=========
const API_KEY = "AIzaSyCdFOxY3Of39K5cHm3W3NC6NyVYYtMHsAk";

// ================== URL SCAN FEATURE ==================
form.addEventListener("submit", async function (e) {
  e.preventDefault();
  const url = input.value.trim();

  if (!url) {
    showResult("neutral", "⚠️ Please enter a URL to scan.");
    return;
  }

  spinner.classList.remove("hidden");

  try {
    const response = await fetch(
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${API_KEY}`,
      {
        method: "POST",
        body: JSON.stringify({
          client: {
            clientId: "yourcompanyname",
            clientVersion: "1.5.2",
          },
          threatInfo: {
            threatTypes: ["MALWARE", "SOCIAL_ENGINEERING"],
            platformTypes: ["ANY_PLATFORM"],
            threatEntryTypes: ["URL"],
            threatEntries: [{ url }],
          },
        }),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();
    spinner.classList.add("hidden");

    if (data && data.matches && data.matches.length > 0) {
      // ❌ Unsafe
      showResult("unsafe", `🚨 The site <code>${url}</code> is flagged as <strong>unsafe</strong> by Google Safe Browsing.`);
    } else {
      // ✅ Safe
      showResult("safe", `✅ The site <code>${url}</code> appears safe.`);
    }
  } catch (err) {
    spinner.classList.add("hidden");
    showResult("neutral", "⚠️ Something went wrong while scanning. Please try again.");
    console.error(err);
  }
});

// ======= Show result inside resultBox =======
function showResult(status, message) {
  resultBox.classList.remove("hidden", "safe", "unsafe", "neutral");

  resultBox.innerHTML = `
    <div class="modal-box">
      <span class="close-btn" onclick="closeResult()">×</span>
      <p>${message}</p>
    </div>
  `;

  if (status === "safe") {
    resultBox.classList.add("safe");
  } else if (status === "unsafe") {
    resultBox.classList.add("unsafe");
  } else {
    resultBox.classList.add("neutral");
  }
}

// ======= Close result box =======
function closeResult() {
  resultBox.classList.add("hidden");
}
