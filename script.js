container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x1f2937, 0.045);

const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 2.2, 5.8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2 - 0.05;
controls.minDistance = 2.6;
controls.maxDistance = 10;
controls.target.set(0, 1.45, 0);

// Lights
const ambientLight = new THREE.AmbientLight(0xffd6e7, 0.85);
scene.add(ambientLight);

const spotLight = new THREE.SpotLight(0xff85a2, 1.6);
spotLight.position.set(3, 7, 4);
spotLight.castShadow = true;
scene.add(spotLight);

const partyLight = new THREE.PointLight(0xff4d88, 1.4, 14);
partyLight.position.set(0, 3.2, 0);
scene.add(partyLight);

// Floor & Music Ring
const floorGeo = new THREE.CircleGeometry(6.5, 64);
const floorMat = new THREE.MeshStandardMaterial({
  color: 0x1b1128,
  roughness: 0.35,
  metalness: 0.4
});
const floor = new THREE.Mesh(floorGeo, floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const ringGeo = new THREE.RingGeometry(2.6, 2.75, 64);
const ringMat = new THREE.MeshBasicMaterial({ color: 0xff4d88, side: THREE.DoubleSide });
const ring = new THREE.Mesh(ringGeo, ringMat);
ring.rotation.x = -Math.PI / 2;
ring.position.y = 0.01;
scene.add(ring);

// Centerpiece: Rotating & Singing 3D Photo Frame
const photoFiles = [
  'photo1.jpg',
  'photo2.jpg',
  'photo3.jpg',
  'photo4.jpg',
  'photo5.jpg',
  'photo6.jpg',
  'photo9.jpg',
  'photo10.jpg',
  'photo11.jpg',
  'photo12.jpg'
];

const textureLoader = new THREE.TextureLoader();
const photoTextures = photoFiles.map(file => textureLoader.load(encodeURI(file)));

photoTextures.forEach((tex) => {
  tex.center.set(0.5, 0.5);
  tex.repeat.set(0.7, 0.7);
  tex.needsUpdate = true;
});

// FULL SCREEN SAINT GEORGE BACKGROUND
textureLoader.load(
  "photo8.jpg",
  (texture) => {
    texture.encoding = THREE.sRGBEncoding;
    scene.background = texture;
    console.log("Photo 8 background loaded!");
  },
  undefined,
  (error) => {
    console.error("Photo 8 failed to load:", error);
  }
);

const centerGroup = new THREE.Group();

const frameOuter = new THREE.Mesh(
  new THREE.TorusGeometry(1.0, 0.2, 16),
  new THREE.MeshStandardMaterial({
   color: 0xffd166,
    metalness: 0.75,
    roughness: 0.2,
    emissive: 0x331122
  })
);
centerGroup.add(frameOuter);

const photoMat = new THREE.MeshBasicMaterial({ map: photoTextures[0] });
const frontPhoto = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 1.7), photoMat);
frontPhoto.position.z = 0.045;
centerGroup.add(frontPhoto);

const backPhoto = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 1.7), photoMat);
backPhoto.position.z = -0.045;
backPhoto.rotation.y = Math.PI;
centerGroup.add(backPhoto);

const halo = new THREE.Mesh(
  new THREE.TorusGeometry(0.45, 0.035, 16, 48),
  new THREE.MeshBasicMaterial({ color: 0xff4d88 })
);
halo.rotation.x = Math.PI / 2;
halo.position.y = 1.15;
centerGroup.add(halo);

const eqBars = [];
const barCount = 16;
for (let i = 0; i < barCount; i++) {
  const angle = (i / barCount) * Math.PI * 2;
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.3, 0.08),
    new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xff4d88 : 0xffd166 })
  );
  bar.position.set(Math.cos(angle) * 1.1, -0.95, Math.sin(angle) * 1.1);
  centerGroup.add(bar);
  eqBars.push(bar);
}

centerGroup.position.set(0, 1.45, 0);
scene.add(centerGroup);

// Hide the old center photo frame
centerGroup.visible = false;

// 3D Saint George picture frame
const saintGroup = new THREE.Group();

