const contentRoot = document.querySelector("#portfolio-content");
const loadState = document.querySelector("#load-state");
const errorState = document.querySelector("#error-state");
const retryButton = document.querySelector("#retry-load");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");
const themeButton = document.querySelector("#theme-toggle");
const profileImage = document.querySelector("#profile-image");
const projectList = document.querySelector("#project-list");
const projectFilters = document.querySelector("#project-filters");

const text = (value) => String(value ?? "");

function appendText(parent, tagName, value, className) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text(value);
  parent.append(element);
  return element;
}

function makeProjectCard(project, index) {
  const article = document.createElement("article");
  article.className = "project";
  article.dataset.category = text(project.category);

  const visual = document.createElement("div");
  visual.className = "project-visual";
  const image = document.createElement("img");
  image.src = text(project.image);
  image.alt = text(project.imageAlt);
  image.loading = "lazy";
  image.onerror = () => {
    image.hidden = true;
    visual.setAttribute("aria-label", "Project preview image unavailable. Replace this image path in data/portfolio.json.");
    visual.setAttribute("role", "img");
  };
  visual.append(image);
  article.append(visual);

  const copy = document.createElement("div");
  copy.className = "project-copy";
  const topline = document.createElement("div");
  topline.className = "project-topline";
  appendText(topline, "span", `PROJECT ${String(index + 1).padStart(2, "0")}`);
  appendText(topline, "span", project.year);
  copy.append(topline);
  appendText(copy, "h3", project.title);
  appendText(copy, "p", project.description);

  const category = document.createElement("span");
  category.className = "project-category";
  category.textContent = text(project.category);
  copy.append(category);

  const tags = document.createElement("ul");
  tags.className = "tag-list";
  tags.setAttribute("aria-label", "Technologies used");
  (Array.isArray(project.technologies) ? project.technologies : []).forEach((technology) => {
    appendText(tags, "li", technology);
  });
  copy.append(tags);

  if (project.link && isSafeLink(project.link)) {
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.link;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.append(document.createTextNode("View project "));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(arrow);
    copy.append(link);
  } else {
    appendText(copy, "p", "Add your project URL in data/portfolio.json when it is ready.", "project-link disabled");
  }

  article.append(copy);
  return article;
}

function isSafeLink(value) {
  try {
    const url = new URL(value, document.baseURI);
    return url.protocol === "https:" || url.protocol === "http:" || url.protocol === "mailto:";
  } catch {
    return false;
  }
}

function renderProjects(projects) {
  projectList.replaceChildren();
  projects.forEach((project, index) => projectList.append(makeProjectCard(project, index)));
  if (projects.length === 0) {
    appendText(projectList, "p", "No projects match this filter.", "no-projects");
  }
  updateProjectFilter();
}

