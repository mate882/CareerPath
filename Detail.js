const profList = document.getElementById("profList");

const urlParams = new URLSearchParams(window.location.search);
const id = urlParams.get("id");

if (id !== null && professions[id - 1]) {
  const prof = professions[id - 1];

  // Create profile header (name and degree)
  const profileHeader = document.createElement('div');
  profileHeader.className = 'profile-header';
  profileHeader.innerHTML = `
    <div class="profile-name">${prof.name}</div>
    <div class="profile-degree">${prof.degree}</div>
  `;
  profList.appendChild(profileHeader);

  // Create skills section - separate container
  const skillsContainer = document.createElement('div');
  skillsContainer.className = 'skills-container';
  
  const skillsHTML = prof.skills.map(skill => `
    <div class="skill-item">
      <div class="skill-icon">
        <img src="${skill.image}" alt="${skill.name}">
      </div>
      <div class="skill-name">${skill.name}</div>
    </div>
  `).join('');
  
  skillsContainer.innerHTML = `
    <div class="section-title">Skills</div>
    ${skillsHTML}
  `;
  profList.appendChild(skillsContainer);

  // Create universities section - separate container
  const universitiesContainer = document.createElement('div');
  universitiesContainer.className = 'universities-container';
  
  const universitiesHTML = prof.universities.map(uni => `
    <div class="university-item">
      <div class="university-icon">
        <img src="${uni.image}" alt="${uni.name}">
      </div>
      <div class="university-name">${uni.name} (${uni.country})</div>
    </div>
  `).join('');
  
  universitiesContainer.innerHTML = `
    <div class="section-title">Top Universities</div>
    ${universitiesHTML}
  `;
  profList.appendChild(universitiesContainer);

} else {
  profList.innerHTML = '<div class="not-found">Profession not found.</div>';
}