// --- Slider for selected professions ---
const wrapper = document.getElementById('sliderWrapper');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('dots');

let currentIndex = 0;
const cardsPerView = window.innerWidth >= 768 ? 3 : 1;

const showProfessions = ["Computer Science", "Medicine", "Economics", "Education", "Business Administration"];
const filteredProfessions = professions.filter(prof => showProfessions.includes(prof.name));

// Render slider cards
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


const wrapper1 = document.getElementById('sliderWrapper1');

function renderProfessionsList(profs) {
  wrapper1.innerHTML = '';
  const profsToShow = profs.slice(0, 15); 

  profsToShow.forEach((prof, index) => {
    const shortSkills = prof.skills.slice(0, 2).map(s => s.name).join(', </br>');
    const shortUniversities = prof.universities.slice(0, 2).map(u => u.name).join(', </br>');

    const li = document.createElement('li');
    li.className = 'prof-card1';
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

// Initialize list
renderProfessionsList(professions);
