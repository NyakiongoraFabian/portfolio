const STORAGE_KEY = "fabian-portfolio-projects";
const form = document.querySelector("#project-form");
const statusMessage = document.querySelector("#form-status");

if (!form || !statusMessage) {
  throw new Error("Project form elements are unavailable.");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const title = formData.get("title").trim();
  const category = formData.get("category").trim();
  const url = formData.get("url").trim();

  if (!title || !category) {
    statusMessage.textContent = "Please enter a project title and category.";
    return;
  }

  if (url) {
    try {
      const parsedUrl = new URL(url);
      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        throw new Error("Unsupported URL protocol");
      }
    } catch {
      statusMessage.textContent =
        "Please enter a complete URL beginning with http:// or https://.";
      return;
    }
  }

  const project = {
    title,
    category,
    url,
    color: formData.get("color"),
    description: formData.get("description").trim(),
  };

  let projects = [];

  try {
    projects = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    projects = [];
  }

  if (!Array.isArray(projects)) {
    projects = [];
  }

  projects.push(project);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    statusMessage.textContent =
      "This browser could not save the project. Check your storage settings and try again.";
    return;
  }

  form.reset();
  form.querySelector("#project-color").value = "#c9fe57";
  statusMessage.textContent = `"${project.title}" was added. Open the portfolio to see it.`;
});
