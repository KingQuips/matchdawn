# Matchdawn

Matchdawn compares a job description with résumé or portfolio text in the browser. The standalone app is one HTML file, `index.html`. Open it in an up-to-date Chrome or Edge browser. No account, API key or local server is needed.

## Try a review

1. Pick Resume or Portfolio from the document heading. Paste both texts, drop files on the cards or choose **Try example** to open a sample report.
2. Choose **Analyze match**. Open the score details to inspect the arithmetic and individual statements.
3. Select a keyword to compare excerpts. Open **Edit keywords** to correct the suggested terms and priority levels. Each added term must appear in the posting.
4. Compare the original and suggested bullets. Replace bracketed prompts with true details, remove unsupported claims, then select **Apply & rescore**. **Undo rewrite** restores the preceding version.
5. **Save report** downloads a plain text report containing the job description, current document text, scores, terms and drafts. Keep that file private. The app keeps inputs in memory only. It asks before you reload or close a page that contains text, and has no saved history afterward.

Buttons lean toward the mouse, numbers roll like an odometer, the dawn light sways and rises with the score, and actions make soft tap and whoosh sounds. Motion turns off when your device is set to reduce motion, and the speaker button turns sound off. That choice is the only thing the page stores.

## Security

- There are no accounts, passwords, API keys, database or AI calls. Files are read and scored in the browser.
- Typed and uploaded text is always escaped and shown as plain text.
- The page's security policy only allows its own script to run and blocks requests to any server.
- `vercel.json` stops other sites from embedding the page.

## How scores work

| Check | Points | Test |
| --- | ---: | --- |
| Keyword coverage | 50 | Matched term weight divided by all selected term weight |
| Skills in use | 20 | Statements beginning with a recognized action and containing a job term |
| Bullet clarity | 15 | Statements beginning with a recognized action and containing 6–32 words |
| Measurable evidence | 15 | Statements containing a numerical detail, with common dates and versions filtered out |

Core terms weigh 2 and preferred terms weigh 1. A repeated keyword counts once. The last three checks divide the passing count by the larger of 3 or the detected statement count. Each category rounds to the nearest point before summing.

This is an English-language heuristic. Singular and plural forms and common equivalents such as JavaScript and JS match. Phrases such as "no experience with" are skipped where detected. Quoted or incidental mentions can still count, and other synonyms can be missed. Verify the suggested terms, especially for specialized roles. The score describes the submitted text and cannot determine hiring odds. Rewrites use local templates and require human review.

For best results, use one bullet or project statement per line. Uploads accept text PDFs up to 60 pages, DOCX, TXT and Markdown up to 10 MB per file and 80,000 characters per field. Check line breaks after import, especially for columns and tables. Image scans, portfolio visuals and links require a text description.

## Development

Use Node.js 22 or newer. From the project directory run the following.

```sh
npm ci
npm test
npm run build
```

Open `index.html`. It is generated, so edit `template.html` and the files below instead. The build embeds the fonts, icons, file parsers and third-party notices. No network connection is needed to run the built app.

For browser checks, set the `CHROME` environment variable to a Chromium or Chrome executable path and run `npm run browser` after building. The test writes local screenshots in the source directory.

- `score.js` handles term selection, matching, statement detection and scoring.
- `rewrite.js` provides draft templates and prompts.
- `main.js` handles input, edits and downloads. `read.js` reads files.
- `ui.js` renders the report, rubric and excerpts.
- `template.html`, `style.css`, `report.css` and `landscape.js` define the interface.
- `build.cjs` produces `index.html`.
- `checks.js`, `test.cjs` and `preview.cjs` exercise scoring and browser behavior.
