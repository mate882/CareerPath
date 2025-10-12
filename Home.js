const wrapper = document.getElementById('sliderWrapper');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('dots');

const wrapper1 = document.getElementById('sliderWrapper1');
const searchInput = document.getElementById('searchInput');
const skillFilter = document.getElementById('skillFilter');

let currentIndex = 0;
const cardsPerView = window.innerWidth >= 768 ? 3 : 1;

const showProfessions = ["Computer Science", "Medicine", "Law", "Architecture", "Aerospace Engineering"];
const filteredProfessions = professions.filter(prof => showProfessions.includes(prof.name));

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
  
  wrapper.appendChild(li);

  const dot = document.createElement('div');
  dot.className = 'dot';
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(index));
  dotsContainer.appendChild(dot);
});

function updateSlider() {
  const cardWidth = 350 + 20;
  wrapper.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  
  document.querySelectorAll('.dot').forEach((dot, index) => {
    dot.classList.toggle('active', index === currentIndex);
  });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex >= filteredProfessions.length - cardsPerView;
}

function goToSlide(index) {
  currentIndex = index;
  updateSlider();
}

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentIndex < filteredProfessions.length - cardsPerView) {
    currentIndex++;
    updateSlider();
  }
});

updateSlider();


const allSkills = [...new Set(professions.flatMap(prof => prof.skills.map(s => s.name)))];
allSkills.forEach(skill => {
  const option = document.createElement('option');
  option.value = skill;
  option.textContent = skill;
  skillFilter.appendChild(option);
});

function renderProfessions(filteredProfessions) {
  wrapper1.innerHTML = '';

  const filteredProfessions1 = filteredProfessions.slice(0, 15)

  filteredProfessions1.forEach((prof, index) => {
    const shortSkills = prof.skills.slice(0, 2).map(s => s.name).join(', </br>');
    const shortUniversities = prof.universities.slice(0, 2).map(u => u.name).join(', </br>');

    const li = document.createElement('li');
    li.className = 'prof-card1';
    li.innerHTML = `
      <span class="prof-name">${prof.name}</span>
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

function filterProfessions() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedSkill = skillFilter.value;

  const filtered = professions.filter(prof => {
    const nameMatch = prof.name.toLowerCase().includes(searchTerm);
    const skillsMatch = prof.skills.some(s => s.name.toLowerCase().includes(searchTerm));
    const skillFilterMatch = selectedSkill ? prof.skills.some(s => s.name === selectedSkill) : true;

    return (nameMatch || skillsMatch) && skillFilterMatch; 
  });

  renderProfessions(filtered);
}

searchInput.addEventListener('input', filterProfessions);
skillFilter.addEventListener('change', filterProfessions);

renderProfessions(professions);