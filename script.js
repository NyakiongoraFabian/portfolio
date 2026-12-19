document.querySelector("#year").textContent = new Date().getFullYear();

const PROJECTS_STORAGE_KEY = "fabian-portfolio-projects";

function createCustomProject(project) {
  const article = document.createElement("article");
  article.className = "project custom-project";

  const link = document.createElement("a");
  link.className = "project-link";
  let projectUrl = "#contact";

  if (project.url) {
    try {
      const parsedUrl = new URL(project.url);
      if (["http:", "https:"].includes(parsedUrl.protocol)) {
        projectUrl = parsedUrl.href;
      }
    } catch {
      projectUrl = "#contact";
    }
  }

  link.href = projectUrl;
  link.setAttribute(
    "aria-label",
    projectUrl !== "#contact"
      ? `View ${project.title} project`
      : `Learn about ${project.title}`
  );

  if (projectUrl !== "#contact") {
    link.target = "_blank";
    link.rel = "noreferrer";
  }

  const visual = document.createElement("div");
  visual.className = "project-visual custom-project-visual";
  visual.style.setProperty("--project-color", project.color || "#c9fe57");

  const number = document.createElement("span");
  number.className = "project-number";
  number.textContent = "NEW";

  const title = document.createElement("strong");
  title.className = "custom-project-title";
  title.textContent = project.title;

  visual.append(number, title);

  const meta = document.createElement("div");
  meta.className = "project-meta";

  const copy = document.createElement("div");
  const heading = document.createElement("h3");
  heading.textContent = project.title;

  const category = document.createElement("p");
  category.textContent = project.category;

  copy.append(heading, category);

  if (project.description) {
    const description = document.createElement("p");
    description.className = "custom-project-description";
    description.textContent = project.description;
    copy.append(description);
  }

  const arrow = document.createElement("span");
  arrow.className = "project-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  meta.append(copy, arrow);
  link.append(visual, meta);
  article.append(link);

  return article;
}

function loadCustomProjects() {
  const grid = document.querySelector("#project-grid");

  if (!grid) {
    return;
  }

  let projects = [];

  try {
    projects = JSON.parse(localStorage.getItem(PROJECTS_STORAGE_KEY) || "[]");
  } catch {
    try {
      localStorage.removeItem(PROJECTS_STORAGE_KEY);
    } catch {
      // Storage may be disabled; the portfolio can still render its built-in work.
    }
    return;
  }

  if (!Array.isArray(projects)) {
    return;
  }

  projects.forEach((project) => {
    if (project && project.title && project.category) {
      grid.append(createCustomProject(project));
    }
  });
}

loadCustomProjects();

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
