// What visitors see lives here. Edit this file and commit on GitHub to publish.
// roles: the words that cycle in the hero pill. Start a word with ~ when it is an
//   adjective, so the line reads "I'm curious" and not "I'm a curious".
// showcase: the 2x2 square at the top. Each slot names a project and its clip (animated WebP or still image).
//   Leave "project" empty for a blank slot. Add up to 4 slots.
//   The clips are real gameplay captures from the live builds.
//   With Motion set to Reduced, the square shows plain still images instead.
// Flagship projects show their stories (why / bug / learned) on the page.
// track: the filter group a project sits in under More builds: "games", "stem" or "tools".
// Order: under More builds, projects show in this array order by default (best first).
(function () {
const DEFAULTS = {
  title: "ncstemlabs",
  name: "ncstemlabs",
  email: "nikhilnemo@gmail.com",
  formUrl: "https://forms.gle/ctRTf1xuT1dCAFqZ9",
  tagline: "I build games, science labs and tools that actually run.",
  roles: [
    "Game dev", "Sim builder", "Toolmaker", "Frontend tinkerer", "Engineer",
    "STEM lover", "~curious", "Physics nerd", "UI architect", "Interface builder", "Problem solver"
  ],
  showcase: [
    { project: "starfall", clip: "images/clips/starfall.webp" },
    { project: "vector", clip: "images/clips/vector.webp" },
    { project: "riftline", clip: "images/clips/riftline.webp" },
    { project: "malform", clip: "images/clips/malform.webp" }
  ],
  projects: [
    { id: "malform", name: "MALFORM", desc: "Top-down zombie survival shooter with six districts, bosses, auto-fire combat and an upgrade shop.", stack: ["TypeScript", "Canvas 2D", "Vite"], repo: "https://github.com/ncstemlabs/Malform/tree/freebuff/1598eb1f71928efbabec7550", live: "https://malform.vercel.app", thumb: "images/malform-upload.jpg", track: "games", updated: "2026-12-30", flagship: true, why: "I wanted a survival shooter where every run gets loud fast: hordes, bosses and a shop to spend your coins in.", bug: "A boss can outlast its time slot. The schedule now waits for the current boss to go down, so two bosses never stack.", learned: "Pacing beats raw enemy count. A pause to pick an upgrade makes the next horde feel earned." },
    { id: "starfall", name: "Starfall", desc: "Arcade space shooter with bosses, upgrades and a ship garage.", stack: ["Phaser 3", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/starfall", live: "https://starfallv1.vercel.app", thumb: "images/starfall-upload.jpg", track: "games", updated: "2026-12-15", flagship: true, why: "I wanted a shooter that feels fast in the first ten seconds.", bug: "Progress vanished on reload. I gathered every save into one state and tested each screen.", learned: "Clear feedback beats big features. A game lives on how it feels." },
    { id: "biosphere", name: "Biosphere", desc: "Grassland simulator. Change sun, rain or heat and watch rabbits and foxes respond.", stack: ["React", "TypeScript", "SVG", "Vite"], repo: "https://github.com/ncstemlabs/Biosphere", live: "https://biosphere-ecosystem.vercel.app", thumb: "images/biosphere-upload.jpg", track: "stem", updated: "2026-12-22" },
    { id: "physlab", name: "PhysLab", desc: "Physics concepts you can play with: live controls, graphs and guided labs.", stack: ["React", "TypeScript", "Canvas", "Vite"], repo: "https://github.com/ncstemlabs/PhysLab", live: "https://physlab-nine.vercel.app", thumb: "images/physlab-upload.jpg", track: "stem", updated: "2026-12-19" },
    { id: "perceptron", name: "Perceptron", desc: "Machine-learning lab: pick a dataset, build a neural network and check every parameter.", stack: ["React", "TypeScript", "SVG", "Vite"], repo: "https://github.com/ncstemlabs/Perceptron/tree/freebuff/bf64c1652b02bbcce5dd7c46", live: "https://perceptron-sim.vercel.app", thumb: "images/perceptron-upload.jpg", track: "stem", updated: "2026-12-30" },
    { id: "util", name: "util.", desc: "Everyday tools in one quiet dashboard.", stack: ["React", "JavaScript", "Vite"], repo: "https://github.com/ncstemlabs/util.", live: "https://util-tools-gamma.vercel.app/", thumb: "images/util-upload.jpg", track: "tools", updated: "2026-12-19" },
    { id: "typeflow", name: "TypeFlow", desc: "Typing trainer with live graphs and custom text.", stack: ["HTML", "CSS", "JavaScript", "Canvas"], repo: "https://github.com/ncstemlabs/typeflow", live: "https://typeflow-indol-eight.vercel.app", thumb: "images/typeflow-upload.jpg", track: "tools", updated: "2026-12-14" },
    { id: "focusflow", name: "FocusFlow", desc: "Flip clock and Pomodoro focus timer.", stack: ["React", "JavaScript", "Tailwind CSS", "Vite"], repo: "https://github.com/ncstemlabs/focusflow", live: "https://focusflow-five-beige.vercel.app", thumb: "images/focusflow-upload.jpg", track: "tools", updated: "2026-12-05" },
    { id: "riftline", name: "Riftline", desc: "Fantasy-meets-tech tower defense with hand-painted isometric maps.", stack: ["React", "TypeScript", "Canvas", "Vite"], repo: "https://github.com/ncstemlabs/Riftline", live: "https://riftline-v4.vercel.app", thumb: "images/riftline-upload.jpg", track: "games", updated: "2026-12-17", flagship: true, why: "I wanted a tower defense where the maps feel hand-painted, not built from a grid.", bug: "Enemies slipped past towers when the path bent. I fixed the path maths and tested every day of a run.", learned: "Strategy needs clear choices. A few towers with real trade-offs beat a long list of buttons." },
    { id: "vector", name: "Vector", desc: "Browser FPS aim trainer. Six drills, five weapons, five difficulty levels.", stack: ["React", "TypeScript", "Three.js", "Vite"], repo: "https://github.com/ncstemlabs/AimLab-Mini", live: "https://aimlab-mini.vercel.app", thumb: "images/vector-upload.jpg", track: "games", updated: "2026-12-26", flagship: true, why: "I wanted aim training that runs in a browser tab, on any machine, with no download.", bug: "Weapon swaps and target hits fell out of sync under fast clicks. One shared session state fixed it.", learned: "Feedback is the product. A hit must feel instant, even when the scene gets busy." },
    { id: "gradepoint", name: "GradePoint", desc: "GPA calculator with custom scales and CSV import.", stack: ["JavaScript", "CSS", "Node.js"], repo: "https://github.com/ncstemlabs/GradePoint", live: "https://grade-point-ten.vercel.app", thumb: "images/gradepoint-upload.jpg", track: "tools", updated: "2026-12-19" },
    { id: "costlens", name: "CostLens", desc: "See where recurring costs add up.", stack: ["React", "JavaScript", "Recharts", "Vite"], repo: "https://github.com/ncstemlabs/CostLens", live: "https://costlens-five.vercel.app", thumb: "images/costlens-upload.jpg", track: "tools", updated: "2026-12-06" },
    { id: "splitlab", name: "SplitLab", desc: "Swim workout builder with pace math and PDF export.", stack: ["React", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/SplitLab", live: "https://splitlab-nine.vercel.app", thumb: "images/splitlab-upload.jpg", track: "tools", updated: "2026-12-19" },
    { id: "derma", name: "Derma", desc: "Skincare tracker: products, streaks and weekly progress.", stack: ["React", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/Derma", live: "https://derma-skincare.vercel.app/", thumb: "images/derma-upload.jpg", track: "tools", updated: "2026-12-21" },
    { id: "atmos", name: "Atmos", desc: "Blend ambient sounds into your own soundscape.", stack: ["React", "TypeScript", "Web Audio API", "Vite"], repo: "https://github.com/ncstemlabs/Atmos", live: "https://atmos-qualitysound.vercel.app", thumb: "images/atmos-upload.jpg", track: "tools", updated: "2026-12-21" }
  ]
};
window.SITE_DATA = DEFAULTS;
})();
