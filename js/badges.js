const generateBadgesBtn =
document.getElementById("generateBadges");

generateBadgesBtn.addEventListener("click", () => {

const checkboxes =
document.querySelectorAll(
'input[type="checkbox"]:checked'
);

let markdown = "";

checkboxes.forEach((checkbox) => {

const skill = checkbox.value;

markdown +=
`![${skill}](https://img.shields.io/badge/${skill}-blue?style=for-the-badge)\n`;

});

document.getElementById(
"badgeOutput"
).textContent = markdown;

});