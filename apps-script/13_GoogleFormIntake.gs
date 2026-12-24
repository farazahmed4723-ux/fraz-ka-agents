/**
 * 13_GoogleFormIntake.gs
 * Free Google Forms express-consent lead capture generator.
 * Submissions automatically feed Agent 3 -> Agent 4 -> Agent 5 with recorded
 * CASL/CAN-SPAM EXPRESS_CONSENT evidence!
 */

function createLeadIntakeForm() {
  var ss = SheetStore.getSpreadsheet();
  var form = FormApp.create('AI by Faraz — Project Inquiry & Free Discovery Request');
  form.setDescription(
    'Share your project requirements with AI by Faraz (Toronto, Canada — serving Canada & USA). ' +
    'Faraz Ahmed personally reviews all requirements and prepares accurate quotations.'
  );
  form.setCollectEmail(true);

  form.addTextItem().setTitle('Your Full Name').setRequired(true);
  form.addTextItem().setTitle('Business Name').setRequired(true);
  form.addListItem().setTitle('Industry').setChoiceValues([
    'Limousine', 'Trucking', 'HVAC', 'Plumbing', 'Roofing', 'Landscaping', 'Contractors', 'Local Service Business'
  ]).setRequired(true);
  form.addTextItem().setTitle('City & Country (Canada / USA)').setRequired(true);
  form.addTextItem().setTitle('Official Website URL (if any)').setRequired(false);
  form.addTextItem().setTitle('Phone Number (optional)').setRequired(false);
  form.addListItem().setTitle('Primary Service Needed').setChoiceValues([
    'Website development', 'Website redesign', 'AI front desk', 'AI agents',
    'Business automation', 'AI chatbots', 'Appointment management',
    'Customer service automation', 'Video editing'
  ]).setRequired(true);
  form.addParagraphTextItem().setTitle('Project Scope & Requirements').setRequired(true);
  form.addTextItem().setTitle('Target Timeline (optional)').setRequired(false);
  form.addMultipleChoiceItem().setTitle('Preferred Communication Method')
    .setChoiceValues(['Email / Written Communication', '15-Minute Discovery Call (Google Meet)'])
    .setRequired(true);
  form.addCheckboxItem().setTitle('CASL / CAN-SPAM Consent')
    .setChoiceValues(['Yes — I request follow-up emails from AI by Faraz regarding this inquiry and understand I can unsubscribe anytime.'])
    .setRequired(true);

  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  ScriptApp.newTrigger('onLeadFormSubmit')
    .forSpreadsheet(ss)
    .onFormSubmit()
    .create();

  var publishedUrl = form.getPublishedUrl();
  AppConfig.set('INTAKE_FORM_URL', publishedUrl);
  SheetStore.logActivity('FORM_INTAKE', 'FORM_CREATED', 'OK', 'Created Express-Consent Intake Form: ' + publishedUrl);
  return { formId: form.getId(), formUrl: publishedUrl };
}

/**
 * Trigger handler when a prospect submits the express-consent Google Form.
 */
function onLeadFormSubmit(e) {
  if (Security.isEmergencyStopped()) return;
  if (!e || !e.namedValues) return;

  function field(name) {
    var arr = e.namedValues[name];
    return arr && arr.length > 0 ? String(arr[0]).trim() : '';
  }

  var consentChecked = field('CASL / CAN-SPAM Consent');
  var hasExpressConsent = consentChecked.toLowerCase().indexOf('yes') !== -1;

  var candidate = {
    sourceType: 'GOOGLE_FORM_INBOUND',
    buyerClassification: 'ACTIVE_BUYER',
    businessName: field('Business Name'),
    industry: field('Industry'),
    location: field('City & Country (Canada / USA)'),
    websiteUrl: field('Official Website URL (if any)'),
    contactName: field('Your Full Name'),
    contactEmail: field('Email Address'),
    emailSource: 'DIRECT_FORM_SUBMISSION',
    phone: field('Phone Number (optional)'),
    serviceNeeded: field('Primary Service Needed'),
    requirementSummary: field('Project Scope & Requirements') +
      (field('Target Timeline (optional)') ? (' | Timeline: ' + field('Target Timeline (optional)')) : '') +
      (field('Preferred Communication Method') ? (' | Comm Pref: ' + field('Preferred Communication Method')) : ''),
    projectDeadline: '',
    consentBasis: hasExpressConsent ? 'EXPRESS_CONSENT' : 'PUBLIC_EMAIL_ONLY',
    consentEvidence: hasExpressConsent ? ('Google Form Express Consent checked @ ' + AppConfig.nowTorontoISO()) : '',
    evidenceUrl: AppConfig.get('INTAKE_FORM_URL') || 'Google Form Submission',
    notes: 'Direct express-consent Google Form inquiry'
  };

  Agent3_LeadHunter.registerCandidate(candidate);
  Agent4_LeadVerification.runVerificationBatch();
  Agent5_OutreachManager.runOutreachBatch();
}
