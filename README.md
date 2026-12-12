# MuscleMap 3D

Interactive 3D human body (male and female). Drag to rotate, pinch to zoom, tap a muscle to see its name plus ranked Gym and Home exercises. Switch between General (muscle groups) and Detailed (single muscles).

Plain HTML/CSS/JS, no build step. 3D uses three.js loaded from a CDN, so it needs an internet connection.

## Put it online with GitHub Pages
1. Upload all files in this folder to a GitHub repo (index.html must be at the top level).
2. Repo Settings > Pages > Source: Deploy from a branch > main > / (root) > Save.
3. After a minute it is live at https://YOUR-USERNAME.github.io/REPO-NAME/
4. On iPhone: open the link, tap Share > Add to Home Screen.

## Files
- index.html - page
- style.css - theme (blue male, pink female, dark background)
- data.js - exercise lists, muscle names/groups, body shape and muscle placement
- app.js - 3D scene, rotation/zoom/tap, UI