// Load photo7.jpg
const saintTexture = new THREE.TextureLoader().load(
  "photo7.jpg",
  function(texture) {
    texture.encoding = THREE.sRGBEncoding;
    texture.needsUpdate = true;
    console.log("Saint George image loaded!");
  },
  undefined,
  function(error) {
    console.error("Saint George image failed to load:", error);
  }
);

// Golden 3D frame
const saintFrame = new THREE.Mesh(
  new THREE.BoxGeometry(2.65, 1.85, 0.14),
  new THREE.MeshStandardMaterial({
    color: 0xd6a84f,
    metalness: 0.8,
    roughness: 0.22
  })
);

saintGroup.add(saintFrame);

// Picture inside the frame
const saintPicture = new THREE.Mesh(
  new THREE.PlaneGeometry(2.53, 1.69),
  new THREE.MeshBasicMaterial({
    map: saintTexture,
    side: THREE.DoubleSide
  })
);

saintPicture.position.z = 0.076;
saintGroup.add(saintPicture);

// Position
saintGroup.position.set(0, 1.55, 0);
scene.add(saintGroup);

// Back side picture
const saintBackPicture = new THREE.Mesh(
  new THREE.PlaneGeometry(2.53, 1.69),
  new THREE.MeshBasicMaterial({
    map: saintTexture,
    side: THREE.DoubleSide
  })
);

saintBackPicture.position.z = -0.076;
saintBackPicture.rotation.y = Math.PI;
saintGroup.add(saintBackPicture);

let currentPhotoIndex = 0;
setInterval(() => {
  currentPhotoIndex = (currentPhotoIndex + 1) % photoTextures.length;
  photoMat.map = photoTextures[currentPhotoIndex];
  photoMat.needsUpdate = true;
}, 3500);

// 3 Interactive Boards
const clickableBoards = [];

function createBoard(title, subtitle, accentColor, x, z, rotY, panelType) {
  const boardGroup = new THREE.Group();

  // የሰሌዳው መቆሚያ እንጨት/ብረት
  const postMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 1.5, 12),
    new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.6, roughness: 0.4 })
  );
  postMesh.position.y = 0.75;
  boardGroup.add(postMesh);

  // የ 3D ሰሌዳው Canvas (ይዘቱ የሚሳልበት)
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 650;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);

  function drawBaseBoard() {
    ctx.fillStyle = '#181820';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // ፍሬም (Border)
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 14;
    ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

    // ርዕስ (Title)
    ctx.fillStyle = accentColor;
    ctx.font = 'bold 44px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, canvas.width / 2, 75);
  }

  drawBaseBoard();

  if (panelType === 'memories') {
    const boardPhotos = [
     'photo1.jpg',
     'photo2.jpg',
     'photo3.jpg',
     'photo4.jpg',
     'photo5.jpg',
     'photo6.jpg',
     'photo9.jpg',
     'photo10.jpg',
     'photo11.jpg',
     'photo12.jpg'
     ];
    const cols = 4;
    const padX = 45, padY = 115, gap = 22;
    const cellW = (canvas.width - padX * 2 - gap * (cols - 1)) / cols;
    const cellH = 225;

    boardPhotos.forEach((src, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const px = padX + col * (cellW + gap);
      const py = padY + row * (cellH + gap);

      // የፎቶ ፍሬም
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 4;
      ctx.strokeRect(px - 2, py - 2, cellW + 4, cellH + 4);

      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, px, py, cellW, cellH);
        texture.needsUpdate = true;
      };
      img.src = src;
    });
  } else if (panelType === 'songs') {
    const boardSongs = [
      '1. 🎵 song 1 (መዝሙር 1)',
      '2. 🎵 song 2 (መዝሙር 2)',
      '3. 🎵 song 3 (መዝሙር 3)',
      '4. 🎵 song 4 (መዝሙር 4)',
      '5. 🎵 song 5 (መዝሙር 5)'
    ];
    boardSongs.forEach((songText, i) => {
      const by = 135 + i * 115;
      ctx.fillStyle = 'rgba(76, 201, 240, 0.14)';
      ctx.fillRect(80, by, canvas.width - 160, 88);
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 3;
      ctx.strokeRect(80, by, canvas.width - 160, 88);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(songText, 120, by + 56);
    });
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.font = '36px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(subtitle, canvas.width / 2, 230);
    ctx.fillStyle = '#ffd6e0';
    ctx.font = '30px sans-serif';
    ctx.fillText('GWADEGNAYE ENKWAN TEWELEDKLHN ❤️', canvas.width / 2, 320);
  }

  texture.needsUpdate = true;

  const boardMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.92, 0.08),
    new THREE.MeshStandardMaterial({ map: texture })
  );
  boardMesh.position.y = 1.5;
  boardMesh.userData = { panelType };
  boardGroup.add(boardMesh);
  clickableBoards.push(boardMesh);

  boardGroup.position.set(x, 0, z);
  boardGroup.rotation.y = rotY;
  scene.add(boardGroup);
}

