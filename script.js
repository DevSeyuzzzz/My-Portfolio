/* LOADER */
(function () {
  const pct = document.getElementById("ldPct"),
    fill = document.getElementById("ldFill"),
    loader = document.getElementById("loader");
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 14;
    if (p >= 100) {
      p = 100;
      clearInterval(iv);
      setTimeout(() => loader.classList.add("hide"), 320);
    }
    pct.textContent = Math.floor(p);
    fill.style.width = p + "%";
  }, 70);
})();

/* NAV */
document
  .getElementById("hb")
  .addEventListener("click", () =>
    document.getElementById("mobNav").classList.toggle("show"),
  );
function closeNav() {
  document.getElementById("mobNav").classList.remove("show");
}
window.addEventListener("scroll", () => {
  document.getElementById("scrollTop").classList.toggle("show", scrollY > 500);
  let cur = "";
  document.querySelectorAll("section").forEach((s) => {
    if (scrollY >= s.offsetTop - 200) cur = s.id;
  });
  document
    .querySelectorAll(".nav-links a")
    .forEach((a) =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + cur),
    );
});

/* REVEAL */
const ro = new IntersectionObserver(
  (e) =>
    e.forEach((x) => {
      if (x.isIntersecting) x.target.classList.add("visible");
    }),
  { threshold: 0.1 },
);
document
  .querySelectorAll(".reveal,.reveal-left,.reveal-right")
  .forEach((el) => ro.observe(el));

/* SKILL BARS */
const so = new IntersectionObserver(
  (e) =>
    e.forEach((x) => {
      if (x.isIntersecting) x.target.style.width = x.target.dataset.width + "%";
    }),
  { threshold: 0.4 },
);
document.querySelectorAll(".skill-fill").forEach((f) => so.observe(f));

