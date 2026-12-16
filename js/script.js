// Scroll reveal animations
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Nav background on scroll
const nav = document.getElementById('siteNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.style.background = 'rgba(23,36,26,0.98)';
  } else {
    nav.style.background = 'rgba(23,36,26,0.92)';
  }
});

// Hide sticky Inquire button once the contact section itself is on screen
const stickyBtn = document.querySelector('.sticky-inquire');
const contactSection = document.getElementById('contact');
if (stickyBtn && contactSection) {
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      stickyBtn.style.opacity = entry.isIntersecting ? '0' : '1';
      stickyBtn.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
    });
  }, { threshold: 0.2 });
  contactObserver.observe(contactSection);
}

// Project Videos data
// Each video's "youtube" field holds a YouTube video ID (the part after "v=" or after "youtu.be/").
// Paste the real unlisted YouTube IDs here once they're uploaded — leave "" for videos not uploaded yet.
const VIDEO_PROJECTS = {
  'overview': {
    name: 'Crosswinds Overview',
    videos: [
      { title: 'Crosswinds Tagaytay — Project AVP', thumb: 'images/videos/crosswinds-overview.jpg', youtube: '5KZ9Sbb0zEE' }
    ]
  },
  'alpine-villas': {
    name: 'Alpine Villas',
    videos: [
      { title: 'Full Unit Walkthrough', thumb: 'images/videos/alpine-villas-walkthrough.jpg', youtube: 'PalIdackO8U' },
      { title: '1-Bedroom Unit Tour', thumb: 'images/videos/alpine-1br.jpg', youtube: 'uRoS1qa_5oY' }
    ]
  },
  'lausanne': {
    name: 'Lausanne',
    videos: [
      { title: 'Lausanne at Crosswinds — Walkthrough', thumb: 'images/videos/lausanne-walkthrough.jpg', youtube: 'EQGp2SmYYcY' }
    ]
  },
  'grand-quartier': {
    name: 'Grand Quartier',
    videos: [
      { title: '1-Bedroom Walkthrough', thumb: 'images/videos/gq-1br-walkthrough.jpg', youtube: 'oicAbLWglsw' },
      { title: '1-Bedroom (Bare Unit)', thumb: 'images/videos/gq-1br-bare-unit.jpg', youtube: '7ay6mmt6dbQ' },
      { title: '1-Bedroom with Balcony', thumb: 'images/videos/gq-1br-balcony.jpg', youtube: 'y-s5N4m-tbw' },
      { title: 'Studio with Balcony', thumb: 'images/videos/gq-studio-balcony.jpg', youtube: '-Vn7qZAgIS0' },
      { title: 'Amenities Tour', thumb: 'images/videos/gq-amenities.jpg', youtube: 'zDvuI-BkPcs' }
    ]
  },
  'deux-maison': {
    name: 'Deux Maison',
    videos: [
      { title: 'Deux Maison Walkthrough', thumb: 'images/videos/deux-maison.jpg', youtube: 'XIGRIcdLSTQ' }
    ]
  }
};

// Video modal logic
const videoModal = document.getElementById('videoModal');
const vmListView = document.getElementById('vmListView');
const vmPlayerView = document.getElementById('vmPlayerView');
const vmProjectName = document.getElementById('vmProjectName');
const vmVideoList = document.getElementById('vmVideoList');
const vmVideoTitle = document.getElementById('vmVideoTitle');
const vmPlayerWrap = document.getElementById('vmPlayerWrap');
const vmBack = document.getElementById('vmBack');

function openProjectModal(projectId) {
  const project = VIDEO_PROJECTS[projectId];
  if (!project) return;
  vmProjectName.textContent = project.name;
  vmVideoList.innerHTML = '';
  project.videos.forEach(video => {
    const row = document.createElement('div');
    row.className = 'vm-video-row';
    row.innerHTML = `
      <img src="${video.thumb}" alt="${video.title}">
      <span class="vm-row-title">${video.title}</span>
      <span class="vm-row-play">&#9658; Play</span>
    `;
    row.addEventListener('click', () => openPlayer(video));
    vmVideoList.appendChild(row);
  });
  vmListView.classList.remove('hide');
  vmPlayerView.classList.remove('show');
  vmBack.classList.remove('show');
  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
}

