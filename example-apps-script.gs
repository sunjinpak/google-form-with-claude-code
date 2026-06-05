/**
 * Example Google Apps Script: create a form automatically.
 *
 * How to use:
 *   1. Go to https://script.google.com and click "New project".
 *   2. Delete the sample code and paste this whole file.
 *   3. Edit the title, description, and questions below to fit your needs.
 *   4. Click Save, then Run, then Authorize when asked.
 *   5. Open the Execution log to copy your form links.
 *
 * Note: Apps Script CANNOT create a "File upload" question.
 *       Add that one by hand in the form editor (see the README).
 */
function createForm() {
  // ---- Edit these ----
  var TITLE = 'My Form Title';
  var DESCRIPTION = 'Short instructions for the people filling this out.';
  // --------------------

  var form = FormApp.create(TITLE);
  form.setDescription(DESCRIPTION);

  // Short answer, required
  form.addTextItem()
      .setTitle('Full Name')
      .setRequired(true);

  // Short answer, required
  form.addTextItem()
      .setTitle('Email')
      .setRequired(true);

  // Multiple choice example, required
  form.addMultipleChoiceItem()
      .setTitle('Which option describes you?')
      .setChoiceValues(['Option A', 'Option B', 'Option C'])
      .setRequired(true);

  // Paragraph (long answer) example, optional
  form.addParagraphTextItem()
      .setTitle('Anything else you want to add?')
      .setRequired(false);

  // Print the links so you can copy them from the Execution log.
  Logger.log('Share this link with respondents: ' + form.getPublishedUrl());
  Logger.log('Edit your form here: ' + form.getEditUrl());
}