/* PROJECT DATA */
const PROJ_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MDAiIGhlaWdodD0iMzAwIiB2aWV3Qm94PSIwIDAgNjAwIDMwMCI+PHJlY3Qgd2lkdGg9IjYwMCIgaGVpZ2h0PSIzMDAiIGZpbGw9IiNmMGYwZjAiLz48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iNjAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTBlMGUwIiBzdHJva2Utd2lkdGg9IjEiLz48ZyBvcGFjaXR5PSIwLjMiPjxsaW5lIHgxPSIwIiB5MT0iMzAiIHgyPSI2MDAiIHkyPSIzMCIgc3Ryb2tlPSIjY2NjIiBzdHJva2Utd2lkdGg9IjEiLz48bGluZSB4MT0iMCIgeTE9IjYwIiB4Mj0iNjAwIiB5Mj0iNjAiIHN0cm9rZT0iI2NjYyIgc3Ryb2tlLXdpZHRoPSIxIi8+PGxpbmUgeDE9IjAiIHkxPSI5MCIgeDI9IjYwMCIgeTI9IjkwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIwIiB5MT0iMTIwIiB4Mj0iNjAwIiB5Mj0iMTIwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIwIiB5MT0iMTUwIiB4Mj0iNjAwIiB5Mj0iMTUwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIwIiB5MT0iMTgwIiB4Mj0iNjAwIiB5Mj0iMTgwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIwIiB5MT0iMjEwIiB4Mj0iNjAwIiB5Mj0iMjEwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIwIiB5MT0iMjQwIiB4Mj0iNjAwIiB5Mj0iMjQwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIwIiB5MT0iMjcwIiB4Mj0iNjAwIiB5Mj0iMjcwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIzMCIgeTE9IjAiIHgyPSIzMCIgeTI9IjMwMCIgc3Ryb2tlPSIjY2NjIiBzdHJva2Utd2lkdGg9IjEiLz48bGluZSB4MT0iNjAiIHkxPSIwIiB4Mj0iNjAiIHkyPSIzMDAiIHN0cm9rZT0iI2NjYyIgc3Ryb2tlLXdpZHRoPSIxIi8+PGxpbmUgeDE9IjkwIiB5MT0iMCIgeDI9IjkwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIxMjAiIHkxPSIwIiB4Mj0iMTIwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIxNTAiIHkxPSIwIiB4Mj0iMTUwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIxODAiIHkxPSIwIiB4Mj0iMTgwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIyMTAiIHkxPSIwIiB4Mj0iMjEwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIyNDAiIHkxPSIwIiB4Mj0iMjQwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIyNzAiIHkxPSIwIiB4Mj0iMjcwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIzMDAiIHkxPSIwIiB4Mj0iMzAwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIzMzAiIHkxPSIwIiB4Mj0iMzMwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIzNjAiIHkxPSIwIiB4Mj0iMzYwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSIzOTAiIHkxPSIwIiB4Mj0iMzkwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSI0MjAiIHkxPSIwIiB4Mj0iNDIwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSI0NTAiIHkxPSIwIiB4Mj0iNDUwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSI0ODAiIHkxPSIwIiB4Mj0iNDgwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSI1MTAiIHkxPSIwIiB4Mj0iNTEwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSI1NDAiIHkxPSIwIiB4Mj0iNTQwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjxsaW5lIHgxPSI1NzAiIHkxPSIwIiB4Mj0iNTcwIiB5Mj0iMzAwIiBzdHJva2U9IiNjY2MiIHN0cm9rZS13aWR0aD0iMSIvPjwvZz48dGV4dCB4PSIzMDAiIHk9IjEzNSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9Im1vbm9zcGFjZSIgZm9udC1zaXplPSIxMyIgZmlsbD0iI2FhYSI+UFJPSkVDVCBTQ1JFRU5TSE9UPC90ZXh0Pjx0ZXh0IHg9IjMwMCIgeT0iMTU4IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjExIiBmaWxsPSIjYmJiIj5SZXBsYWNlIHdpdGggeW91ciBpbWFnZTwvdGV4dD48L3N2Zz4=";
const CERT_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMjgwIiB2aWV3Qm94PSIwIDAgNDAwIDI4MCI+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSIyODAiIGZpbGw9IiNmNWY1ZjUiLz48cmVjdCB4PSIxMiIgeT0iMTIiIHdpZHRoPSIzNzYiIGhlaWdodD0iMjU2IiBmaWxsPSJub25lIiBzdHJva2U9IiNlMGUwZTAiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLWRhc2hhcnJheT0iNiw0Ii8+PHJlY3QgeD0iMjQiIHk9IjI0IiB3aWR0aD0iMzUyIiBoZWlnaHQ9IjIzMiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZThlOGU4IiBzdHJva2Utd2lkdGg9IjEiLz48dGV4dCB4PSIyMDAiIHk9IjEyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9Im1vbm9zcGFjZSIgZm9udC1zaXplPSIxMiIgZmlsbD0iI2JiYiI+Q0VSVElGSUNBVEUgSU1BR0U8L3RleHQ+PHRleHQgeD0iMjAwIiB5PSIxNDIiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMTAiIGZpbGw9IiNjY2MiPlJlcGxhY2Ugd2l0aCB5b3VyIGNlcnQgcGhvdG88L3RleHQ+PGNpcmNsZSBjeD0iMjAwIiBjeT0iMTcwIiByPSIxNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZGRkIiBzdHJva2Utd2lkdGg9IjEuNSIvPjx0ZXh0IHg9IjIwMCIgeT0iMTc2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjE0IiBmaWxsPSIjY2NjIj4rPC90ZXh0Pjwvc3ZnPg==";

const projects = [
  {
    type: "School Project · Web Application",
    title: "Lost and Found System",
    imgId: "proj-img-0",
    desc: "A campus-wide web application that allows students and staff to report lost or found items. Users can submit item details and track the status of their reports. An admin dashboard gives full control to verify, match, and resolve cases efficiently.",
    tags: ["JAVA", "MySQL", "Netbeans IDE"],
    features: [
      "Submit lost or found item reports with descriptions",
      "Search and filter items by category or status",
      "Admin dashboard for managing all submissions",
      "Status tracking: Pending → Matched → Resolved",
      "MySQL database for persistent data storage",
    ],
    github: "https://github.com/DevSeyuzzzz",
  },
  {
    type: "School Project · Management System",
    title: "Barangay Integrated Management System",
    imgId: "proj-img-1",
    desc: "A web-based system designed to digitize and streamline the daily operations of a local barangay unit. It handles resident record management, document request processing, and official report generation — replacing manual paper-based processes with an efficient digital workflow.",
    tags: ["PHP", "HTML", "CSS", "XAMPP", "MySQL", "JS"],
    features: [
      "Resident information management and records",
      "Document request processing (barangay clearance, certificates)",
      "Official reports and data summaries",
      "Role-based access for admin and staff",
      "Centralized database for all barangay data",
    ],
    github: "https://github.com/DevSeyuzzzz",
  },
];

