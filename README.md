# AbhiyogAI

Local consumer grievance triage prototype based on the Stage 1 pitch deck.

## Run

Extract the ZIP and open `index.html` in a current Chrome, Edge or Firefox browser. No installation or internet connection is needed. On Windows, you can also double-click `Start.bat`.

## Try the workbench

1. Select a complaint in the queue to see its category, urgency, suggested office and matching terms.
2. Use **New complaint** to enter masked English, Odia or mixed-script text.
3. Safety cases and unrecognized complaints go to review. Recognized non-safety cases are routed automatically by the prototype.
4. Change the category or office and select **Confirm routing** to record an officer decision. For similar cases, use **Confirm duplicate** to link the case to an earlier complaint.
5. Use **Import CSV** with a UTF-8 file containing a `text` column. Optional columns are `channel` and `division`. A sample is included.
6. Use **Export CSV** to download the current queue and decisions.

## Scope and limitations

This is a browser-only demonstration. The scoring uses a small keyword dictionary, and duplicate suggestions use token similarity within a division. Scores are heuristic values. They have not been calibrated or validated against utility data. The app does not include a trained Indic transformer, a server, authentication, live DISCOM integration, or real control-room notifications. No safety decision should rely on this prototype.

Data is saved in browser local storage when available. Storage behavior for local files varies by browser. Export before clearing browser data or moving the project. Use masked sample text only. There is no automatic redaction. Importing a CSV scores each row as a new complaint and does not restore prior decisions.

For a production pilot, validate against a held-out period and independently relabelled cases, measure safety recall and routing accuracy by language, calibrate thresholds, and add secure server-side storage and officer access controls.

## Development checks

The app still runs directly from index.html. To run the optional automated checks with Node.js installed, run `node workbench.test.cjs` from the project folder.

Duplicate matching caches complaint tokens and scans candidates without sorting. Queue searches update the list without resetting the open case editor. Large imports still compare each new complaint with existing cases, so import time can grow substantially as the queue grows.
## 100-record demonstration dataset

Import `complaints-100.csv` using **Import CSV**. It contains 100 unique synthetic complaints across three divisions and five channels, including English and mixed Odia/English examples. Importing adds records to the current queue.