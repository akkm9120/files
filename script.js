// Simple portfolio loader that fetches GitHub profile & repos.
// Edit USERNAME to your GitHub username, and customize the skills array.
const USERNAME = "akkm9120"; // <- change this if you move the site
const MAX_FEATURED = 6;

const fallbackRepos = [
  // If GitHub API fails (rate limit or CORS), these repo entries will be used as a fallback.
  { name: "pokemon", html_url: "https://github.com/akkm9120/pokemon", description: "Pokémon browser app with search and filters.", stargazers_count: 0, language: "JavaScript", homepage: "" },
  { name: "sctp02-project-e-commerce-website", html_url: "https://github.com/akkm9120/sctp02-project-e-commerce-website", description: "Full-stack e-commerce demo.", stargazers_count: 0, language: "Node.js", homepage: "" },
  { name: "project02-frontend-", html_url: "https://github.com/akkm9120/project02-frontend-", description: "Frontend SPA demonstrating UI/UX patterns.", stargazers_count: 0, language: "React", homepage: "" },
  { name: "SwiftDropDelivery", html_url: "https://github.com/akkm9120/SwiftDropDelivery", description: "iOS delivery app prototype with tracking.", stargazers_count: 0, language: "Swift", homepage: "" },
  { name: "portfolio-v1", html_url: "https://github.com/akkm9120/portfolio-v1", description: "Personal portfolio website.", stargazers_count: 0, language: "HTML/CSS", homepage: "" }
];

const skills = [
  "JavaScript (Vanilla JS, ES6+)",
  "Node.js",
  "Express.js",
  "React.js",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Handlebars.js",
  "Java",
  "MySQL",
  "MongoDB",
  "Git & GitHub",
  "REST APIs",
  "Figma",
]; // customize

async function fetchJSON(url){
  const res = await fetch(url);
  if(!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadProfileAndRepos(){
  const userUrl = `https://api.github.com/users/${USERNAME}`;
  const reposUrl = `https://api.github.com/users/${USERNAME}/repos?per_page=100`;

  const avatarEl = document.getElementById("avatar");
  const displayNameEl = document.getElementById("display-name");
  const bioEl = document.getElementById("bio");
  const githubLink = document.getElementById("github-link");
  const contactGithub = document.getElementById("contact-github");
  const emailLink = document.getElementById("email-link");
  const linkedinLink = document.getElementById("linkedin-link");
  const resumeLink = document.getElementById("resume-link");
  const projectsGrid = document.getElementById("projects-grid");
  const skillsList = document.getElementById("skills-list");
  const aboutText = document.getElementById("about-text");

  // set defaults
  displayNameEl.textContent = USERNAME;
  githubLink.href = `https://github.com/${USERNAME}`;
  contactGithub.href = `https://github.com/${USERNAME}`;
  linkedinLink.href = "https://www.linkedin.com/in/aung-kyaw-kyaw-min-681633230"; // customize
  resumeLink.href = "#"; // customize
  emailLink.href = "mailto:mail4akkm@gmail.com"; // customize

  // populate skills
  skillsList.innerHTML = ``;
  skills.forEach(s => {
    const span = document.createElement("span");
    span.className = "chip";
    span.textContent = s;
    skillsList.appendChild(span);
  });

  // fetch GitHub data, fallback to local list on error
  try {
    const user = await fetchJSON(userUrl);
    avatarEl.src = user.avatar_url;
    displayNameEl.textContent = user.name || user.login || USERNAME;
    bioEl.textContent = user.bio || "Developer, builder, explorer.";
    githubLink.href = user.html_url;
    contactGithub.href = user.html_url;
    if (user.blog) resumeLink.href = user.blog;
    if (user.email) { emailLink.href = `mailto:${user.email}`; emailLink.textContent = user.email; }

    const repos = await fetchJSON(reposUrl);
    renderRepos(repos, projectsGrid);
  } catch (err) {
    console.warn("GitHub API failed, using fallback data:", err);
    bioEl.textContent = "GitHub data unavailable — showing fallback projects.";
    avatarEl.src = `https://avatars.githubusercontent.com/${USERNAME}?s=200`;
    renderRepos(fallbackRepos, projectsGrid);
  }
}

function renderRepos(repos, container){
  container.innerHTML = "";
  // sort by stars and filter out forks
  const featured = repos
    .filter(r => !r.fork)
    .sort((a,b) => (b.stargazers_count||0) - (a.stargazers_count||0))
    .slice(0, MAX_FEATURED);

  featured.forEach(r => {
    const card = document.createElement("article");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = r.name;
    const desc = document.createElement("p");
    desc.textContent = r.description || "No description provided.";
    const meta = document.createElement("div");
    meta.className = "meta";
    const lang = document.createElement("span");
    lang.className = "badge";
    lang.textContent = r.language || "—";
    const stars = document.createElement("span");
    stars.className = "badge";
    stars.textContent = `★ ${r.stargazers_count || 0}`;

    meta.appendChild(lang);
    meta.appendChild(stars);

    const actions = document.createElement("div");
    actions.className = "actions";
    const repoA = document.createElement("a");
    repoA.className = "action";
    repoA.href = r.html_url;
    repoA.target = "_blank";
    repoA.rel = "noopener";
    repoA.textContent = "View repo";

    actions.appendChild(repoA);

    if (r.homepage) {
      const demoA = document.createElement("a");
      demoA.className = "action";
      demoA.href = r.homepage;
      demoA.target = "_blank";
      demoA.rel = "noopener";
      demoA.textContent = "Live demo";
      actions.appendChild(demoA);
    }

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(meta);
    card.appendChild(actions);
    container.appendChild(card);
  });

  if (featured.length === 0){
    container.innerHTML = "<p class='muted'>No featured repositories found. Create repositories or set a homepage for demos.</p>";
  }
}

document.addEventListener("DOMContentLoaded", loadProfileAndRepos);