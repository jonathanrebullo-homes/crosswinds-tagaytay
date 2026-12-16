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
  'lausanne': {
    name: 'Lausanne',
    photos: [
      { src: 'images/samples/lausanne/available-lots-map.jpg', caption: 'Available Lots Map' },
      { src: 'images/samples/lausanne/render-1.jpg', caption: 'Log Cabin Perspective' },
      { src: 'images/samples/lausanne/render-2.jpg', caption: 'Log Cabin Perspective' },
      { src: 'images/samples/lausanne/render-3.jpg', caption: 'Log Cabin Perspective' },
      { src: 'images/samples/lausanne/render-4.jpg', caption: 'Log Cabin Perspective' },
      { src: 'images/samples/lausanne/render-5.jpg', caption: 'Lausanne Overview' },
      { src: 'images/samples/lausanne/render-6.jpg', caption: 'Log Cabin Homes' },
      { src: 'images/samples/lausanne/render-7.jpg', caption: 'Bloomfield' },
      { src: 'images/samples/lausanne/render-8.jpg', caption: 'Events Place' }
    ]
  },
  'grand-quartier': {
    name: 'Grand Quartier',
    photos: [
      { src: 'images/samples/grand-quartier/ground-floor.jpg', caption: 'Ground Floor Plan' },
      { src: 'images/samples/grand-quartier/second-floor.jpg', caption: 'Second Floor Plan' },
      { src: 'images/samples/grand-quartier/third-to-fourth-floor.jpg', caption: 'Third to Fourth Floor Plan' },
      { src: 'images/samples/grand-quartier/fifth-floor.jpg', caption: 'Fifth Floor Plan' },
      { src: 'images/samples/grand-quartier/amenity-floor.jpg', caption: 'Amenity Floor Plan' },
      { src: 'images/samples/grand-quartier/typical-studio-unit.jpg', caption: 'Typical Studio Unit' },
      { src: 'images/samples/grand-quartier/typical-1br-unit.jpg', caption: 'Typical 1-Bedroom Unit' }
    ]
  },
  'swiss-quadrille': { name: 'Swiss Quadrille', photos: [] },
  'deux-pointe': {
    name: 'Deux Pointe',
    photos: [
      { src: 'images/samples/deux-pointe/duetto-primo.jpg', caption: 'Duetto Primo' },
      { src: 'images/samples/deux-pointe/duetto-primo-floor-layout.jpg', caption: 'Duetto Primo — House Layout' },
      { src: 'images/samples/deux-pointe/duetto-tresor.jpg', caption: 'Duetto Tresor' },
      { src: 'images/samples/deux-pointe/duetto-tresor-floor-layout.jpg', caption: 'Duetto Tresor — House Layout' },
      { src: 'images/samples/deux-pointe/gran-duetto.jpg', caption: 'Gran Duetto' },
      { src: 'images/samples/deux-pointe/gran-duetto-floor-layout.jpg', caption: 'Gran Duetto — House Layout' }
    ]
  },
  'montreux': {
    name: 'Montreux Ville & Garden',
    photos: [
      { src: 'images/samples/montreux/site-development-plan.jpg', caption: 'Montreux Garden Site Development Plan' }
    ]
  },
  'pine-grove': {
    name: 'Pine Grove, Peak View & Cedar Brooks',
    photos: [
      { src: 'images/samples/pine-grove/cedar-brooks-site-development-plan.jpg', caption: 'Cedar Brooks Site Development Plan' },
      { src: 'images/samples/pine-grove/cedar-brooks-blk2-lot4-aerial.jpg', caption: 'Cedar Brooks — Block 2, Lot 4 (Aerial)' },
      { src: 'images/samples/pine-grove/cedar-brooks-blk2-lot4-ground.jpg', caption: 'Cedar Brooks — Block 2, Lot 4' },
      { src: 'images/samples/pine-grove/cedar-brooks-blk3-lot7-aerial.jpg', caption: 'Cedar Brooks — Block 3, Lot 7 (Aerial)' }
    ]
  }
};

