# WonderOrbits

Free learning activities for kids from age 2 through high school. Plain HTML, CSS and JavaScript, with nothing to build or install.

## Put it on GitHub Pages

1. Create a free GitHub organization named `wonderorbits`.
2. In it, create an empty public repository named `wonderorbits.github.io`.
3. In this folder, run:

   ```
   git init -b main
   git add .
   git commit -m "First version of WonderOrbits"
   git remote add origin https://github.com/wonderorbits/wonderorbits.github.io.git
   git push -u origin main
   ```

4. In the repository, open Settings > Pages. Choose "Deploy from a branch", then `main` and `/ (root)`.

The site will be at https://wonderorbits.github.io.

## Add a lesson

1. Copy a lesson page in the right age folder, such as `moon/make-ten.html`, and change its content.
2. Add a line for it in `assets/lessons.js`. It then appears on the home page and the age-group page.

## Preview on your computer

Run `python3 -m http.server` in this folder and open http://localhost:8000. If you open the files directly instead, the dinosaur and ocean games use the browser's voice, because their recordings only load from a web server.

## Folders

| Folder | Ages |
| --- | --- |
| `launchpad` | 2–5 |
| `moon` | Grades K–2 |
| `planets` | Grades 3–5 |
| `stars` | Middle school |
| `galaxies` | High school |

The fonts in `assets/fonts` are Fredoka and Atkinson Hyperlegible. Their licenses are in the same folder.