createBoard('🎵 Our Songs', '5 MEZMUR', '#4cc9f0', -2.35, 0.6, 1.1, 'songs');
createBoard('📸 Our Memories', '10 ውብ ትዝታዎች', '#ffd166', 2.35, 0.6, -1.1, 'memories');
createBoard('💌 For werk', 'ልዩ YE BIRTHDAY GIFT', '#ff4d88', 0, -2.35, 0, 'message');

// Floating Hearts
const hearts = [];
const heartGeo = new THREE.SphereGeometry(0.07, 12, 12);
const heartMat = new THREE.MeshBasicMaterial({ color: 0xff2a6d });
for (let i = 0; i < 40; i++) {
  const h = new THREE.Mesh(heartGeo, heartMat);
  h.position.set(
    (Math.random() - 0.5) * 6,
    Math.random() * 4,
    (Math.random() - 0.5) * 6
  );
  h.userData.speed = 0.007 + Math.random() * 0.012;
  scene.add(h);
  hearts.push(h);
}

// Click / Tap Detection
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

window.addEventListener('pointerdown', (e) => {
  if (e.target.tagName !== 'CANVAS') return;
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouse, camera);

  const photoHit = raycaster.intersectObjects([frontPhoto, backPhoto]);
  if (photoHit.length > 0) {
    currentPhotoIndex = (currentPhotoIndex + 1) % photoTextures.length;
    photoMat.map = photoTextures[currentPhotoIndex];
    photoMat.needsUpdate = true;
    return;
  }

  const intersects = raycaster.intersectObjects(clickableBoards, true);
if (intersects.length > 0) {
  let obj = intersects[0].object;
  while (obj && !obj.userData?.panelType) {
    obj = obj.parent;
  }
  if (obj?.userData?.panelType) {
    openPanelModal(obj.userData.panelType);
  }
}
});

function openPanelModal(type) {
  const panel = document.getElementById('content-panel');
  const memSec = document.getElementById('section-memories');
  const msgSec = document.getElementById('section-message');
  const musicSec = document.getElementById('section-music');

  if (panel) {
    panel.classList.add('active');
    panel.style.display = 'block';
    panel.style.zIndex = '50';
  }

  if (memSec) {
    const isMem = type === 'memories';
    memSec.classList.toggle('active', isMem);
    memSec.style.display = isMem ? 'block' : 'none';
  }

  if (msgSec) {
    const isMsg = type === 'message';
    msgSec.classList.toggle('active', isMsg);
    msgSec.style.display = isMsg ? 'block' : 'none';
  }

  if (musicSec) {
    const isMusic = type === 'songs' || type === 'music';
    musicSec.classList.toggle('active', isMusic);
    musicSec.style.display = isMusic ? 'block' : 'none';
  }
}

// MEMORY PHOTO CLICK VIEWER
document.addEventListener("click", (event) => {
  const clickedImage = event.target.closest("#section-memories img");

  if (!clickedImage) return;

  const viewer = document.createElement("div");
  viewer.className = "photo-fullscreen";

  const bigImage = document.createElement("img");
  bigImage.src = clickedImage.src;
  bigImage.alt = "Memory Photo";

  const closeBtn = document.createElement("button");
  closeBtn.className = "photo-viewer-close";
  closeBtn.textContent = "×";

  viewer.append(bigImage, closeBtn);
  document.body.appendChild(viewer);

  viewer.addEventListener("click", () => {
    viewer.remove();
  });
});

let focusedType = null;
const defaultCamPos = new THREE.Vector3(0, 2.2, 5.8);
const defaultTarget = new THREE.Vector3(0, 1.45, 0);

