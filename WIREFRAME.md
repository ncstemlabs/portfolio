# ncstemlabs page: wireframe labels

This is the page layout, top to bottom. The labels are notes only. I did not change the page to match them.

## Page layout (top to bottom)

1. Top bar: brand on the left. Section links, GitHub link, theme button, colour button and the contact button on the right.
2. Hero: role pill and the big "ncstemlabs" title on folded paper. Sub line: "16 projects, all live in your browser. No installs." Then "Explore the work".
3. Live looks: a 2x2 grid of clips for Starfall, Vector, Riftline and MALFORM.
4. STEM labs: "Science you can play with." Then a bento grid of Biosphere, MathLab, PhysLab and Perceptron. Two "Add project" slots sit in it.
5. Flagship projects: big cards with "Why I made it", "Hardest bug" and "What I learned".
6. Focus: the cross-section chart. Each node opens and lists its projects.
7. How I build: six steps in a ring, then the Build -> Test -> Refine -> Release -> Repeat line.
8. More builds: filters, search, sort, Cards/Table view, then the list. The pick row ("New here? Try Starfall" and "Pick one for me") sits at the top of this section.
9. Contact: email, Copy button and the feedback link.
10. Footer and the Back to top button.

## Wins to keep (w1-w5)

- w1: The folded-paper hero. The big title on the paper card is the strongest first look.
- w2: The "New here? Try Starfall" link and the "Pick one for me" button. A new visitor gets a start point right away.
- w3: The flagships with real stories ("Why I made it", "Hardest bug", "What I learned"). People trust a build more when they see the work behind it.
- w4: The STEM labs bento with a big card and small cards. It makes the labs the main event.
- w5: Chart tags that jump to the matching filter in More builds. The chart and the list now work together.

## Fixes (f1-f5)

- f1: The hero sub line says "16 projects" hard-coded in HTML. It should come from data.js so it never goes stale.
- f2: The flagships heading says "Four I'm proud of." in HTML. It should follow the real flagship count and names.
- f3: The STEM sub line lists "physics, math, biology and machine learning". Keep it in sync when a new lab type is added.
- f4: "Add project" placeholder slots take space in the STEM bento. When a real lab arrives, fill the slot or show the count.
- f5: The Focus node text says "biology" only. It could also name the new Physics labs (Motion, Circular Motion) and MathLab Lesson 10.

## Things to remove (r1-r4)

- r1: The two "Add project" placeholder cards. They look like empty content to a visitor.
- r2: The "For a smoother experience, view this site on a desktop." note. It tells phone users the site is not for them.
- r3: The "Shared Culture" node with the "No downloads, no logins..." text. It is vague and repeats the hero.
- r4: The uppercase "Deployment feeds back into refinement" label over the six steps. The loop line below already says it.
