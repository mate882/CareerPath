const listElement = document.getElementById("profList");

const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

if (id !== null && professions[id - 1]) {
  const prof = professions[id - 1];

  const skills = prof.skills
    .map(skill => `<img src="${skill.image}" alt="${skill.name}" width="25"> ${skill.name}`)
    .join("<br>");

  const universities = prof.universities
    .map(uni => `<img src="${uni.image}" alt="${uni.name}" width="40"> ${uni.name} (${uni.country})`)
    .join("<br>");

  const li = document.createElement("li");
  li.innerHTML = `
    <strong>${prof.name}</strong><br>
    <em>Degree:</em> ${prof.degree}<br>
    <em>Skills:</em><br> ${skills} <br>
    <em>Top Universities:</em><br>${universities}
  `;

  listElement.appendChild(li);
} else {
  listElement.innerHTML = '<li class="not-found">Profession not found.</li>';
}
