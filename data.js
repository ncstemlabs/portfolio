// What visitors see lives here. Edit this file and commit on GitHub to publish.
// Flagship projects show their stories (why / bug / learned) on the page.
// clips: optional list of 4 image or GIF links for the 2x2 preview. Leave it out to use thumb.
(function () {
const DEFAULTS = {
  title: "ncstemlabs",
  name: "Nikhil Yerraguntla",
  email: "nikhilnemo@gmail.com",
  // TODO: paste your Google Form link here when it is ready.
  formUrl: "about:blank",
  tagline: "I build games, science labs and tools that actually run.",
  status: [
    { tone: "green", label: "Available" },
    { tone: "amber", label: "Building" },
    { tone: "red", label: "Away" }
  ],
  projects: [
    { id: "starfall", name: "Starfall", desc: "Arcade space shooter with bosses, upgrades and a ship garage.", stack: ["Phaser 3", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/starfall", live: "https://starfallv1.vercel.app", thumb: "images/starfall-upload.jpg", track: "games", updated: "2026-12-15", flagship: true, why: "I wanted a shooter that feels fast in the first ten seconds.", bug: "Progress vanished on reload. I gathered every save into one state and tested each screen.", learned: "Clear feedback beats big features. A game lives on how it feels." },
    { id: "biosphere", name: "Biosphere", desc: "Grassland simulator. Change sun, rain or heat and watch rabbits and foxes respond.", stack: ["React", "TypeScript", "SVG", "Vite"], repo: "https://github.com/ncstemlabs/Biosphere", live: "https://biosphere-ecosystem.vercel.app", thumb: "images/biosphere-upload.jpg", track: "math", updated: "2026-12-22", flagship: true, why: "Ecology makes sense when you can change one thing and watch what follows.", bug: "Rabbit and fox numbers swung too hard. I split the maths out and tuned it step by step.", learned: "Keep the model apart from the picture. Both become easier to test." },
    { id: "splitlab", name: "SplitLab", desc: "Swim workout builder with pace math and PDF export.", stack: ["React", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/SplitLab", live: "https://splitlab-nine.vercel.app", thumb: "images/splitlab-upload.jpg", track: "tools", updated: "2026-12-19", flagship: true, why: "I wanted a quick, private way to plan swim sets and print them.", bug: "Splits, saved workouts and the PDF had to match. One module each kept fixes small.", learned: "Good tools stay out of the way. Fast, quiet screens win." },
    { id: "riftline", name: "Riftline", desc: "Fantasy-meets-tech tower defense with hand-painted isometric maps.", stack: ["React", "TypeScript", "Canvas", "Vite"], repo: "https://github.com/ncstemlabs/Riftline", live: "https://riftline-v4.vercel.app", thumb: "images/riftline-upload.jpg", track: "games", updated: "2026-12-17" },
    { id: "vector", name: "Vector", desc: "Browser FPS aim trainer. Six drills, five weapons, five difficulty levels.", stack: ["React", "TypeScript", "Three.js", "Vite"], repo: "https://github.com/ncstemlabs/AimLab-Mini", live: "https://aimlab-mini.vercel.app", thumb: "images/vector-upload.jpg", track: "games", updated: "2026-12-26" },
    { id: "physlab", name: "PhysLab", desc: "Physics concepts you can play with: live controls, graphs and guided labs.", stack: ["React", "TypeScript", "Canvas", "Vite"], repo: "https://github.com/ncstemlabs/PhysLab", live: "https://physlab-nine.vercel.app", thumb: "images/physlab-upload.jpg", track: "math", updated: "2026-12-19" },
    { id: "gradepoint", name: "GradePoint", desc: "GPA calculator with custom scales and CSV import.", stack: ["JavaScript", "CSS", "Node.js"], repo: "https://github.com/ncstemlabs/GradePoint", live: "https://grade-point-ten.vercel.app", thumb: "images/gradepoint-upload.jpg", track: "tools", updated: "2026-12-19" },
    { id: "util", name: "util.", desc: "Everyday tools in one quiet dashboard.", stack: ["React", "JavaScript", "Vite"], repo: "https://github.com/ncstemlabs/util.", live: "https://util-tools-gamma.vercel.app/", thumb: "images/util-upload.jpg", track: "tools", updated: "2026-12-19" },
    { id: "typeflow", name: "TypeFlow", desc: "Typing trainer with live graphs and custom text.", stack: ["HTML", "CSS", "JavaScript", "Canvas"], repo: "https://github.com/ncstemlabs/typeflow", live: "https://typeflow-indol-eight.vercel.app", thumb: "images/typeflow-upload.jpg", track: "tools", updated: "2026-12-14" },
    { id: "focusflow", name: "FocusFlow", desc: "Flip clock and Pomodoro focus timer.", stack: ["React", "JavaScript", "Tailwind CSS", "Vite"], repo: "https://github.com/ncstemlabs/focusflow", live: "https://focusflow-five-beige.vercel.app", thumb: "images/focusflow-upload.jpg", track: "tools", updated: "2026-12-05" },
    { id: "costlens", name: "CostLens", desc: "See where recurring costs add up.", stack: ["React", "JavaScript", "Recharts", "Vite"], repo: "https://github.com/ncstemlabs/CostLens", live: "https://costlens-five.vercel.app", thumb: "images/costlens-upload.jpg", track: "tools", updated: "2026-12-06" },
    { id: "derma", name: "Derma", desc: "Skincare tracker: products, streaks and weekly progress.", stack: ["React", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/Derma", live: "https://derma-skincare.vercel.app/", thumb: "images/derma-upload.jpg", track: "tools", updated: "2026-12-21" },
    { id: "atmos", name: "Atmos", desc: "Blend ambient sounds into your own soundscape.", stack: ["React", "TypeScript", "Web Audio API", "Vite"], repo: "https://github.com/ncstemlabs/Atmos", live: "https://atmos-qualitysound.vercel.app", thumb: "images/atmos-upload.jpg", track: "tools", updated: "2026-12-21" }
  ]
};
window.SITE_DATA = DEFAULTS;
})();
