const reportList = document.querySelector("#report-list");
const reportMap = document.querySelector("#report-map");
const drawer = document.querySelector(".report-drawer");
const backdrop = document.querySelector(".drawer-backdrop");
const form = document.querySelector("#report-form");
const success = document.querySelector(".form-success");
const previewTitle = document.querySelector("#preview-title");
const previewLocation = document.querySelector("#preview-location");
const previewIcon = document.querySelector(".preview-icon");

function renderReports() {
  reportList.innerHTML = demoReports.map((report, index) => `
    <article class="report-card" style="animation-delay:${index * 70}ms">
      <div class="report-card-top">
        <span class="report-category"><i style="background:${report.color}"></i>${report.category}</span>
        <span class="demo-label">Demo report</span>
      </div>
      <h3>${report.title}</h3>
      <p class="location">${report.location}</p>
      <div class="report-card-footer">
        <span class="status"><i style="background:var(--${report.statusColor})"></i>${report.status}</span>
        <time>${report.time}</time>
      </div>
    </article>
  `).join("");
}

function setView(view) {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  const showMap = view === "map";
  reportList.hidden = showMap;
  reportMap.hidden = !showMap;
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

document.querySelectorAll(".map-pin").forEach((pin) => {
  pin.addEventListener("click", () => {
    document.querySelectorAll(".map-pin").forEach((item) => item.classList.remove("active"));
    pin.classList.add("active");
    const report = demoReports.find((item) => item.id === Number(pin.dataset.report));
    const preview = document.querySelector(".map-preview");
    preview.style.opacity = "0";
    preview.style.transform = "translateY(8px)";
    window.setTimeout(() => {
      previewTitle.textContent = report.title;
      previewLocation.textContent = report.location;
      previewIcon.style.background = report.color;
      preview.style.opacity = "";
      preview.style.transform = "";
    }, 180);
  });
});

function openDrawer() {
  backdrop.hidden = false;
  drawer.setAttribute("aria-hidden", "false");
  window.requestAnimationFrame(() => {
    backdrop.classList.add("open");
    drawer.classList.add("open");
  });
  document.body.style.overflow = "hidden";
  window.setTimeout(() => drawer.querySelector("input").focus(), 380);
}

function closeDrawer() {
  backdrop.classList.remove("open");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  window.setTimeout(() => { backdrop.hidden = true; }, 300);
}

document.querySelectorAll("[data-open-report]").forEach((button) => button.addEventListener("click", openDrawer));
document.querySelectorAll("[data-close-report]").forEach((button) => button.addEventListener("click", closeDrawer));
document.querySelector(".drawer-close").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const id = `FLOW-${String(Math.floor(Math.random() * 900) + 100)}`;
  document.querySelector("#success-id").textContent = id;
  form.hidden = true;
  success.hidden = false;
});

const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");
menuButton.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".faq > button").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    answer.classList.toggle("open", !open);
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".rail-nav a")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });
sections.forEach((section) => observer.observe(section));

renderReports();
