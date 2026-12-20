// Where each category's enquiries are emailed (via formsubmit.co; first submission asks the inbox owner to confirm).
const INBOX = { Investor: "", Franchisee: "", Customer: "" };
document.querySelectorAll("form.enq").forEach(f => f.addEventListener("submit", async e => {
  e.preventDefault();
  const s = f.querySelector(".status"), cat = f.dataset.category, to = INBOX[cat];
  if (!to) { s.textContent = "This form isn't connected yet. Please try again later."; return; }
  if (f.querySelector("[name=_honey]").value) return;
  s.textContent = "Sending...";
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(to), { method: "POST", headers: { Accept: "application/json" }, body: new FormData(f) });
    if (!r.ok) throw 0;
    f.reset(); s.textContent = "Thank you. We'll be in touch soon.";
  } catch (_) { s.textContent = "Sorry, that didn't send. Please try again."; }
}));
