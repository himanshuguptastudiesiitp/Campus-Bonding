CAMPUS BONDING OPTIONS QUIZ — INSTALLATION

1. Upload options-quiz.js to the ROOT of the Campus-Bonding repository, next to index.html.
2. Open the existing root index.html. Add this exact line immediately before </body>:

<script src="./options-quiz.js" defer></script>

3. Commit both files to the deployment branch (currently main). Vercel should redeploy if this GitHub repo is connected to the project.
4. Open https://class-info-olive.vercel.app/ and hard-refresh. Test once on desktop and once on mobile.

IMPORTANT LIMITATION: This is a static, browser-only quiz. Each participant’s progress is stored in that participant’s browser/device using localStorage. There is no central leaderboard, no cross-device sync, and the Give feedback control opens the device share sheet or copies the message; it does not submit to a server.

It contains 50 distinct prewritten questions derived from the Call/Put revision notes. The next set is adaptively assembled from unused questions, prioritizing topics with more mistakes and topics not yet covered. It does not call an AI model to invent brand-new questions.
