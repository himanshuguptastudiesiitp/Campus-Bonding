CAMPUS BONDING — PROF. RAHUL SIR VISIT CARD

This is a surgical patch for the existing Campus-Bonding homepage. It changes only index.html; it does not replace or rebuild the rest of the website.

APPLY IT ON WINDOWS
1. Download and extract this ZIP.
2. Copy the three extracted files into the ROOT folder of your local Campus-Bonding repository (the same folder that contains index.html).
3. Double-click apply-update.bat.
4. Open index.html or run your local preview and verify the card.
5. Commit and push the changed index.html to GitHub.

REQUIREMENTS
- Run apply-update.bat from inside your local Git clone of Campus-Bonding.
- The repository's existing dr rahul.png must remain in the repository root. The file is referenced by the card; it is not duplicated in this ZIP.
- The patch reuses the existing WhatsApp group invite URL already present in index.html.

WHAT THIS DOES
- Adds exactly one card after the programme chips and before the existing community feature cards.
- Uses the existing dr rahul.png image.
- Prompts students to stay active in the WhatsApp group for location details.
- Does not invent a meeting location or exact meeting time.
- Does not add a new page, quiz, banner, or extra section.
- Does not alter the existing quiz, group instructions, Ideathon content, or other links.

The new HTML is marked with a TEMPORARY CAMPUS ANNOUNCEMENT comment. After the visit, remove that single <article class="rahul-visit-card">...</article> block and the CSS rules labelled TEMPORARY PROF. RAHUL VISIT CARD.
