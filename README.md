# Talkly Genie - AI Voice Assistant for Campus Automation (FYP)

This is the **frontend only** version. All data is sample data, and the backend parts
(Whisper, LLM, ChromaDB, edge-tts, FastAPI) are simulated in the browser.

## How to run (one step)

* **Windows:** double-click **`run.bat`**
* **Mac / Linux:** open a terminal in this folder and type `bash run.sh`

The file does everything by itself:
1. Checks that Node.js is installed. On Windows it installs Node.js with winget if it is missing.
2. Checks that the Node.js version is new enough (20.19+ or 22.12+).
3. Installs the packages. If they are broken, it cleans them and installs them again.
4. Starts the app and opens the browser at **http://localhost:5173**. If the app is already running, it just opens the browser.

The first run needs internet and takes 1-2 minutes. Keep the black window open while using the app;
press `Ctrl + C` to stop it. Use Chrome or Edge, because the microphone works best there.

**Manual way** (if you prefer typing the commands)
```
cd frontend
npm install
npm run dev
```

**Demo date:** the app treats **14 Dec 2026** as "today", so the demo looks the same on any day.
To use the real date, write `''` for `DEMO_TODAY` in `frontend/src/shared/collegeInfo.js`.

To make fresh sample data, run `python tools/generate_sample_data.py`, then press **Reset Demo Data** in the app.

## Putting it online (Vercel)

1. Import the GitHub repo on vercel.com.
2. Set **Root Directory** to `frontend`. Vercel then finds Vite by itself
   (build command `npm run build`, output folder `dist`). No environment variables are needed.
3. `frontend/vercel.json` sends every address (e.g. `/portal/login`) to `index.html`,
   so React Router can show the right page. Without it, refreshing a page gives a 404 error.

The sample data and changes are saved in each visitor's own browser, so every visitor sees the
same fresh demo data. The microphone works online because Vercel uses https.

## Demo accounts

| Role | Login | Password |
|---|---|---|
| Admin (Portal only) | admin@campus.demo | admin123 |
| Teacher | ali.raza@campus.demo | teacher123 |
| Student (Semester 3) | 2025-FLC-01 | student123 |
| Student (Semester 7) | 2023-FLC-01 | student123 |

Every teacher uses `first.last@campus.demo` / `teacher123`.
Every student uses their registration number / `student123`.

## The two systems (where the CRM is and where the FYP is)

```
           Talkly Genie  (/genie)   <- OUR FYP
     voice, intent, RAG, alerts, quiz generator
                      |
          genie/services/portalAdapter.js   <- the ONLY bridge
                      |
       Campus Portal (/portal)   <- MOCK university CRM
   students, teachers, courses, timetable, attendance,
   marks, assignments, quizzes, fees, rooms, notices
                      |
          database/fakeDatabase.js  (JSON + browser storage)
```

* **Campus Portal** stands in for the real university CRM/LMS, which we cannot access.
  It owns all the data and has three panels: Admin, Teacher and Student.
* **Talkly Genie** owns no data. It reads and writes through `portalAdapter.js`.
  To connect a real CRM later, change only the adapter.
* **Sync demo:** a teacher publishes a quiz in Genie and students see it on the Portal.
  A student books a room or meeting in Genie and the Portal shows the booking.

## Folder structure (frontend/src)

| Folder | What is inside |
|---|---|
| `data/` | Sample JSON tables, made by `tools/generate_sample_data.py` |
| `database/` | `fakeDatabase.js`: reads and saves tables |
| `shared/` | Login service, date helpers, small reusable components |
| `home/` | The landing page (choose Portal or Genie) |
| `portal/services/` | CRM logic, one file per feature (attendance, marks, fees...) |
| `portal/pages/admin, teacher, student/` | One folder per page, one file per page section |
| `genie/services/` | Voice, normalizer, intent rules, replies, RAG search, alerts, adapter |
| `genie/pages/` | Assistant (chat + cards), Alerts, Documents, Quiz Generator, Settings, How It Works |

Every file starts with a comment saying what it does and who calls it.

## How to read the code (for students)

Every file starts with the same short header:
```
// FILE:    where the file is
// PURPOSE: what the file does, in one or two lines
// PROPS:   values the parent sends to it (only in components that get props)
// USED IN: which file uses it (in some files)
```
And every function has a one-line comment above it that says what it does.

Read the code in this order:
1. `src/App.jsx` - which web address opens which system.
2. `src/portal/PortalRoutes.jsx` and `src/genie/GenieRoutes.jsx` - the pages of each system.
3. One page, e.g. `src/portal/pages/student/Dashboard/StudentDashboardPage.jsx`, then its section files.
4. `src/portal/services/` - how the Portal reads and saves data (`src/database/fakeDatabase.js`).
5. `src/genie/services/replyService.js` - how Genie answers one question:
   clean text -> find intent -> find language -> build the reply.
6. `src/genie/services/portalAdapter.js` - the ONLY place where Genie talks to the Portal.

## Things to try in Genie (type, or press the mic)

* "Aaj meri classes kab hain?" / "Kal ki classes"
* "Meri attendance kitni hai?" / "Mere DSA ke marks batao" / "Meri CGPA kitni hai?"
* "Meri kaunsi assignments pending hain?" / "Meri assignment submit kar do"
* "Kal ke liye room book karna hai" / "Sir Ali se meeting book kar do"
* "Agar mid exam miss ho jaye to kya hoga?" (answered from documents, with the source)
* "Lecture 4 slide 12 par merge sort ke main steps kya hain?"
* For teachers: "Kin students ki attendance kam hai?" / "Sorting par quiz bana do"
* In English (Genie replies in English): "Submit my English group assignment on the portal" /
  "Book a meeting during Sir Ali's next available office hours" / "What happens if I miss the mid exam?"

## Frontend demo vs final system

| Part | Now (frontend) | Final (backend) |
|---|---|---|
| Speech to text | Browser Web Speech API | Whisper |
| Intent | Keyword rules | LLM function calling (Groq / Gemini) |
| RAG | Keyword search over chunks | ChromaDB + LLM |
| Text to speech | Browser speechSynthesis | edge-tts |
| Data | JSON + localStorage | SQLite / PostgreSQL + FastAPI |
