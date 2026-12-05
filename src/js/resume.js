import { education, experience, skills } from "./data/site-data.js";

const experienceList = document.querySelector("[data-resume-experience]");
const skillsList = document.querySelector("[data-skills-list]");
const educationList = document.querySelector("[data-resume-education]");

if (experienceList) {
  experienceList.innerHTML = experience.map((item) => `
    <article class="resume-role"><header><h3>${item.company}</h3><p>${item.role}</p><time>${item.period}</time></header><ul>${item.achievements.map((achievement) => `<li>${achievement}</li>`).join("")}</ul></article>
  `).join("");
}

if (skillsList) {
  skillsList.innerHTML = skills.map((group) => `<section><h3>${group.group}</h3><div class="skill-chips">${group.values.map((skill) => `<span>${skill}</span>`).join("")}</div></section>`).join("");
}

if (educationList) {
  educationList.innerHTML = education.map((item) => `<li><strong>${item.degree}</strong><span>${item.institution}, ${item.period}</span></li>`).join("");
}
