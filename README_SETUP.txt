SECRET SANTA - STATIC HTML/CSS/JS VERSION
========================================

No PHP, no MySQL, no office IP address. The same files work on GitHub Pages and InfinityFree.

FILES
- index.html: game page
- style.css: Christmas styling and animations
- game.js: idiom quiz and unlock logic
- config.js: edit the four locations, idioms and final wishes
- print.html: generate and print five QR codes

FIRST: CUSTOMIZE
1. Open config.js in Notepad or VS Code.
2. Change the four names in locations: ["Pantry", "Printer Area", "Conference Room", "Reception"].
3. Save the file.
4. The default game has 3 idiom challenges across the first 3 stops; the 4th stop reveals the final Christmas wish.

GITHUB PAGES
1. Create a new GitHub repository, e.g. secret-santa-hunt.
2. Upload all six files (index.html, print.html, style.css, game.js, config.js, README_SETUP.txt) to the repository root.
3. Open repository Settings -> Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select branch main and folder /(root), then Save.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   https://YOUR-USERNAME.github.io/secret-santa-hunt/
7. Open that URL and test it on a phone.
8. Open https://YOUR-USERNAME.github.io/secret-santa-hunt/print.html to generate QR codes.

INFINITYFREE
1. Create an InfinityFree account and a free website/domain.
2. Open its Online File Manager or connect using its FTP details.
3. Open the website's htdocs folder.
4. Upload the five website files: index.html, print.html, style.css, game.js, config.js.
   (README_SETUP.txt is optional.)
5. Open your InfinityFree domain, then add /print.html to open the QR Print Studio.
6. Generate the five QR codes and print them.

QR PLACEMENT / GAME FLOW
- START HERE QR: place at the chosen starting point. It reveals Location 1.
- STOP 1 QR: place at Location 1. It asks idiom 1; correct answer reveals Location 2.
- STOP 2 QR: place at Location 2. It asks idiom 2; correct answer reveals Location 3.
- STOP 3 QR: place at Location 3. It asks idiom 3; correct answer reveals Location 4.
- STOP 4 QR: place at Location 4. It reveals the final Christmas wish.

IMPORTANT NOTES
- Generate QR codes only after uploading the files. The QR codes point to the hosted website URL.
- On print.html, edit the four labels to match config.js. If you change labels on print.html, also update config.js so the clues match.
- QR code generation uses QRCode.js from a CDN, so internet access is needed when generating/printing QR codes.
- The hosted game also loads QRCode.js from a CDN to show the backup next-stop QR after a correct answer.
- This is a static client-side game. It does not securely hide answers or prevent someone from manually changing the stage URL. It is designed for a fun office activity, not secure access control.
- Anyone scanning the QR codes needs internet access to open the hosted site.