const certs = [
  {
    title: "BITCON",
    imgId: "cert-img-0",
    issuer: "Batangas Information Technology Society",
    date: "APRIL 2025",
    category: "IOT,AI, AND CYBER SECURITY",
    desc: "This certification covers key topics from the BITCON Seminar, focusing on the intersection of Artificial Intelligence (AI), Cybersecurity, and the Internet of Things (IoT). It highlights how emerging technologies interact, the security risks associated with connected devices, and how AI can be leveraged for threat detection and system automation.",
  },
  {
    title: "DATABIZ",
    imgId: "cert-img-1",
    issuer: "Batangas Information Technology Society",
    date: "OCTOBER 2025",
    category: "AI AND ANALYTICS",
    desc: "This certification covers key concepts from the DATABIZ Seminar, focusing on Data Management, Artificial Intelligence (AI), and Business Analytics. It explores how modern organizations collect, structure, and transform raw data into actionable business intelligence using AI-driven analytical tools",
  },
  {
    title: "SETTING UP COMPUTER SERVER",
    imgId: "cert-img-2",
    issuer: "Tesda",
    date: "JULY 2026",
    category: "Networking and Computer System",
    desc: "Validates core competencies in deploying, configuring, and managing server operating systems, domain environments, and network services.",
  },
  {
    title: "INTRODUCTION TO CSS",
    imgId: "cert-img-3",
    issuer: "Tesda",
    date: "JULY 2026",
    category: "Networking and Computer System",
    desc: "Demonstrates fundamental skills in styling web interfaces, handling page layouts, typography, and applying responsive design concepts.",
  },
  {
    title: "SETTING UP COMPUTER NETWORKS",
    imgId: "cert-img-4",
    issuer: "Tesda",
    date: "JULY 2026",
    category: "Networking and Computer System",
    desc: "Covers local area network (LAN) setup, router and switch configuration, IP addressing schemes, and basic network security protocols.",
  },
  {
    title: "INSTALLING AND CONFIGURING COMPUTER SYSTEM",
    imgId: "cert-img-5",
    issuer: "Tesda",
    date: "JULY 2026",
    category: "Networking and Computer System",
    desc: "Certifies practical skills in hardware assembly, operating system installation, driver configuration, and basic troubleshooting techniques.",
  },
];

function openProject(i) {
  const p = projects[i];
  document.getElementById("mProjType").textContent = p.type;
  document.getElementById("mProjTitle").textContent = p.title;
  // grab actual src from the card image
  const cardImg = document.getElementById(p.imgId);
  document.getElementById("mProjImg").src = cardImg
    ? cardImg.src
    : PROJ_PLACEHOLDER;
  document.getElementById("mProjDesc").textContent = p.desc;
  document.getElementById("mProjGh").href = p.github;
  document.getElementById("mProjTags").innerHTML = p.tags
    .map((t) => `<span class="mtag">${t}</span>`)
    .join("");
  document.getElementById("mProjFeatures").innerHTML = p.features
    .map(
      (f) =>
        `<li><i class="fas fa-minus" style="font-size:.6rem;margin-top:5px;flex-shrink:0;color:var(--gray);"></i><span>${f}</span></li>`,
    )
    .join("");
  openModal("projModal");
}

function openCert(i) {
  const c = certs[i];
  document.getElementById("mCertTitle").textContent = c.title;
  const cardImg = document.getElementById(c.imgId);
  document.getElementById("mCertImg").src = cardImg
    ? cardImg.src
    : CERT_PLACEHOLDER;
  document.getElementById("mCertIssuer").textContent = c.issuer;
  document.getElementById("mCertDate").textContent = c.date;
  document.getElementById("mCertCat").textContent = c.category;
  document.getElementById("mCertDesc").textContent = c.desc;
  openModal("certModal");
}

function openModal(id) {
  document.getElementById(id).classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeModal(id) {
  document.getElementById(id).classList.remove("show");
  document.body.style.overflow = "";
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("projModal");
    closeModal("certModal");
  }
});

/* FORM */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
  btn.style.background = "#22c55e";
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = "";
    e.target.reset();
  }, 3000);
}