const boardFocusViews = {
  songs: {
    pos: new THREE.Vector3(-1.45, 1.55, 2.35),
    target: new THREE.Vector3(-2.35, 1.5, 1.1)
  },
  memories: {
    pos: new THREE.Vector3(1.45, 1.55, 0.15),
    target: new THREE.Vector3(2.35, 1.5, -1.1)
  },
  message: {
    pos: new THREE.Vector3(0, 1.55, 1.45),
    target: new THREE.Vector3(0, 1.5, -2.35)
  }
};

function focusPanel(type) {
  const panel = document.getElementById('content-panel');
  if (panel) {
    panel.classList.remove('active');
    panel.style.display = 'none';
  }

  focusedType = (focusedType === type) ? null : type;
}

function resetCamera() {
  focusedType = null;
  camera.position.set(0, 2.2, 5.8);
  controls.target.set(0, 1.45, 0);
}

function resetCamera() {
  camera.position.set(0, 2.2, 5.8);
  controls.target.set(0, 1.45, 0);
}
function playSong(file, label) {
  const audioPlayer = document.getElementById("audioPlayer");
  const nowPlaying = document.getElementById("nowPlaying");

  if (!audioPlayer) {
    console.error("audioPlayer not found!");
    return;
  }

  if (nowPlaying) {
    nowPlaying.textContent = "🎶 አሁን እየተጫወተ ያለው: " + label;
  }

  audioPlayer.pause();
  audioPlayer.src = file;
  audioPlayer.preload = "auto";

  audioPlayer.play().catch(error => {
    console.error("Music playback error:", error);
  });
}

const clock = new THREE.Clock();

 let isSinging = false;

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  saintGroup.rotation.y += 0.005;
  saintGroup.rotation.x = Math.sin(t * 0.5) * 0.04;
  saintGroup.position.y = 1.55 + Math.sin(t * 1.2) * 0.06;
  saintGroup.position.y = 1.55 + Math.sin(t * 1.2) * 0.06;

  centerGroup.rotation.y += isSinging ? 0.015 : 0.005;if (isSinging) {
    const beat = Math.abs(Math.sin(t * 7.5));
    const scalePulse = 1 + beat * 0.08;
    centerGroup.scale.set(scalePulse, scalePulse, scalePulse);
    centerGroup.position.y = 1.45 + Math.sin(t * 7.5) * 0.1;
    centerGroup.rotation.z = Math.sin(t * 3.8) * 0.07;

 ring.scale.set(1 + beat * 0.08, 1 + beat * 0.08, 1);
    halo.rotation.z = t * 3;
    partyLight.intensity = 1.2 + beat * 1.5;

    eqBars.forEach((bar, idx) => {
      const h = 0.25 + Math.abs(Math.sin(t * 9 + idx * 0.6)) * 0.85;
      bar.scale.y = h * 2.5;
    });
  } else {
    centerGroup.scale.set(1, 1, 1);
    centerGroup.position.y = 1.45 + Math.sin(t * 2) * 0.04;
    centerGroup.rotation.z = 0;
    ring.scale.set(1, 1, 1);
    partyLight.intensity = 1.2;

    eqBars.forEach(bar => {
      bar.scale.y = 0.5;
    });
  }

  const boardRadius = 2.4;
  clickableBoards.forEach((board, idx) => {
    if (board.parent) {
      if (board.parent.userData.orbitAngle === undefined) {
        board.parent.userData.orbitAngle = (idx / Math.max(clickableBoards.length, 1)) * Math.PI * 2;
        board.parent.userData.baseY = board.parent.position.y;
      }
      const angle = board.parent.userData.orbitAngle + t * 0.3;
      board.parent.position.x = Math.cos(angle) * boardRadius;
      board.parent.position.z = Math.sin(angle) * boardRadius;
      board.parent.position.y = board.parent.userData.baseY + Math.sin(t * 2 + idx) * 0.06;
      board.parent.lookAt(0, board.parent.position.y, 0);
    }
  });

  if (Array.isArray(window.floatingPhotoMeshes)) {
    window.floatingPhotoMeshes.forEach((box, idx) => {
      const currentAngle = box.userData.baseAngle + t * 0.35;
      box.position.x = Math.cos(currentAngle) * 3.2;
      box.position.z = Math.sin(currentAngle) * 3.2;
      box.position.y = box.userData.baseY + Math.sin(t * 2 + idx) * 0.08;
      box.lookAt(camera.position);
    });
  }
 
  clickableBoards.forEach((board, idx) => {
  if (board.parent) {
    board.parent.rotation.y = Math.sin(t * 1.8 + idx) * 0.6;
    board.parent.position.y = Math.sin(t * 2.5 + idx) * 0.08;
  }
});

