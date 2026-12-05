
const JARVIS_CONFIG = {
backendUrl: "https://jarvis-backend.ligmaballs6776.workers.dev",
};

async function askJarvis(message) {
  if (!message || !message.trim()) {
    throw new Error("Please enter a message.");
  }

  if (!JARVIS_CONFIG.backendUrl) {
    throw new Error(
      "JARVIS AI is not connected yet. Backend setup is pending."
    );
  }

  const response = await fetch(JARVIS_CONFIG.backendUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message })
  });

  if (!response.ok) {
    throw new Error("JARVIS could not reach the AI service.");
  }

  const data = await response.json();

  if (typeof data.reply !== "string") {
    throw new Error("Invalid response from JARVIS backend.");
  }

  return data.reply;
}
