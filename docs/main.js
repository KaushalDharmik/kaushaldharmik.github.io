// TODO Fill in the missing links and project statuses from the README.
const links = {
  resume: "",
  github: "",
  linkedin: "",
  email: "",
  documindCode: "",
  documindDemo: "",
  creditCode: "",
  creditDemo: "",
  crowdflowCode: "",
  crowdflowDemo: ""
};

const statuses = { documind: "", crowdflow: "" };

for (const link of document.querySelectorAll("[data-link]")) {
  const key = link.dataset.link;
  if (!links[key]) {
    link.remove();
    continue;
  }

  link.href = links[key];
  if (key === "email") {
    link.href = "mailto:" + links.email;
    link.textContent = links.email;
  }
  link.hidden = false;
}

for (const label of document.querySelectorAll("[data-status]")) {
  const status = statuses[label.dataset.status];
  if (status) {
    label.textContent = status;
    label.hidden = false;
  }
}

document.querySelector("footer time").textContent = new Date().getFullYear();

const menu = document.querySelector(".menu");
const navigation = document.querySelector("nav");
const mobile = matchMedia("(width < 700px)");
menu.hidden = false;

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
mobile.addEventListener("change", () => setMenu(false));
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
navigation.addEventListener("focusout", event => {
  if (!navigation.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

const accessKey = "TODO_ACCESS_KEY";
const form = document.querySelector("#contact form");
const submit = form.querySelector("button");
const notice = form.querySelector("[role=status]");
const configured = accessKey.trim() !== "" && !accessKey.startsWith("TODO_");

function showError(message) {
  notice.textContent = message;
  if (!links.email) return;

  const email = document.createElement("a");
  email.href = "mailto:" + links.email;
  email.textContent = links.email;
  notice.append(" Email ", email, ".");
}

if (configured) {
  form.elements.access_key.value = accessKey;
  submit.disabled = false;
  notice.textContent = "";
} else {
  showError("Message sending is currently unavailable.");
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!configured || submit.disabled || form.elements.botcheck.checked) return;
  if (!form.reportValidity()) return;

  const message = form.elements.message;
  if (message.value.trim().length < message.minLength || message.value.length > message.maxLength) {
    notice.textContent = "Please enter a message of 20 to 2,000 characters.";
    message.focus();
    return;
  }

  submit.disabled = true;
  submit.setAttribute("aria-busy", "true");
  notice.textContent = "Sending…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error("Submission failed");

    form.reset();
    notice.textContent = "Message sent. Thank you!";
  } catch {
    showError("Message not sent. Please try again.");
  } finally {
    submit.removeAttribute("aria-busy");
    submit.disabled = false;
  }
});

if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll("#work .label, #work h2, article, .split").forEach(element => {
    observer.observe(element);
  });
}
