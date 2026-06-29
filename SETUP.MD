# Setup
git clone https://github.com/cerenoguz1/scramblr.git
## 1. Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

For the recommendation script, install the Python dependencies from the repo root:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -U pip
pip install -r backend/requirements.txt
```

YT MP3 downloader
```
winget install ffmpeg
Copy path ending in …/bin
Paste path into line 43 of ./backend/recommendation algorithm/yt_donwload.py
```
## Environment variables

If you need the full app and recommendation script locally, configure these values yourself:

- LASTFM_API_KEY=
- YOUTUBE_API_KEY=
- QDRANT_API_KEY=
- QDRANT_COLLECTION_NAME=youtubeDataset_middle_V3
- FFMPEG_PATH=
- URL_BASE=http://localhost:3001/
- OPENAI_API_KEY=

Add these values to `backend/.env` for the backend server. The Python recommendation scripts are expected to be spawned by Node, and they read `QDRANT_API_KEY` from the environment inherited from the backend process.


## 2. Run the app on localhost

### Using shell script (which combines the npm commands below into one short command)

On macOS:

```bash
./run-local-mac.sh
```

You can also run it through bash:

```bash
bash run-local-mac.sh
```

On Windows, use Git Bash, WSL, or another bash shell:

```bash
bash run-local.sh
```

### Alternatively, if not using shell script, run these commands manually

Start the backend server

```bash
cd backend && npm start
```

The server runs on `http://localhost:3001`.

Start the frontend dev server

Open a second terminal:

```bash
cd frontend && npm run dev
```

The app runs on `http://localhost:5173`.

## 3. Test the app

Open `http://localhost:5173/` in browser.