function updateProjectFilter() {
  const selected = projectFilters.querySelector('[aria-pressed="true"]');
  const category = selected ? selected.dataset.filter : "all";
  let visibleCount = 0;
  projectList.querySelectorAll(".project").forEach((card) => {
    const visible = category === "all" || card.dataset.category === category;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  const emptyMessage = projectList.querySelector(".no-projects");
  if (visibleCount === 0 && !emptyMessage) {
    appendText(projectList, "p", "No projects match this filter.", "no-projects");
  } else if (visibleCount > 0 && emptyMessage) {
    emptyMessage.remove();
  }
}

function renderFilters(projects) {
  projectFilters.replaceChildren();
  const categories = [...new Set(projects.map((project) => text(project.category)).filter(Boolean))];
  const filters = [{ label: "All projects", value: "all" }, ...categories.map((value) => ({ label: value, value }))];
  filters.forEach((filter, index) => {
    const button = document.createElement("button");
    button.className = "filter-button";
    button.type = "button";
    button.dataset.filter = filter.value;
    button.setAttribute("aria-pressed", String(index === 0));
    button.textContent = filter.label;
    button.addEventListener("click", () => {
      projectFilters.querySelectorAll(".filter-button").forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      updateProjectFilter();
    });
    projectFilters.append(button);
  });
}

function renderSkills(skills) {
  const container = document.querySelector("#skill-groups");
  container.replaceChildren();
  skills.forEach((group, index) => {
    const article = document.createElement("article");
    article.className = "skill-group";
    appendText(article, "span", String(index + 1).padStart(2, "0"), "skill-number");
    const content = document.createElement("div");
    appendText(content, "h3", group.category);
    const list = document.createElement("ul");
    list.className = "skill-items";
    (Array.isArray(group.items) ? group.items : []).forEach((item) => appendText(list, "li", item));
    content.append(list);
    article.append(content);
    container.append(article);
  });
}

function renderEducation(records) {
  const container = document.querySelector("#education-list");
  container.replaceChildren();
  records.forEach((record) => {
    const article = document.createElement("article");
    article.className = "education-entry";
    const topline = document.createElement("div");
    topline.className = "education-topline";
    appendText(topline, "h3", record.institution);
    appendText(topline, "span", record.dates, "education-dates");
    article.append(topline);
    appendText(article, "p", record.program, "education-program");
    appendText(article, "p", record.description, "education-description");
    container.append(article);
  });
}

function renderSocialLinks(links) {
  const list = document.querySelector("#social-links");
  list.replaceChildren();
  links.forEach((item) => {
    const listItem = document.createElement("li");
    if (item.url && isSafeLink(item.url)) {
      const link = document.createElement("a");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.append(document.createTextNode(`${text(item.label)} `));
      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.append(arrow);
      listItem.append(link);
    } else {
      appendText(listItem, "span", `${text(item.label)} — add profile URL`, "empty-link");
    }
    list.append(listItem);
  });
}

function setContent(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = text(value);
}

function renderPortfolio(data) {
  const info = data.personalInfo;
  const copy = data.siteCopy;
  document.title = `${info.name} — ${info.role}`;
  document.querySelector('meta[name="description"]').content = `${info.name} — ${info.role}`;

  setContent("brand-name", info.name);
  setContent("brand-mark", info.shortName);
  document.querySelector("#brand").setAttribute("aria-label", `${info.name}, home`);
  setContent("hero-role", info.role);
  setContent("hero-location", info.location);
  setContent("hero-greeting", info.greeting);
  setContent("hero-name", info.name);
  setContent("hero-tagline", info.tagline);
  setContent("hero-cta", info.heroCallToAction);
  setContent("hero-contact-label", info.contactLinkLabel);
  setContent("hero-study", info.studyLine);
  setContent("art-caption", info.artCaption);
  setContent("art-index", info.artIssue);
  setContent("art-index-small", info.artIssue);
  setContent("hero-note", info.heroNote);
  setContent("about-title", info.aboutHeading);

  const about = document.querySelector("#about-body");
  about.replaceChildren();
  info.about.forEach((paragraph) => appendText(about, "p", paragraph));

  setContent("skills-title", copy.skillsHeading);
  setContent("skills-intro", copy.skillsIntro);
  renderSkills(data.skills);
  setContent("projects-title", copy.projectsHeading);
  setContent("projects-intro", copy.projectsIntro);
  setContent("projects-aside", copy.projectsAside);

  const notice = document.querySelector("#template-notice");
  if (data.templateNotice) {
    notice.textContent = text(data.templateNotice);
    notice.hidden = false;
  }
  renderFilters(data.projects);
  renderProjects(data.projects);
  setContent("education-title", copy.educationHeading);
  renderEducation(data.education);
  setContent("contact-location", info.location);
  setContent("contact-prompt", copy.contactPrompt);
  setContent("contact-title", copy.contactHeading);
  setContent("contact-message", copy.contactMessage);

  const email = document.querySelector("#contact-email");
  if (data.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    email.href = `mailto:${data.email}`;
    email.textContent = data.email;
  } else {
    email.removeAttribute("href");
    email.classList.add("empty");
    email.textContent = "Add your email in data/portfolio.json";
  }

  renderSocialLinks(data.socialLinks);
  const year = new Date().getFullYear();
  setContent("footer-mark", `${info.shortName}.`);
  setContent("footer-copyright", `© ${year} ${info.name}. ${copy.footerStatement}`);

  profileImage.alt = text(info.profileImageAlt);
  profileImage.addEventListener("error", () => {
    profileImage.hidden = true;
    document.querySelector("#photo-placeholder").hidden = false;
  }, { once: true });
  profileImage.src = text(info.profileImage);
}

async function loadPortfolio() {
  loadState.hidden = false;
  errorState.hidden = true;
  contentRoot.hidden = true;
  try {
    const response = await fetch("./data/portfolio.json");
    if (!response.ok) {
      throw new Error(`Could not load portfolio data (${response.status}).`);
    }
    const data = await response.json();
    renderPortfolio(data);
    loadState.hidden = true;
    contentRoot.hidden = false;
    initializeInteractions();
  } catch (error) {
    loadState.hidden = true;
    errorState.hidden = false;
  }
}

function initializeInteractions() {
  if (menuButton && navigation && !menuButton.dataset.ready) {
    menuButton.dataset.ready = "true";
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      navigation.classList.toggle("is-open", !expanded);
    });
    navigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  if (themeButton && !themeButton.dataset.ready) {
    themeButton.dataset.ready = "true";
    const savedTheme = localStorage.getItem("portfolio-theme");
    applyTheme(savedTheme === "dark" ? "dark" : "light");
    themeButton.addEventListener("click", () => {
      const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("portfolio-theme", nextTheme);
      applyTheme(nextTheme);
    });
  }

  const backToTop = document.querySelector("#back-to-top");
  if (backToTop && !backToTop.dataset.ready) {
    backToTop.dataset.ready = "true";
    backToTop.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  if (!document.body.dataset.navReady) {
    document.body.dataset.navReady = "true";
    const sections = [...document.querySelectorAll("main section[id]")];
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navigation.querySelectorAll("a[href^='#']").forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const dark = theme === "dark";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} theme`);
  themeButton.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode";
}

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}

retryButton.addEventListener("click", loadPortfolio);
loadPortfolio();
