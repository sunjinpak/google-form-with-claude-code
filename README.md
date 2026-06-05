# Build a Google Form with Claude Code

A short, follow-along guide for students. You will use Claude (or Claude Code) to design a Google Form, then generate it automatically with a small Google Apps Script. No coding experience required.

By the end you will have a published Google Form with text questions, required fields, and (optionally) a file upload question for receipts or documents.

---

## What you need

- A Google account (a personal `@gmail.com` account works).
- Access to Claude. Either the Claude app/website (chat) or Claude Code (the command line tool). Both work for this guide.
- A web browser.

---

## The fastest path (recommended): let Claude write an Apps Script

Google Apps Script can build an entire form for you in seconds. You ask Claude to write the script, paste it into Google, and run it once.

### Step 1. Open the Apps Script editor

1. Go to **https://script.google.com**.
2. Click **New project** (top left).
3. Delete any sample code in the editor so it is empty.

### Step 2. Ask Claude for the script

Copy this prompt into Claude (chat or Claude Code) and edit the parts in brackets to fit your form:

```
Write a Google Apps Script that creates a Google Form titled
"[My Form Title]" with this description: "[short instructions for respondents]".

Add these questions:
1. "Full Name" - short answer, required
2. "Email" - short answer, required
3. "[Your question]" - [multiple choice / short answer / paragraph], [required or optional]

At the end, log the published form URL and the edit URL with Logger.log
so I can copy them. Use FormApp.
```

Claude will return a block of code. Copy the whole block.

### Step 3. Paste and run

1. Paste the code into the Apps Script editor.
2. Click **Save** (the disk icon).
3. Click **Run**.
4. The first time, Google asks you to **Authorize**. Click through: choose your account, click **Advanced**, then **Go to (your project)**, then **Allow**. This is normal. It only lets your own script create a form in your account.
5. Open the **Execution log** (bottom of the screen). You will see two links: the form link to share, and the edit link for yourself.

That is it. Your form exists. Open the edit link to fine tune it.

> A ready-made example you can paste without Claude is in [`example-apps-script.gs`](example-apps-script.gs). Change the title and questions, then run it.

---

## Adding a file upload question (for receipts, PDFs, images)

Apps Script and the Google Forms API **cannot create file upload questions**. This is a Google limitation, not a bug in your script. You add file upload questions by hand in the Forms editor. It takes about 20 seconds each.

1. Open your form's **edit link**.
2. Click the **+** (Add question) on the right toolbar.
3. Click the question type dropdown (it says "Multiple choice") and choose **File upload**.
4. A box appears: *"Let respondents upload files to Drive."* Click **Continue**.
5. Name the question, set **Maximum number of files** and **Maximum file size**, and toggle **Required** if needed.

**Important:** anyone answering a form with a file upload question **must sign in with a Google account** to upload. If your audience uses non-Google email (for example a school Microsoft account), tell them to sign in with any personal Google account, and add a separate "Email" text question so you can still identify who submitted what.

---

## Publishing and sharing

1. In the form editor, click **Publish** (top right).
2. Set **Responders** to **Anyone with the link** (unless you want to restrict it).
3. Click **Publish**, then copy the **responder link** and share it.

Responses show up under the **Responses** tab. Uploaded files land in a folder in your Google Drive named after the form.

---

## Alternative: build it directly in the UI with Claude's help

If you prefer not to use Apps Script, you can build the form by hand and use Claude only to plan it:

1. Ask Claude: *"Help me design a Google Form to collect [your goal]. List the exact questions, question types, and which should be required."*
2. Go to **https://forms.new** and add each question Claude suggested.
3. Use Claude to polish your form title, description, and confirmation message.

This is slower but needs no code, and you have full control over every question.

---

## Tips

- **Required fields:** toggle **Required** at the bottom right of each question.
- **Collect emails automatically:** in **Settings → Responses**, turn on **Collect email addresses** (respondents must be signed in).
- **One response per person:** also under **Settings → Responses** if you need it.
- **Test before sharing:** open the responder link yourself and submit a test entry, then delete it from the Responses tab.

---

## Troubleshooting

| Problem | Fix |
| --- | --- |
| "Authorization required" when running the script | Click Advanced, then Go to project, then Allow. It is your own script. |
| Script runs but I cannot find the links | Open **View → Logs** (or the Execution log) to see the `Logger.log` output. |
| No "File upload" option in the question dropdown | File upload is only available when the form is in a Google account that allows it. Make sure you are signed in. |
| Respondents cannot upload a file | They must sign in to a Google account. Personal Gmail is fine. |
| The form looks empty after running | Re-run only once. Running twice creates a second form. Delete extras from Google Drive. |

---

*Made for the CSUB internship. Questions? Ask your instructor.*
