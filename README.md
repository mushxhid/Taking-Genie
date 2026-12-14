# Talkly Genie - AI Voice Assistant for Campus Automation (FYP)

Final Year Project of Federal Government Degree College Lahore Cantt.

| Folder | What it is |
|---|---|
| [`frontend-only-demo/`](frontend-only-demo/README.md) | The React frontend: the Campus Portal (admin, teacher and student panels) and the Talkly Genie voice assistant. |
| `tools/` | `generate_sample_data.py` makes the data the app starts with (names, marks, attendance...). |

## How to run

* **Windows:** open `frontend-only-demo` and double-click **`run.bat`**
* **Mac / Linux:** `bash frontend-only-demo/run.sh`

The app opens at **http://localhost:5173**. Full details are in [frontend-only-demo/README.md](frontend-only-demo/README.md).

## Putting it online (Vercel)

Set the Vercel **Root Directory** to `frontend-only-demo`. Vercel then finds Vite by itself.
