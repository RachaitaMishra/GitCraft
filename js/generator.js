function generateMarkdown(data){

const templateType =
document.getElementById("template").value;

return templates[templateType](data);

}