// Sample Computation data per enclave.
// Each entry's "photos" array holds scanned computation-sheet images (price list first, then per-unit samples).
// Leave an empty array for an enclave whose sample computations are not uploaded yet.
const COMPUTATION_PROJECTS = {
  'alpine-villas': {
    name: 'Alpine Villas',
    photos: [
      { src: 'images/samples/alpine-villas-computation/rfo-t1-t2-t3__avandgq3-pricelist.jpg', caption: 'RFO (T1, T2, T3) — Price List' },
      { src: 'images/samples/alpine-villas-computation/rfo-t1-t2-t3__av-blanc-02f-000e.jpg', caption: 'RFO — Blanc 02F-000E' },
      { src: 'images/samples/alpine-villas-computation/rfo-t1-t2-t3__av-blanc-04f-000k.jpg', caption: 'RFO — Blanc 04F-000K' },
      { src: 'images/samples/alpine-villas-computation/rfo-t1-t2-t3__av-brienz-02f-000c.jpg', caption: 'RFO — Brienz 02F-000C' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-pricelist-ftm-dec.jpg', caption: 'Pre-Selling (Tower 5) — Price List' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-05f-000d.jpg', caption: 'Pre-Selling — Basel 05F-000D' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-05f-000g.jpg', caption: 'Pre-Selling — Basel 05F-000G' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-05f-00ef.jpg', caption: 'Pre-Selling — Basel 05F-00EF' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-0g1-000a.jpg', caption: 'Pre-Selling — Basel 0G1-000A' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-0g1-000c.jpg', caption: 'Pre-Selling — Basel 0G1-000C' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-0g2-000d.jpg', caption: 'Pre-Selling — Basel 0G2-000D' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-0g2-000e.jpg', caption: 'Pre-Selling — Basel 0G2-000E' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-0g2-000f.jpg', caption: 'Pre-Selling — Basel 0G2-000F' },
      { src: 'images/samples/alpine-villas-computation/pre-selling-tower-5__basel-0gf-000g.jpg', caption: 'Pre-Selling — Basel 0GF-000G' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__biel-t4-pricelist.jpg', caption: 'On-Going (Tower 4) — Price List' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-03f-000f.jpg', caption: 'On-Going — Biel 03F-000F' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-03f-000h.jpg', caption: 'On-Going — Biel 03F-000H' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-0g2-00aa.jpg', caption: 'On-Going — Biel 0G2-00AA' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-0g3-000a.jpg', caption: 'On-Going — Biel 0G3-000A' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-0g3-000b.jpg', caption: 'On-Going — Biel 0G3-000B' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-0g3-000d.jpg', caption: 'On-Going — Biel 0G3-000D' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-0gf-000c.jpg', caption: 'On-Going — Biel 0GF-000C' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-0gf-000e.jpg', caption: 'On-Going — Biel 0GF-000E' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-0gf-000f.jpg', caption: 'On-Going — Biel 0GF-000F' },
      { src: 'images/samples/alpine-villas-computation/on-going-tower-4__av-biel-0gf-00aa.jpg', caption: 'On-Going — Biel 0GF-00AA' }
    ]
  },
  'lausanne': {
    name: 'Lausanne',
    photos: [
      { src: 'images/samples/lausanne-computation/pricelist.jpg', caption: 'Price List' },
      { src: 'images/samples/lausanne-computation/lau-001-0001.jpg', caption: 'Blk/Lot 001-0001' },
      { src: 'images/samples/lausanne-computation/lau-001-0002.jpg', caption: 'Blk/Lot 001-0002' },
      { src: 'images/samples/lausanne-computation/lau-001-0003.jpg', caption: 'Blk/Lot 001-0003' },
      { src: 'images/samples/lausanne-computation/lau-001-0004.jpg', caption: 'Blk/Lot 001-0004' },
      { src: 'images/samples/lausanne-computation/lau-001-0005.jpg', caption: 'Blk/Lot 001-0005' },
      { src: 'images/samples/lausanne-computation/lau-001-0018.jpg', caption: 'Blk/Lot 001-0018' },
      { src: 'images/samples/lausanne-computation/lau-001-0019.jpg', caption: 'Blk/Lot 001-0019' },
      { src: 'images/samples/lausanne-computation/lau-001-0020.jpg', caption: 'Blk/Lot 001-0020' },
      { src: 'images/samples/lausanne-computation/lau-002-0018.jpg', caption: 'Blk/Lot 002-0018' },
      { src: 'images/samples/lausanne-computation/lau-002-0019.jpg', caption: 'Blk/Lot 002-0019' },
      { src: 'images/samples/lausanne-computation/lau-002-0025.jpg', caption: 'Blk/Lot 002-0025' },
      { src: 'images/samples/lausanne-computation/lau-003-0002.jpg', caption: 'Blk/Lot 003-0002' },
      { src: 'images/samples/lausanne-computation/lau-006-0004.jpg', caption: 'Blk/Lot 006-0004' },
      { src: 'images/samples/lausanne-computation/lau-006-0007.jpg', caption: 'Blk/Lot 006-0007' }
    ]
  },
  'grand-quartier': {
    name: 'Grand Quartier',
    photos: [
      { src: 'images/samples/grand-quartier-computation/pricelist.jpg', caption: 'Price List' },
      { src: 'images/samples/grand-quartier-computation/gq3-05f-000e.jpg', caption: 'Floor/Unit 05F-000E' },
      { src: 'images/samples/grand-quartier-computation/gq3-05f-000f.jpg', caption: 'Floor/Unit 05F-000F' }
    ]
  },
  'swiss-quadrille': { name: 'Swiss Quadrille', photos: [] },
  'deux-pointe': {
    name: 'Deux Pointe',
    photos: [
      { src: 'images/samples/deux-pointe-computation/pricelist.jpg', caption: 'Price List' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b1-l7.jpg', caption: 'Duetto Primo — Blk/Lot 001-007' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b1-l8.jpg', caption: 'Duetto Primo — Blk/Lot 001-008' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b1-l9.jpg', caption: 'Duetto Primo — Blk/Lot 001-009' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b1-l10.jpg', caption: 'Duetto Primo — Blk/Lot 001-010' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b3-l2.jpg', caption: 'Duetto Primo — Blk/Lot 003-002' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b3-l3.jpg', caption: 'Duetto Primo — Blk/Lot 003-003' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b3-l4.jpg', caption: 'Duetto Primo — Blk/Lot 003-004' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b3-l5.jpg', caption: 'Duetto Primo — Blk/Lot 003-005' },
      { src: 'images/samples/deux-pointe-computation/duetto-primo-b3-l6.jpg', caption: 'Duetto Primo — Blk/Lot 003-006' },
      { src: 'images/samples/deux-pointe-computation/duetto-tresor-b2-l4.jpg', caption: 'Duetto Tresor — Blk/Lot 002-004' },
      { src: 'images/samples/deux-pointe-computation/duetto-tresor-b2-l9.jpg', caption: 'Duetto Tresor — Blk/Lot 002-009' },
      { src: 'images/samples/deux-pointe-computation/duetto-tresor-b2-l10.jpg', caption: 'Duetto Tresor — Blk/Lot 002-010' },
      { src: 'images/samples/deux-pointe-computation/gran-duetto-b1-l4.jpg', caption: 'Gran Duetto — Blk/Lot 001-004' },
      { src: 'images/samples/deux-pointe-computation/gran-duetto-b3-l7.jpg', caption: 'Gran Duetto — Blk/Lot 003-007' },
      { src: 'images/samples/deux-pointe-computation/gran-duetto-b3-l9.jpg', caption: 'Gran Duetto — Blk/Lot 003-009' },
      { src: 'images/samples/deux-pointe-computation/gran-duetto-b3-l10.jpg', caption: 'Gran Duetto — Blk/Lot 003-010' },
      { src: 'images/samples/deux-pointe-computation/gran-duetto-b3-l11.jpg', caption: 'Gran Duetto — Blk/Lot 003-011' },
      { src: 'images/samples/deux-pointe-computation/gran-duetto-b3-l12.jpg', caption: 'Gran Duetto — Blk/Lot 003-012' },
      { src: 'images/samples/deux-pointe-computation/gran-duetto-b3-l14.jpg', caption: 'Gran Duetto — Blk/Lot 003-014' }
    ]
  },
  'montreux': {
    name: 'Montreux Ville & Garden',
    photos: [
      { src: 'images/samples/montreux-computation/pricelist.jpg', caption: 'Ready Lots — Price List' },
      { src: 'images/samples/montreux-computation/montreux-001-0013.jpg', caption: 'Montreux Gardens — Blk/Lot 001-0013' },
      { src: 'images/samples/montreux-computation/montreux-002-0012.jpg', caption: 'Montreux Gardens — Blk/Lot 002-0012' }
    ]
  },
  'pine-grove': {
    name: 'Pine Grove, Peak View & Cedar Brooks',
    photos: [
      { src: 'images/samples/pine-grove-computation/pricelist.jpg', caption: 'Ready Lots — Price List' },
      { src: 'images/samples/pine-grove-computation/cedar-brooks-002-0004.jpg', caption: 'Cedar Brooks — Blk/Lot 002-0004' },
      { src: 'images/samples/pine-grove-computation/cedar-brooks-003-0007.jpg', caption: 'Cedar Brooks — Blk/Lot 003-0007' },
      { src: 'images/samples/pine-grove-computation/cedar-brooks-005-0001.jpg', caption: 'Cedar Brooks — Blk/Lot 005-0001' },
      { src: 'images/samples/pine-grove-computation/cedar-brooks-005-0002.jpg', caption: 'Cedar Brooks — Blk/Lot 005-0002' },
      { src: 'images/samples/pine-grove-computation/pine-grove-3-001-0032.jpg', caption: 'Pine Grove 3 — Blk/Lot 001-0032' }
    ]
  }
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

function openPhotoModal(projectId, kind) {
  const source = kind === 'computation' ? COMPUTATION_PROJECTS : PHOTO_PROJECTS;
  const project = source[projectId];
  if (!project) return;
  pmPhotos = project.photos;
  pmProjectName.textContent = project.name + (kind === 'computation' ? ' — Sample Computation' : ' — Sample Photos');
  photoModal.classList.add('open');
  photoModal.setAttribute('aria-hidden', 'false');
  showPhoto(0);
}

function showPhoto(index) {
  if (!pmPhotos.length) {
    pmImgWrap.innerHTML = '<div class="pm-soon"><strong>Coming soon</strong><br>This hasn’t been uploaded yet — check back shortly.</div>';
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
  pmCounter.textContent = `${pmIndex + 1} / ${pmPhotos.length}${photo.caption ? ' — ' + photo.caption : ''}`;
  pmPrev.disabled = pmIndex === 0;
  pmNext.disabled = pmIndex === pmPhotos.length - 1;
}

function closePhotoModal() {
  photoModal.classList.remove('open');
  photoModal.setAttribute('aria-hidden', 'true');
  pmImgWrap.innerHTML = '';
}

document.querySelectorAll('.enclave-sample-btn').forEach(btn => {
  btn.addEventListener('click', () => openPhotoModal(btn.dataset.project, btn.dataset.kind));
});
document.querySelectorAll('[data-close="photo"]').forEach(el => {
  el.addEventListener('click', closePhotoModal);
});
pmPrev.addEventListener('click', () => showPhoto(pmIndex - 1));
pmNext.addEventListener('click', () => showPhoto(pmIndex + 1));
