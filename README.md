# Anatomia — The Knowledge RPG

A standalone, keyboard-first isometric 2.5D web RPG for first-year BDS anatomy revision. No build step or external assets.

## Run / deploy
Open `index.html` locally (keep `bank.js` and `quest.js` alongside it), or publish all files with GitHub Pages: Settings → Pages → Deploy from a branch → main → /(root). The repository can also be served with any static web server.

## Controls
WASD or arrow keys move in screen directions; E enters a nearby gate; J opens the journal, fast travel, and revision; Tilde (~), backtick (`), or Esc opens Settings or closes the current menu. Enter submits from the answer field; Shift+Enter inserts a new line; Enter on focused buttons continues. A/D or left/right moves between shrines; E inspects. Tab navigates controls. Touch controls are OFF by default. Tap the top-right gear, then enable the checkbox. This preference persists locally. Progress is stored in localStorage on the current browser/device.

## Scope and limitations
12 regions; 72 original short and long exam-style prompts. Keyword matching accepts listed synonyms but cannot reliably detect negation or validate a complete written answer; model answers should be used for correction. Marks labels are practice categories, not official marks or exact past questions. Review schedules are local and approximate. This starter bank is not exhaustive, and completing it does not guarantee exam readiness. Anatomy source: B.D. Chaurasia Human Anatomy Volumes 3 and 4 (8th ed.); oral embryology source: Maji Jose, Essentials of Oral Biology (2nd ed.), chapters 1–2. The genetics section is a general first-year revision supplement. No textbook scans are bundled. 

## v0.1.1 — iPad Home Screen updates
The game checks version.json when opened or resumed and every 45 seconds while visible. A newer deployed build reloads the existing Home Screen app only when back in the world with no movement keys held. Existing localStorage progress and touch preference are preserved. Users on v0.1 must close and reopen the existing Home Screen icon once to obtain the updater (if cached, open the site in Safari and refresh). No service worker is used; an internet connection is needed to receive updates.

For each future release, increment the numeric build in version.json, the anatomia-build meta tag, the BUILD constant and bank.js query parameter together; update the visible version in Settings. Commit the files together.

## v0.1.2 — Hardcore recall
Incomplete answers receive escalating penalties (up to 65 HP damage on a zero-credit answer). Zero-credit attacks cost 35 HP initially, 30 XP, 3 strength and 10 gold; further imperfect answers add 10 damage per consecutive mistake up to +30. Other coverage tiers have smaller penalties. Knockout ends the battle, adds up to 25 XP/10 gold loss, and locks ordinary battles until three consecutive perfect unassisted recalls. The recovery trial awards no loot and resets its chain on any mistake. No free healing. Strength cannot fall below 1; XP and gold cannot fall below zero; mastery records persist. All penalties are in-game only and depend on approximate keyword scoring.

## v0.2.0 — The Pilgrimage of Twelve Seals
Each region has three sequential learning shrines with original mythic narrative, schematic diagrams, two model answers and recall targets each, and a guardian arena. Walking through unlocked shrines is safe and does not award combat credit. All three must be completed before ordinary regional combat. Learned regions feed mixed and weak-topic drills; recovery uses learned or previously attempted questions. Shrine completion is saved separately without resetting existing mastery. Touch movement controls in the quest are shown only if enabled in Settings. Existing hardcore penalties remain. All educational facts reuse the starter question bank, with original schematic concept diagrams; they are not new independently verified textbook material.

## v0.3.0 — The Forge of Speech (tongue development vertical slice)
From Creation Vale (region 11), enter the standalone tongue-development campaign. Seven elite arenas, 28 relics, 28 fusion matches and three final boss phases with 12 interactive knowledge checks. Learn four full cards per elite, move and fight (WASD/arrows, Space, X), then solve two relic locks. Combat HP is local; wrong boss answers retain hardcore global stat penalties. Touch controls appear only when enabled. The tongue victory and relics persist under the existing save key without modifying other topics. Face/palate original quest remains accessible. Source: Maji Jose, Essentials of Oral Biology 2e ch. 2 Development of Tongue; supplemental standard anatomy from StatPearls https://www.ncbi.nlm.nih.gov/books/NBK547697/ and https://www.ncbi.nlm.nih.gov/books/NBK507782/. Original schematic art; no textbook scans. Maji Jose's specific epithelial and muscle-origin wording is identified separately from modern general accounts. This is a focused chapter coverage expansion, not validated KUHS marking or a complete syllabus rewrite. Future releases bump tongue.js cache query alongside bank.js and quest.js.