if (Array.isArray(window.floatingPhotoMeshes)) {
  window.floatingPhotoMeshes.forEach((box, idx) => {
    const currentAngle = box.userData.baseAngle;
    box.position.x = Math.cos(currentAngle) * 3.2;
    box.position.z = Math.sin(currentAngle) * 3.2;
    box.position.y = box.userData.baseY + Math.sin(t * 2 + idx) * 0.08;
    box.lookAt(camera.position);
  });
}

  hearts.forEach(h => {
    h.position.y += isSinging ? h.userData.speed * 2.2 : h.userData.speed;
    if (h.position.y > 4.2) h.position.y = 0.1;
  });
const activeView = focusedType ? boardFocusViews[focusedType] : null;
const desiredPos = activeView ? activeView.pos : defaultCamPos;
const desiredTarget = activeView ? activeView.target : defaultTarget;

camera.position.lerp(desiredPos, 0.08);
controls.target.lerp(desiredTarget, 0.08);
  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const songsData = [
  { title: '🎵 song 1', file: 'song1.mp3' },
  { title: '🎵 song 2', file: 'song2.mp3' },
  { title: '🎵 song 3', file: 'song3.mp3' },
  { title: '🎵 song 4', file: 'song4.mp3' },
  { title: '🎵 song 5', file: 'song5.mp3' }
];

const trackListEl = document.getElementById('track-list');
const bgAudio = document.getElementById('audioPlayer');

if (trackListEl) {
  trackListEl.innerHTML = '';

  songsData.forEach((song) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'song-btn';
    btn.textContent = song.title;

    btn.addEventListener('click', () => {
      bgAudio.src = song.file;
      bgAudio.load();

      bgAudio.play().catch(error => {
        console.error('Music playback error:', error);
      });
    });

    trackListEl.appendChild(btn);
  });
}

const songsList = [
  { title: 'song 1', file: 'song1.mp3' },
  { title: 'song 2', file: 'song2.mp3' },
  { title: 'song 3', file: 'song3.mp3' },
  { title: 'song 4', file: 'song4.mp3' },
  { title: 'song 5', file: 'song5.mp3' }
];

const trackBox = document.getElementById('track-list');
const playerAudio = document.getElementById('bg-audio');if (trackBox) {
  trackBox.innerHTML = '';
  songsList.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'song-btn';
    button.textContent = item.title;
    button.addEventListener('click', () => {
      if (playerAudio) {
        playerAudio.src = item.file;
        playerAudio.play();
      }
    });
    trackBox.appendChild(button);
  });
}

const galleryImages = [
  'photo1.jpg',
  'photo2.jpg',
  'photo3.jpg',
  'photo4.jpg',
  'photo5.jpg',
  'photo6.jpg',
  'photo9.jpg',
  'photo10.jpg',
  'photo11.jpg',
  'photo12.jpg'
];

const galleryBox = document.getElementById('photo-gallery');
if (galleryBox) {
  galleryBox.innerHTML = '';
  galleryImages.forEach((srcName) => {
    const photoEl = document.createElement('img');
    photoEl.src = srcName;
    photoEl.alt = 'Friendship memory';
    galleryBox.appendChild(photoEl);
  });
}

const floatingPhotoGroup = new THREE.Group();
var floatingPhotoMeshes = [];
const totalBoxes = galleryImages.length;
const radius = 3.2;

galleryImages.forEach((imgSrc, i) => {
  if (!imgSrc) return;
  const angle = (i / totalBoxes) * Math.PI * 2;
  const tex = new THREE.TextureLoader().load(encodeURI(imgSrc));
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.55, 0.06),
    new THREE.MeshBasicMaterial({ map: tex })
  );

  box.position.set(
    Math.cos(angle) * radius,
    1.1 + (i % 3) * 0.35,
    Math.sin(angle) * radius
  );
  box.userData = {
  baseAngle: angle,
  baseY: box.position.y,
  photoSrc: imgSrc
};
  floatingPhotoGroup.add(box);
  window.floatingPhotoMeshes.push(box);
});

