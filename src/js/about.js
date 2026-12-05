import { education, experience } from "./data/site-data.js";

const timeline = document.querySelector("[data-experience-timeline]");
const educationList = document.querySelector("[data-education-list]");

if (timeline) {
  timeline.innerHTML = experience.map((item, index) => `
    <li class="timeline-item ${index === 0 ? "timeline-item--current" : ""}">
      <time>${item.year}</time><span class="timeline-item__node" aria-hidden="true"></span>
      <div><h3>${item.company}</h3><p class="timeline-item__role">${item.role} <span>${item.period}</span></p><p>${item.summary}</p></div>
    </li>
  `).join("");
}

if (educationList) {
  educationList.innerHTML = education.map((item) => `<li><strong>${item.degree}</strong><span>${item.institution}, ${item.period}</span></li>`).join("");
}
