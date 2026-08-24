// --- CONFIGURATION ---
const PARTICLE_COUNT = 5000;
const targetPositions = new Float32Array(PARTICLE_COUNT * 3);
const lerpSpeed = 0.05;

const statusElement = document.getElementById('status');

// --- THREE.JS SETUP ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 20;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// Particle Geometry & Attributes
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(PARTICLE_COUNT * 3);
const colors = new Float32Array(PARTICLE_COUNT * 3);

for (let i = 0; i < PARTICLE_COUNT * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 40;
    positions[i + 1] = (Math.random() - 0.5) * 40;
    positions[i + 2] = (Math.random() - 0.5) * 40;

    colors[i] = Math.random();
    colors[i + 1] = Math.random();
    colors[i + 2] = Math.random();
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({
    size: 0.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending
});

const particleSystem = new THREE.Points(geometry, material);
scene.add(particleSystem);

// --- SHAPE GENERATORS ---
function setHeart() {
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const t = Math.random() * Math.PI * 2;
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        const r = Math.random();
        targetPositions[i * 3] = x * 0.4 * r;
        targetPositions[i * 3 + 1] = y * 0.4 * r;
        targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
}

function setSaturn() {
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        if (i < PARTICLE_COUNT * 0.6) { // Inner Planet Sphere
            const phi = Math.acos(-1 + (2 * i) / (PARTICLE_COUNT * 0.6));
            const theta = Math.sqrt(PARTICLE_COUNT * 0.6 * Math.PI) * phi;
            targetPositions[i * 3] = 4 * Math.cos(theta) * Math.sin(phi);
            targetPositions[i * 3 + 1] = 4 * Math.sin(theta) * Math.sin(phi);
            targetPositions[i * 3 + 2] = 4 * Math.cos(phi);
        } else { // Outer Flat Rings
            const angle = Math.random() * Math.PI * 2;
            const radius = 6 + Math.random() * 3;
            targetPositions[i * 3] = Math.cos(angle) * radius;
            targetPositions[i * 3 + 1] = Math.sin(angle) * radius * 0.3;
            targetPositions[i * 3 + 2] = Math.sin(angle) * radius;
        }
    }
}

function setSphere() {
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const phi = Math.acos(-1 + (2 * i) / PARTICLE_COUNT);
        const theta = Math.sqrt(PARTICLE_COUNT * Math.PI) * phi;
        targetPositions[i * 3] = 8 * Math.cos(theta) * Math.sin(phi);
        targetPositions[i * 3 + 1] = 8 * Math.sin(theta) * Math.sin(phi);
        targetPositions[i * 3 + 2] = 8 * Math.cos(phi);
    }
}

// Initial shape set to Sphere
setSphere();

// --- HAND TRACKING SETUP ---
const videoElement = document.getElementById('input_video');

const hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
    maxNumHands: 1,
    modelComplexity: 1,
    minDetectionConfidence: 0.7,
    minTrackingConfidence: 0.7
});

hands.onResults((results) => {
    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        if (statusElement) statusElement.textContent = "Status: Hand Detected 🖐️";
        const landmarks = results.multiHandLandmarks[0];

        // Index finger tip (Landmark 8)
        const indexTip = landmarks[8];
        const targetX = (0.5 - indexTip.x) * 40;
        const targetY = (0.5 - indexTip.y) * 40;

        // Smooth particle system movement toward finger position
        particleSystem.position.x += (targetX - particleSystem.position.x) * 0.1;
        particleSystem.position.y += (targetY - particleSystem.position.y) * 0.1;

        // Pinch gesture detection (Thumb Tip landmark 4 & Index Tip landmark 8)
        const thumbTip = landmarks[4];
        const distance = Math.sqrt(
            Math.pow(indexTip.x - thumbTip.x, 2) +
            Math.pow(indexTip.y - thumbTip.y, 2)
        );

        if (distance < 0.05) {
            particleSystem.scale.set(0.2, 0.2, 0.2);
            material.color.setHSL(Math.random(), 0.8, 0.5);
        } else {
            particleSystem.scale.set(1, 1, 1);
        }
    } else {
        if (statusElement) statusElement.textContent = "Status: Searching for Hand... 🔍";
    }
});

const cameraFeed = new Camera(videoElement, {
    onFrame: async () => {
        await hands.send({ image: videoElement });
    },
    width: 640,
    height: 480
});

cameraFeed.start()
    .then(() => {
        if (statusElement) statusElement.textContent = "Status: Camera Active. Show hand!";
    })
    .catch((err) => {
        console.error("Camera access error:", err);
        if (statusElement) statusElement.textContent = "Status: Camera access error!";
    });

// --- KEYBOARD LISTENERS ---
window.addEventListener('keydown', (e) => {
    if (e.key === '1') setHeart();
    if (e.key === '2') setSaturn();
    if (e.key === '3') setSphere();
});

// --- ANIMATION LOOP ---
function animate() {
    requestAnimationFrame(animate);

    const posAttr = geometry.attributes.position;
    for (let i = 0; i < PARTICLE_COUNT * 3; i++) {
        posAttr.array[i] += (targetPositions[i] - posAttr.array[i]) * lerpSpeed;
    }
    posAttr.needsUpdate = true;

    // Continuous rotation
    particleSystem.rotation.y += 0.005;

    renderer.render(scene, camera);
}

// Handle Window Resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