scene.add(floatingPhotoGroup);

// 3D PHOTO CLICK AND TOUCH
const photoRaycaster = new THREE.Raycaster();
const photoPointer = new THREE.Vector2();

let photoDown = null;

const photoViewer = document.createElement("div");

photoViewer.style.cssText =
  "display:none;" +
  "position:fixed;" +
  "inset:0;" +
  "z-index:99999;" +
  "background:rgba(0,0,0,0.93);" +
  "justify-content:center;" +
  "align-items:center;";

photoViewer.innerHTML =
  "<button id='photoClose' style='position:absolute;top:15px;right:25px;font-size:40px;color:white;background:none;border:0;cursor:pointer;'>×</button>" +
  "<img id='largePhoto' style='max-width:90%;max-height:85%;object-fit:contain;border:3px solid #ff6699;border-radius:15px;'>";

document.body.appendChild(photoViewer);

function open3DPhoto(src) {
  document.getElementById("largePhoto").src = src;
  photoViewer.style.display = "flex";
}

document.getElementById("photoClose").addEventListener("click", () => {
  photoViewer.style.display = "none";
});

renderer.domElement.addEventListener("pointerdown", (event) => {
  photoDown = {
    x: event.clientX,
    y: event.clientY
  };
});

renderer.domElement.addEventListener("pointerup", (event) => {
  if (!photoDown) return;

  const moved = Math.hypot(
    event.clientX - photoDown.x,
    event.clientY - photoDown.y
  );

  photoDown = null;

  if (moved > 8) return;

  const rect = renderer.domElement.getBoundingClientRect();

  photoPointer.x =
    ((event.clientX - rect.left) / rect.width) * 2 - 1;

  photoPointer.y =
    -((event.clientY - rect.top) / rect.height) * 2 + 1;

  photoRaycaster.setFromCamera(photoPointer, camera);

  const hits = photoRaycaster.intersectObjects(
    window.floatingPhotoMeshes,
    false
  );

  if (hits.length > 0) {
    const src = hits[0].object.userData.photoSrc;

    if (src) open3DPhoto(src);
  }
});

const startOverlay = document.getElementById('start-overlay');
const startBtn = document.getElementById('start-btn');

if (startBtn && startOverlay) {
  startBtn.addEventListener('click', () => {
    startOverlay.classList.add('hidden');

    const audioEl =
      document.getElementById('bg-audio') ||
      document.getElementById('audioPlayer');

    if (audioEl) {
      audioEl.src = 'song2.mp3';
      audioEl.loop = true;
      audioEl.volume = 0.6;
      audioEl.load();

      audioEl.play().catch(error => {
        console.log('Music playback error:', error);
      });
    }
  });
}

const closePanelBtn = document.getElementById('close-panel-btn');
const contentPanel = document.getElementById('content-panel');

if (closePanelBtn) {
  closePanelBtn.addEventListener('click', () => {
    if (contentPanel) {
      contentPanel.classList.remove('open', 'active', 'visible', 'show');
      contentPanel.style.display = 'none';
    }
    if (typeof focusedType !== 'undefined') {
      focusedType = null;
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && contentPanel) {
    contentPanel.classList.remove('open', 'active', 'visible', 'show');
    contentPanel.style.display = 'none';
    if (typeof focusedType !== 'undefined') {
      focusedType = null;
    }
  }
});

let isDraggingPhotos = false;
let prevPointerX = 0;

renderer.domElement.addEventListener('pointerdown', (e) => {
  isDraggingPhotos = true;
  prevPointerX = e.clientX;
});

window.addEventListener('pointermove', (e) => {
  if (!isDraggingPhotos || typeof floatingPhotoGroup === 'undefined') return;
  const deltaX = e.clientX - prevPointerX;
  prevPointerX = e.clientX;
  floatingPhotoGroup.rotation.y += deltaX * 0.008;
});

window.addEventListener('pointerup', () => {
  isDraggingPhotos = false;
});