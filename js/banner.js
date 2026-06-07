const generateBannerBtn =
document.getElementById("generateBanner");

generateBannerBtn.addEventListener("click", () => {

const title =
document.getElementById("bannerText").value;

const subtitle =
document.getElementById("bannerDesc").value;

const theme =
document.getElementById("theme").value;

const banner =
document.getElementById("bannerPreview");

banner.innerHTML = `
<h1>${title}</h1>
<p>${subtitle}</p>
`;

banner.className = "";

if(theme === "Developer"){

banner.classList.add("developer-theme");

}

if(theme === "Researcher"){

banner.classList.add("research-theme");

}

if(theme === "Bioinformatics"){

banner.classList.add("bio-theme");

}

if(theme === "AI Engineer"){

banner.classList.add("ai-theme");

}

});