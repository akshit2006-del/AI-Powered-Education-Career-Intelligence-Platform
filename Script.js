
const careerProfiles = {
  technology: {
    title: "Software Developer",
    description: "Build digital products using programming and problem-solving.",
    skills: [
      "Python / JavaScript",
      "Data Structures",
      "Git and GitHub",
      "Web Development"
    ],
    project: "Build a Portfolio Website",
    projectDescription: "Create and publish your own responsive portfolio using HTML, CSS and JavaScript."
  },
  data: {
    title: "Data Analyst",
    description: "Turn raw data into meaningful insights and business decisions.",
    skills: [
      "Excel",
      "SQL",
      "Python for Data Analysis",
      "Statistics and Visualization"
    ],
    project: "Analyze a Real Dataset",
    projectDescription: "Analyze a public dataset and create a dashboard showing important insights."
  },
  business: {
    title: "Business Analyst",
    description: "Use data and research to improve business decisions.",
    skills: ["Excel", "SQL", "Communication", "Business Analysis"],
    project: "Business Case Study",
    projectDescription: "Identify a business problem and propose a data-backed solution."
  },
  design: {
    title: "UI/UX Designer",
    description: "Create useful and beautiful digital experiences.",
    skills: ["Figma", "Design Principles", "User Research", "Prototyping"],
    project: "Mobile App Redesign",
    projectDescription: "Redesign an existing mobile application and create a prototype."
  },
  science: {
    title: "Research Associate",
    description: "Explore questions through research and evidence.",
    skills: ["Research Methods", "Statistics", "Scientific Writing", "Critical Thinking"],
    project: "Research Brief",
    projectDescription: "Write a short research report based on credible sources."
  },
  finance: {
    title: "Financial Analyst",
    description: "Analyze financial information and business performance.",
    skills: ["Excel", "Accounting", "Financial Modeling", "Data Visualization"],
    project: "Company Analysis",
    projectDescription: "Prepare a company performance report using public information."
  }
};

const form = document.getElementById("careerForm");
const results = document.getElementById("results");

if (form && results) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const interest = document.getElementById("interest").value;
    const profile = careerProfiles[interest];

    if (!profile) return;

    document.getElementById("careerTitle").textContent = profile.title;
    document.getElementById("careerDescription").textContent = profile.description;
    document.getElementById("projectTitle").textContent = profile.project;
    document.getElementById("projectDescription").textContent = profile.projectDescription;

    const list = document.getElementById("skillList");
    list.replaceChildren();

    profile.skills.forEach(skill => {
      const li = document.createElement("li");
      li.textContent = skill;
      list.appendChild(li);
    });

    const extra = document.getElementById("skills").value.trim();
    if (extra) {
      const li = document.createElement("li");
      li.textContent = "Your existing skills: " + extra;
      list.appendChild(li);
    }

    const score = extra ? 84 : 78;
    document.getElementById("matchScore").textContent = score + "%";
    document.getElementById("matchBar").style.width = score + "%";

    results.classList.remove("hidden");
    results.scrollIntoView({ behavior: "smooth" });
  });
}

const reset = document.getElementById("resetBtn");

if (reset) {
  reset.addEventListener("click", function() {
    form.reset();
    results.classList.add("hidden");
    document.getElementById("assessment").scrollIntoView({
      behavior: "smooth"
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
