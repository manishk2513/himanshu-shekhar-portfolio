(function () {
"use strict";

const experienceList = document.querySelector("[data-resume-experience]");
const skillsList = document.querySelector("[data-skills-list]");
const educationList = document.querySelector("[data-resume-education]");

/* Each rendered block gets its own motion style, and the rows inside it are
   staggered, so no two sections of the page animate the same way. */
const roleVariants = ["flip", "skew", "drop"];
const skillGroupVariants = ["tilt", "left", "right", "pop"];
const educationVariants = ["skew", "blur"];

if (experienceList) {
  experienceList.innerHTML = experience
    .map(
      (item, index) => `
    <article class="resume-role" data-reveal="${roleVariants[index % roleVariants.length]}"><header><h3>${item.company}</h3><p>${item.role}</p><time>${item.period}</time></header><ul data-reveal-group="90">${item.achievements
        .map((achievement) => `<li data-reveal="rise">${achievement}</li>`)
        .join("")}</ul></article>`
    )
    .join("");
}

if (skillsList) {
  skillsList.innerHTML = skills
    .map(
      (group, index) => `
    <section data-reveal-group="70" data-reveal="${skillGroupVariants[index % skillGroupVariants.length]}"><h3>${group.group}</h3><div class="skill-chips" data-reveal="blur">${group.values
      .map((skill) => `<span>${skill}</span>`)
      .join("")}</div></section>`
    )
    .join("");
}

if (educationList) {
  educationList.innerHTML = education
    .map(
      (item, index) =>
        `<li data-reveal="${educationVariants[index % educationVariants.length]}"><strong>${item.degree}</strong><span>${item.institution}, ${item.period}</span></li>`
    )
    .join("");
}

/* Tell motion.js to pick up the nodes rendered above. */
document.dispatchEvent(new Event("motion:refresh"));

})();
