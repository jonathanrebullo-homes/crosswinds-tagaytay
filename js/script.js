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
document.querySelectorAll('[data-close]').forEach(el => {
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
});
