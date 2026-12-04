# Ena: learn Georgian, English and Spanish

A Duolingo-style language app. It runs as a website (great on iPhone) and as an Android app (APK). GitHub hosts and builds both for free.

- 6 courses: Georgian, English or Spanish, each learnable from either of the other two
- 25 units, ~100 lessons, 339 words, 198 phrases
- Beginner → Intermediate → Advanced sections, plus a level picker and an "Unlock all lessons" switch
- Saves your place, XP, streak and daily goal. Optional login syncs progress between devices.

## 1. Put it on GitHub (website for iPhone)

1. On github.com, click **+** → **New repository**. Name it `ena`, choose **Public**, then **Create repository**.
2. Click **uploading an existing file**. Drag in **everything** from this folder, including the `apk` folder, then click **Commit changes**.
3. Go to **Settings → Pages**. Under Branch, pick **main** and **/(root)**, then click **Save**.
4. After about a minute your site is at `https://YOUR-NAME.github.io/ena/`.
5. On iPhone, open it in Safari, then tap **Share → Add to Home Screen**. Open Ena from that icon and it runs fullscreen like an app.

## 2. Get the Android app (APK)

1. In your repository, open the **Actions** tab. If GitHub asks, click **I understand… enable them**.
2. Click **New workflow** → **set up a workflow yourself**.
3. Delete what's in the editor and paste the whole contents of `build-apk.yml` (it's in this folder). Click **Commit changes**.
4. The build starts by itself and takes about 5 minutes. Watch it in the **Actions** tab; a green tick means it's done.
5. On your Android phone, open your repository page and tap **Releases → Ena for Android → Ena.apk**. Open the downloaded file and allow "install unknown apps" when Android asks.

Each time you upload changes, a new APK is built automatically. Updates install over the old app because the app is always signed with the same key (`apk/debug.keystore`). That key is fine for sharing with friends, but it is not meant for the Google Play Store.

## 3. Turn on log in + cloud saving (optional, free)

1. Go to console.firebase.google.com → **Create a project** (Analytics can be off).
2. Click the **</>** (Web) icon, give it a nickname, click **Register app**, and copy the `firebaseConfig = { ... }` block.
3. On GitHub, open `config.js` and click the pencil icon. Replace `null` with your config:
   ```js
   window.ENA_FIREBASE = { apiKey: "...", authDomain: "...", projectId: "...", storageBucket: "...", messagingSenderId: "...", appId: "..." };
   ```
   Click **Commit changes**. This also rebuilds the APK with login switched on.
4. In Firebase, go to **Build → Authentication → Get started → Email/Password**, turn it on, and click **Save**.
5. In **Authentication → Settings → Authorized domains**, add `YOUR-NAME.github.io`. `localhost` is already there, and the Android app needs it.
6. Go to **Build → Firestore Database → Create database** (production mode). On the **Rules** tab, paste this and click **Publish**:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```

## Adding words and lessons

Everything is in `course.js`. Each unit has words (`georgian|english|spanish|emoji`) and sentences (`georgian || english || spanish`, with other correct answers separated by ` ; `). New lessons appear automatically; `lvl` puts a unit in the Beginner (1), Intermediate (2) or Advanced (3) section.

## Files

| File | What it is |
|---|---|
| `index.html` | the page and its styles |
| `app.js` | the app |
| `course.js` | all words, sentences and tips |
| `config.js` | Firebase login settings (optional) |
| `manifest.webmanifest`, `icon-*.png` | home-screen icon for iPhone |
| `build-apk.yml` | the Android build recipe (paste into Actions) |
| `apk/` | Android icon, splash screen and signing key |
