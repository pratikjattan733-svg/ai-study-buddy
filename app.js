const tabs = document.querySelectorAll(".tab");
const question = document.getElementById("question");
const label = document.getElementById("promptLabel");
const submit = document.getElementById("submitBtn");
const result = document.getElementById("result");
const answer = document.getElementById("answer");
const status = document.getElementById("status");
const counter = document.getElementById("counter");
let mode = "explain";

tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
  tab.classList.add("active");
  tab.setAttribute("aria-selected", "true");
  mode = tab.dataset.mode;
  label.textContent = mode === "plan" ? "What subject or goal should your plan cover?" : "What topic would you like explained?";
  question.placeholder = mode === "plan"
    ? "Example: I have 3 days to revise business environment..."
    : "Example: Explain the 4 functions of management in simple words...";
  submit.innerHTML = mode === "plan" ? 'Create study plan <span>→</span>' : 'Generate answer <span>→</span>';
}));

question.addEventListener("input", () => counter.textContent = `${question.value.length} / 2000`);

submit.addEventListener("click", async () => {
  const text = question.value.trim();
  if (text.length < 3) {
    status.textContent = "Please enter a little more detail.";
    status.className = "status error";
    result.hidden = false;
    answer.textContent = "";
    return;
  }
  submit.disabled = true;
  submit.textContent = "Working...";
  result.hidden = false;
  status.className = "status";
  status.textContent = "Preparing your response...";
  answer.textContent = "";
  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: text, mode })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed.");
    answer.textContent = data.answer;
    status.textContent = data.demo ? "Demo response · Add a Gemini API key to enable live AI." : "AI response generated.";
  } catch (err) {
    status.textContent = err.message;
    status.className = "status error";
  } finally {
    submit.disabled = false;
    submit.innerHTML = mode === "plan" ? 'Create study plan <span>→</span>' : 'Generate answer <span>→</span>';
  }
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(answer.textContent);
    document.getElementById("copyBtn").textContent = "Copied!";
    setTimeout(() => document.getElementById("copyBtn").textContent = "Copy", 1400);
  } catch {
    document.getElementById("copyBtn").textContent = "Select to copy";
  }
});