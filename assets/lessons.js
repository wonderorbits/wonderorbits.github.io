/* The list of every lesson on the site.
   To add one: copy an existing lesson page, then add a line here.
   The home page and the age-group pages build their lists from this file. */
const LESSONS = [
  { level: "launchpad", file: "count-the-stars.html", subject: "Counting", title: "Count the stars", about: "Tap each star and count out loud, up to 10." },
  { level: "launchpad", file: "dinosaurs/index.html", subject: "Chinese and English words", title: "Tap the dinosaurs", about: "Tap a dinosaur to hear it roar and say its name." },
  { level: "launchpad", file: "ocean/index.html", subject: "Chinese and English words", title: "Tap the ocean", about: "Meet sea animals, pop bubbles and open a treasure chest." },
  { level: "launchpad", file: "music-train/index.html", subject: "Rhythm and music", title: "Robot dino music train", about: "Drum along, copy a beat and hatch an egg." },
  { level: "moon", file: "make-ten.html", subject: "Math", title: "Make ten", about: "Fill the empty seats on a ten-seat rocket." },
  { level: "planets", file: "age-on-other-planets.html", subject: "Math and space", title: "How old are you on Mars?", about: "Divide by a planet's year to find your age there." },
  { level: "stars", file: "line-through-stars.html", subject: "Algebra", title: "A line through two stars", about: "Choose a slope and an intercept to connect them." },
  { level: "galaxies", file: "launch-an-orbit.html", subject: "Physics", title: "Launch an orbit", about: "Pick a launch speed. Will it crash, circle, or escape?" },
];
document.querySelectorAll("[data-lessons]").forEach((ul) => {
  const level = ul.dataset.lessons, base = ul.dataset.base || "";
  for (const l of LESSONS.filter((x) => x.level === level)) {
    const li = document.createElement("li"), a = document.createElement("a");
    a.href = base + l.file;
    for (const [tag, cls, text] of [["span", "subject", l.subject], ["strong", "", l.title], ["span", "", l.about]]) {
      const e = document.createElement(tag); e.className = cls; e.textContent = text; a.append(e);
    }
    li.append(a); ul.append(li);
  }
});
