# English Academy

*English for Everyday Life*: 32 short lessons for a Turkish speaker learning English. The sister site of `turkce-academy`.
Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Put it online (GitHub Pages)
1. Create a new **public** repository, for example `english-academy`.
2. Upload everything in this folder, keeping the folders as they are (`index.html` must be at the top level).
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save.**
4. After a minute the course is at `https://YOUR-USERNAME.github.io/english-academy/`.

## Set it up for a student
Open `js/config.js`:
- `STUDENT`: the student's name. Or share the link with the name in it: `index.html?student=Deniz`.
- `FORMSPREE_ID`: the last part of your form's address (`formspree.io/f/THIS_PART`). Every score and check-in is then emailed to you. While it is empty, results stay on the student's device.

## Files
| Where | What |
|---|---|
| `lesson.html?l=1` | One lesson: warm up, learn, practise, mission, checklist |
| `alphabet`, `reader`, `flashcards`, `numbers`, `sorter`, `quiz` | Activities |
| `go.html`, `done.html` | Free resource tracker, end-of-lesson check-in |
| `data/lessons.js` | All lesson text |
| `data/practice.js` | Alphabet, reading words, sorting games |
| `data/clips.js` | Which text plays which audio file |
| `js/`, `css/` | Code and styles |

## Voice
The course voice is **Michelle (US)** from text-to-speech.online. Her clips go in `assets/audio/` and are listed in `data/clips.js`. **Until the clips are added, the site speaks with the device's own English voice**, so everything already works.
To add a phrase: generate it with Michelle, put the MP3 in `assets/audio/`, and add a line to `data/clips.js`. Text without a clip uses the device's own English voice.
