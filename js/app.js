const generateBtn =
document.getElementById("generateBtn");

const copyBtn =
document.getElementById("copyBtn");

const preview =
document.getElementById("preview");

generateBtn.addEventListener("click", () => {

const data = {

name:
document.getElementById("name").value,

role:
document.getElementById("role").value,

bio:
document.getElementById("bio").value,

skills:
document.getElementById("skills").value,

github:
document.getElementById("github").value,

linkedin:
document.getElementById("linkedin").value

};

const markdown =
generateMarkdown(data);

preview.textContent = markdown;

});

copyBtn.addEventListener("click", () => {

navigator.clipboard.writeText(
preview.textContent
);

alert("README copied successfully!");

});
