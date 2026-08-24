# 🖐️ Three.js Hand-Controlled Particles

An interactive 3D WebGL particle morphing application controlled in real-time by hand gestures using **Three.js** and **Google MediaPipe Hands**.

---

## ✨ Features

- **Real-Time Hand Tracking**: Tracks index finger using webcam and `@mediapipe/hands`.
- **Gesture Control**: Pinching index finger and thumb contracts particle cloud and changes colors.
- **3D Morphing Shapes**:
  - 💖 **Heart** (Key `1`)
  - 🪐 **Saturn** (Key `2`)
  - 🌐 **Sphere** (Key `3`)
- **GPU Accelerated**: 5,000 WebGL additive blended particles.

---

## 📁 Repository Structure

```
threejs-hand-particles/
├── index.html        # Main HTML layout & library imports
├── styles.css        # Visual styling & glassmorphism UI overlay
├── app.js            # Three.js 3D rendering & MediaPipe tracking logic
├── package.json      # Project setup & local dev script
├── README.md         # Full project documentation
└── .gitignore        # Git ignore rules
```

---

## 🚀 How to Run Locally

Webcam access requires a local web server (or HTTPS) to work properly in modern browsers.

### Option 1: VS Code Live Server
Right-click `index.html` in VS Code and select **"Open with Live Server"**.

### Option 2: Node.js / npx
```bash
npx serve .
```
Then visit `http://localhost:3000`.

### Option 3: Python
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

---

## 🎮 Controls

| Action | Input | Effect |
| :--- | :--- | :--- |
| **Move Particles** | 👆 Index Finger | Moves particle system around the screen |
| **Pinch** | 👌 Thumb + Index | Shrinks particle system & changes color palette |
| **Heart Shape** | ⌨️ Press `1` | Morphs particles into 3D Heart |
| **Saturn Shape** | ⌨️ Press `2` | Morphs particles into Saturn with rings |
| **Sphere Shape** | ⌨️ Press `3` | Morphs particles into 3D Sphere |

---

## 🌐 Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g., `threejs-hand-particles`).
2. Run the following commands in your terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/threejs-hand-particles.git
   git push -u origin main
   ```
3. Go to **Settings** > **Pages** in your GitHub repository.
4. Set **Branch** to `main` and folder to `/ (root)`.
5. Click **Save**. Your site will be live on GitHub Pages!