function openPlayer(video) {
  vmVideoTitle.textContent = video.title;
  if (video.youtube) {
    vmPlayerWrap.innerHTML = `<iframe src="https://www.youtube.com/embed/${video.youtube}" title="${video.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    vmPlayerWrap.innerHTML = `<div class="vm-soon"><strong>Video coming soon</strong><span>This walkthrough is being uploaded — check back shortly.</span></div>`;
  }
  vmListView.classList.add('hide');
  vmPlayerView.classList.add('show');
  vmBack.classList.add('show');
}

function closeVideoModal() {
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
  vmPlayerWrap.innerHTML = '';
}

document.querySelectorAll('.video-project-card').forEach(card => {
  card.addEventListener('click', () => openProjectModal(card.dataset.project));
});
document.querySelectorAll('[data-close="video"]').forEach(el => {
  el.addEventListener('click', closeVideoModal);
});
vmBack.addEventListener('click', () => {
  vmListView.classList.remove('hide');
  vmPlayerView.classList.remove('show');
  vmBack.classList.remove('show');
  vmPlayerWrap.innerHTML = '';
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal.classList.contains('open')) closeVideoModal();
  if (e.key === 'Escape' && photoModal.classList.contains('open')) closePhotoModal();
  if (e.key === 'ArrowLeft' && photoModal.classList.contains('open')) showPhoto(pmIndex - 1);
  if (e.key === 'ArrowRight' && photoModal.classList.contains('open')) showPhoto(pmIndex + 1);
});

// Sample Photos data per enclave.
// Each entry's "photos" array holds image paths under images/samples/<project-id>/.
// Leave an empty array for an enclave whose sample photos are not uploaded yet.
const PHOTO_PROJECTS = {
  'alpine-villas': {
    name: 'Alpine Villas',
    photos: [
      { src: 'images/samples/alpine-villas/site-development-plan.jpg', caption: 'Site Development Plan' },
      { src: 'images/samples/alpine-villas/estates-map.jpg', caption: 'Estates Map' }
    ]
  },
  'lausanne': { name: 'Lausanne', photos: [] },
  'grand-quartier': { name: 'Grand Quartier', photos: [] },
  'swiss-quadrille': { name: 'Swiss Quadrille', photos: [] },
  'deux-pointe': { name: 'Deux Pointe', photos: [] },
  'montreux': { name: 'Montreux Ville & Garden', photos: [] },
  'pine-grove': { name: 'Pine Grove, Peak View & Cedar Brooks', photos: [] }
};

// Photo modal logic
const photoModal = document.getElementById('photoModal');
const pmProjectName = document.getElementById('pmProjectName');
const pmImgWrap = document.getElementById('pmImgWrap');
const pmCounter = document.getElementById('pmCounter');
const pmPrev = document.getElementById('pmPrev');
const pmNext = document.getElementById('pmNext');
let pmPhotos = [];
let pmIndex = 0;

function openPhotoModal(projectId) {
  const project = PHOTO_PROJECTS[projectId];
  if (!project) return;
  pmPhotos = project.photos;
  pmProjectName.textContent = project.name;
  photoModal.classList.add('open');
  photoModal.setAttribute('aria-hidden', 'false');
  showPhoto(0);
}

function showPhoto(index) {
  if (!pmPhotos.length) {
    pmImgWrap.innerHTML = '<div class="pm-soon"><strong>Photos coming soon</strong><br>Sample photos for this project are being uploaded.</div>';
    pmCounter.textContent = '0 / 0';
    pmPrev.disabled = true;
    pmNext.disabled = true;
    return;
  }
  pmIndex = Math.max(0, Math.min(index, pmPhotos.length - 1));
  const photo = pmPhotos[pmIndex];
  pmImgWrap.innerHTML = `<img src="${photo.src}" alt="${photo.caption || pmProjectName.textContent}">`;
  requestAnimationFrame(() => {
    const img = pmImgWrap.querySelector('img');
    if (img) img.classList.add('pm-shown');
  });
  pmCounter.textContent = `${pmIndex + 1} / ${pmPhotos.length}`;
  pmPrev.disabled = pmIndex === 0;
  pmNext.disabled = pmIndex === pmPhotos.length - 1;
}

function closePhotoModal() {
  photoModal.classList.remove('open');
  photoModal.setAttribute('aria-hidden', 'true');
  pmImgWrap.innerHTML = '';
}

document.querySelectorAll('.enclave-sample-btn').forEach(btn => {
  btn.addEventListener('click', () => openPhotoModal(btn.dataset.project));
});
document.querySelectorAll('[data-close="photo"]').forEach(el => {
  el.addEventListener('click', closePhotoModal);
});
pmPrev.addEventListener('click', () => showPhoto(pmIndex - 1));
pmNext.addEventListener('click', () => showPhoto(pmIndex + 1));
