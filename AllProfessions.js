const careerSearch = document.getElementById('searchInput');
const wrapper1 = document.getElementById('sliderWrapper1');
const openFilterBtn = document.getElementById('openFilterBtn');
const filterBox = document.getElementById('filterBox');
const skillSearch = document.getElementById('skillSearch');
const skillsList = document.getElementById('skillsList');
const applyFilterBtn = document.getElementById('applyFilterBtn');

const allSkills = [...new Set(professions.flatMap(prof => prof.skills.map(s => s.name)))];
const selectedSkillsSet = new Set();

// Render skills list
function renderSkills() {
  const term = skillSearch.value.toLowerCase();

  // Always show selected skills
  const selectedSkills = allSkills.filter(skill => selectedSkillsSet.has(skill));
  // Filter unselected skills by search term
  const unselectedSkills = allSkills.filter(skill => !selectedSkillsSet.has(skill) && skill.toLowerCase().includes(term));

  const skillsToShow = [...selectedSkills, ...unselectedSkills];

  skillsList.innerHTML = '';
  skillsToShow.forEach(skill => {
    const div = document.createElement('div');
    div.className = 'skill-item';
    div.innerHTML = `
      <input type="checkbox" id="skill-${skill}" value="${skill}" ${selectedSkillsSet.has(skill) ? 'checked' : ''}>
      <label for="skill-${skill}">${skill}</label>
    `;
    skillsList.appendChild(div);

    // Track changes in Set
    div.querySelector('input').addEventListener('change', (e) => {
      if (e.target.checked) selectedSkillsSet.add(skill);
      else selectedSkillsSet.delete(skill);

      renderSkills(); // Re-render to keep selected skills visible
    });
  });
}

// Render professions
function renderProfessions(filteredProfessions) {
  wrapper1.innerHTML = '';

  filteredProfessions.forEach((prof, index) => {
    const shortSkills = prof.skills.slice(0, 2).map(s => s.name).join(', </br>');
    const shortUniversities = prof.universities.slice(0, 2).map(u => u.name).join(', </br>');

    const li = document.createElement('li');
    li.className = 'prof-card';
    li.innerHTML = `
      <span class="prof-name">${prof.name}</span>
      <div class="prof-detail">
        <span class="label">Degree:</span>
        <span class="value">${prof.degree}</span>
      </div>
      <div class="prof-detail">
        <span class="label">Skills:</span>
        <span class="value">${shortSkills} ...</span>
      </div>
      <div class="prof-detail">
        <span class="label">Top Universities:</span>
        <span class="value">${shortUniversities} ...</span>
      </div>
      <a href="Detail.html?id=${prof.id ?? index}" class="see-more">See more</a><br>
    `;
    wrapper1.appendChild(li);
  });
}

// Filter and render professions
function filterAndRender() {
  const searchQuery = careerSearch.value.toLowerCase();
  const selectedSkills = Array.from(selectedSkillsSet);

  const filtered = professions.filter(prof => {
    const matchesSearch = prof.name.toLowerCase().includes(searchQuery);
    const matchesSkills = selectedSkills.length === 0 || 
      selectedSkills.some(skill =>
        prof.skills.some(s => s.name.toLowerCase() === skill.toLowerCase())
      );
    return matchesSearch && matchesSkills;
  });

  renderProfessions(filtered);
}

// Initial render
renderSkills();
renderProfessions(professions);

// Event listeners
careerSearch.addEventListener('input', filterAndRender);
skillSearch.addEventListener('input', renderSkills);

openFilterBtn.addEventListener('click', () => {
  filterBox.classList.toggle('hidden');
});

applyFilterBtn.addEventListener('click', () => {
  filterAndRender();
  filterBox.classList.add('hidden');
});
