// ncstemlabs data. Put this file as data.js in the repo root and commit it on GitHub to publish.
// roles: the words that cycle in the hero pill. Start a word with ~ when it is an adjective.
// showcase: the 2x2 square at the top. Each slot names a project and its clip (animated WebP or still image).
// track: the filter group a project sits in under More builds: "games", "stem" or "tools".
// heroSub: the line under the hero title, if you changed it in Quick edit.
// text: fixed page text you changed in Quick edit (found in index.html and data.js, by key).
// Saved from Quick edit on 2027-01-01.
// Other text you changed in Quick edit (not read from this file):
//   f:vector:desc: "FPS aim trainer with various weapons, difficulty, and training drills, including full combat simulations."
//   f:starfall:why: "I wanted to play some sort of arcade space shooter like Galaga, but couldn't find one. This led me to try to build one with better visuals and mechanics as one of my very first projects."
//   f:starfall:bug: "Certain touch controls crashed the game on mobile, so I had to rework how the game handled touch input."
//   f:starfall:learned: "I learnt how to get a game to work across all platforms and devices while preventing new added features from breaking preexisting functional ones."
//   f:malform:why: "I wanted a game that allowed you to shoot endless waves while collecting upgrades along the way as the game became progressively harder."
//   f:malform:bug: "The boss scheduler could spawn a new boss while the previous one was still alive, so I had to fix the scheduling logic to wait until the active boss was defeated."
//   f:malform:learned: "The game has to check the current game state, since one system can trigger something that shouldn't happen yet."
//   f:riftline:why: "I always liked TDS games, but I wanted one with a nicer visual style and with maps that restrict you from always positioning your towers in the same area."
//   f:riftline:bug: "Enemies could teleport off of the intended route, and tower targeting wasn't always selecting the right enemy to attack."
//   f:riftline:learned: "The coordinates used internally in the game don't always match what shows up on screen, which taught me how important coordinate calculations are."
//   f:vector:why: "I got tired of losing to tryhards in FPS games, so I wanted to build a tool that could help me improve my aim."
//   f:vector:bug: "Scoping made the crosshair positioning inaccurate, especially on mobile. I had to fix the aiming coordinates were calculated."
//   f:vector:learned: "Everything needs to use consistent positioning, and different screen sizes/input methods can expose problems that aren't noticeable on one device."
(function () {
const DEFAULTS = {
  title: "ncstemlabs",
  name: "ncstemlabs",
  email: "nikhilnemo@gmail.com",
  formUrl: "https://forms.gle/ctRTf1xuT1dCAFqZ9",
  tagline: "STEM labs, interactive games, and everyday utilities I built for you to try out.",
  roles: ["Game dev", "Sim builder", "Toolmaker", "Frontend tinkerer", "Engineer", "STEM lover", "~curious", "Physics nerd", "UI architect", "Interface builder", "Problem solver"],
  showcase: [
    { project: "starfall", clip: "images/clips/starfall.webp" },
    { project: "vector", clip: "images/clips/vector.webp" },
    { project: "riftline", clip: "images/clips/riftline.webp" },
    { project: "malform", clip: "images/clips/malform.webp" }
  ],
  projects: [
    { id: "malform", name: "MALFORM", desc: "A top-down zombie shooter where you fight bosses, collect charms, and upgrade weapons to increase your chances of survival.", stack: ["TypeScript", "Canvas 2D", "Vite"], repo: "https://github.com/ncstemlabs/Malform/tree/freebuff/1598eb1f71928efbabec7550", live: "https://malform.vercel.app", thumb: "images/malform-upload.jpg", track: "games", updated: "2026-12-30", flagship: true, why: "I wanted a game that allowed you to shoot endless waves while collecting upgrades along the way as the game became progressively harder.", bug: "The boss scheduler could spawn a new boss while the previous one was still alive, so I had to fix the scheduling logic to wait until the active boss was defeated.", learned: "The game has to check the current game state, since one system can trigger something that shouldn't happen yet." },
    { id: "starfall", name: "Starfall", desc: "A space shooter inspired by classic arcade games, featuring multiple game modes, boss fights, a garage for customizing your spacecraft, and more.", stack: ["Phaser 3", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/starfall", live: "https://starfallv1.vercel.app", thumb: "images/starfall-upload.jpg", track: "games", updated: "2026-12-15", flagship: true, why: "I wanted to play some sort of arcade space shooter like Galaga, but couldn't find one. This led me to try to build one with better visuals and mechanics as one of my very first projects.", bug: "Certain touch controls crashed the game on mobile, so I had to rework how the game handled touch input.", learned: "I learnt how to get a game to work across all platforms and devices while preventing new added features from breaking preexisting functional ones." },
    { id: "biosphere", name: "Biosphere", desc: "Grassland simulator. Change sun, rain or heat and watch rabbits and foxes respond.", stack: ["React", "TypeScript", "SVG", "Vite"], repo: "https://github.com/ncstemlabs/Biosphere", live: "https://biosphere-ecosystem.vercel.app", thumb: "images/biosphere-upload.jpg", track: "stem", updated: "2026-12-22" },
    { id: "physlab", name: "PhysLab", desc: "Physics concepts you can play with: live controls, graphs and guided labs.", stack: ["React", "TypeScript", "Canvas", "Vite"], repo: "https://github.com/ncstemlabs/PhysLab", live: "https://physlab-nine.vercel.app", thumb: "images/physlab-upload.jpg", track: "stem", updated: "2026-12-19" },
    { id: "mathlab", name: "MathLab", desc: "Math concepts you can play with: guided lessons, live graphs and an interactive lab.", stack: ["React", "TypeScript", "Next.js"], repo: "https://github.com/ncstemlabs/MathLab", live: "https://mathlab-alpha.vercel.app", thumb: "images/mathlab-upload.jpg", track: "stem", updated: "2027-01-01" },
    { id: "perceptron", name: "Perceptron", desc: "Machine-learning lab: pick a dataset, build a neural network and check every parameter.", stack: ["React", "TypeScript", "SVG", "Vite"], repo: "https://github.com/ncstemlabs/Perceptron/tree/freebuff/bf64c1652b02bbcce5dd7c46", live: "https://perceptron-sim.vercel.app", thumb: "images/perceptron-upload.jpg", track: "stem", updated: "2026-12-30" },
    { id: "util", name: "util.", desc: "Everyday tools in one quiet dashboard.", stack: ["React", "JavaScript", "Vite"], repo: "https://github.com/ncstemlabs/util.", live: "https://util-tools-gamma.vercel.app/", thumb: "images/util-upload.jpg", track: "tools", updated: "2026-12-19" },
    { id: "typeflow", name: "TypeFlow", desc: "Typing trainer with live graphs and custom text.", stack: ["HTML", "CSS", "JavaScript", "Canvas"], repo: "https://github.com/ncstemlabs/typeflow", live: "https://typeflow-indol-eight.vercel.app", thumb: "images/typeflow-upload.jpg", track: "tools", updated: "2026-12-14" },
    { id: "focusflow", name: "FocusFlow", desc: "Flip clock and Pomodoro focus timer.", stack: ["React", "JavaScript", "Tailwind CSS", "Vite"], repo: "https://github.com/ncstemlabs/focusflow", live: "https://focusflow-five-beige.vercel.app", thumb: "images/focusflow-upload.jpg", track: "tools", updated: "2026-12-05" },
    { id: "riftline", name: "Riftline", desc: "Fantasy-meets-tech tower defense game where you need to think strategically in order to win.", stack: ["React", "TypeScript", "Canvas", "Vite"], repo: "https://github.com/ncstemlabs/Riftline", live: "https://riftline-v4.vercel.app", thumb: "images/riftline-upload.jpg", track: "games", updated: "2026-12-17", flagship: true, why: "I always liked TDS games, but I wanted one with a nicer visual style and with maps that restrict you from always positioning your towers in the same area.", bug: "Enemies could teleport off of the intended route, and tower targeting wasn't always selecting the right enemy to attack.", learned: "The coordinates used internally in the game don't always match what shows up on screen, which taught me how important coordinate calculations are." },
    { id: "vector", name: "Vector", desc: "FPS aim trainer with various weapons, difficulty, and training drills, including full combat simulations.", stack: ["React", "TypeScript", "Three.js", "Vite"], repo: "https://github.com/ncstemlabs/AimLab-Mini", live: "https://aimlab-mini.vercel.app", thumb: "images/vector-upload.jpg", track: "games", updated: "2026-12-26", flagship: true, why: "I got tired of losing to tryhards in FPS games, so I wanted to build a tool that could help me improve my aim.", bug: "Scoping made the crosshair positioning inaccurate, especially on mobile. I had to fix the aiming coordinates were calculated.", learned: "Everything needs to use consistent positioning, and different screen sizes/input methods can expose problems that aren't noticeable on one device." },
    { id: "gradepoint", name: "GradePoint", desc: "GPA calculator with custom scales and CSV import.", stack: ["JavaScript", "CSS", "Node.js"], repo: "https://github.com/ncstemlabs/GradePoint", live: "https://grade-point-ten.vercel.app", thumb: "images/gradepoint-upload.jpg", track: "tools", updated: "2026-12-19" },
    { id: "costlens", name: "CostLens", desc: "See where recurring costs add up.", stack: ["React", "JavaScript", "Recharts", "Vite"], repo: "https://github.com/ncstemlabs/CostLens", live: "https://costlens-five.vercel.app", thumb: "images/costlens-upload.jpg", track: "tools", updated: "2026-12-06" },
    { id: "splitlab", name: "SplitLab", desc: "Swim workout builder with pace math and PDF export.", stack: ["React", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/SplitLab", live: "https://splitlab-nine.vercel.app", thumb: "images/splitlab-upload.jpg", track: "tools", updated: "2026-12-19" },
    { id: "derma", name: "Derma", desc: "Skincare tracker: products, streaks and weekly progress.", stack: ["React", "TypeScript", "Vite"], repo: "https://github.com/ncstemlabs/Derma", live: "https://derma-skincare.vercel.app/", thumb: "images/derma-upload.jpg", track: "tools", updated: "2026-12-21" },
    { id: "atmos", name: "Atmos", desc: "Blend ambient sounds into your own soundscape.", stack: ["React", "TypeScript", "Web Audio API", "Vite"], repo: "https://github.com/ncstemlabs/Atmos", live: "https://atmos-qualitysound.vercel.app", thumb: "images/atmos-upload.jpg", track: "tools", updated: "2026-12-21" }
  ],
  text: {
    tp2: "Use AI assistance to turn the plan into a functional v1.",
    tp3: "Read the code and check over the logic for any potential issues.",
    tp4: "Run the app to test for any bugs or things that could be improved.",
    tp5: "Fix any bugs, improve usability, and test again.",
    tp6: "Send to family and friends, gather feedback, and synthesize everything to find what to refine next.",
    howTitle: "The process from idea to release.",
    focusSub: "Computation, simulations, tools/interfaces, and the underlying system between them all.",
    tagline: "STEM labs, interactive games, and everyday utilities I built for you to try out."
  }
};
window.SITE_DATA = DEFAULTS;
})();
