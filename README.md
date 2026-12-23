# Stock Ledger

## 1. Google Drive sync (once, on your Google account)
1. Create a Drive folder. Copy its ID (the last part of the folder URL). It does not need to be shared.
2. Open script.google.com > New project, paste `Code.gs`, save.
3. Project Settings > Script Properties: add `FOLDER_ID` and `KEY` (a long random password).
4. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Authorise, then copy the URL ending in `/exec`.

## 2. GitHub
1. Create a repo and upload all files, including `.github/workflows/apk.yml`
   (if upload skips it, use Add file > Create new file and type that path).
2. Settings > Pages > Deploy from a branch > main, root. Your web app link appears there.
3. APK: Actions > Build APK > Run workflow, then open the finished run > download `stock-ledger-apk`, unzip, install.

## 3. Each device
Open the app, enter the `/exec` URL and the key once, press Connect.
PC: Chrome/Edge > Install app. Android: use the APK, or Chrome > Add to Home screen.

## Notes
- Never put the key in the repo. Anyone with the URL and key can read and change your data.
- P&L uses FIFO. Current prices are entered by hand (tap the price button).
- Splits and bonus shares are not handled.
- Updates: commit changed files; web and APK load them from GitHub Pages (can take about 10 minutes).
- The APK is a debug build: uninstall the old one before installing a newer one, then reconnect.
