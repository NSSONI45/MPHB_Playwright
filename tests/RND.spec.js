import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { ENV } from '../config/env.js';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import { LoginPage } from '../pages/LoginPage.js';
test.describe.configure({
  mode: 'serial',
  timeout: ENV.TIMEOUT
});
let regId;
let ApplicationNo = '';
let ArchitectName;
let ArchitectAddress;
//******************************************* */
// Login function for reusability 
 async function relogin(page) {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(regId, ENV.NEW_PASSWORD);
  await page.waitForTimeout(3000);
}

//************************************************* */
test.describe('Registration Flow', () => {

test('TCS001_Empanelment_UserRegistration', async ({ page }) => {
  const registrationPage = new RegistrationPage(page);
  regId = await registrationPage.registerNewUser();

});

test('TCS002_Empanelment_Login and ChangePassword', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(regId, ENV.INITIAL_PASSWORD);
  await loginPage.changePassword();
  
});

test('TCS003_Relogin with Changed Password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(regId, ENV.NEW_PASSWORD);
  await page.waitForTimeout(2000);
  await expect(page.locator('text=Your registration journey')).toBeVisible(); 
    await page.context().storageState({
    path: '.auth/user.json'
   });
 });

// Next test suite for Application Details, Qualification, Certificate Details, Other Details and Acknowledgement
test.describe('Empanelment Flow', () => {
  test.use({storageState: '.auth/user.json'});

test('TCS004_Application Details_Creation', async ({ page }) => {
  await page.goto('https://godavari.mp.gov.in/mphb_qa/frontend/website/auth/login');
  await page.waitForTimeout(5000);
  console.log('Current URL:', page.url());
  await page.screenshot({path: 'storage-state-check.png'});
  
 // await expect(page.locator('text=Your registration journey')).toBeVisible();
  const userData = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'test-results', 'user-data.json'),'utf8'));
  // File data read
  const mobile = userData.mobileNumber;
  const email = userData.email; 
  await page.getByRole('link', { name: 'Manage Empanelment', description: 'Manage Empanelment' }).click();
  await page.locator('#home1 input[name="architect_name"]').click();
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const suffix = Array.from({ length: 4 }, () =>alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
  const ArchitectName = `SNS KUMAR ${suffix}`;
  await page.locator('#home1 input[name="architect_name"]').fill(ArchitectName);
  await page.locator('select[name="gender"]').selectOption('1');
  await page.getByRole('textbox', { name: 'dd-mm-yyyy' }).click();
  await page.getByRole('textbox', { name: 'dd-mm-yyyy' }).fill('30-06-1985');
  await page.setInputFiles('#photo_file', 'test-data/image3.jpeg');
  await expect(page.getByRole('link', { name: 'View' })).toBeVisible();
  await page.locator('input[name="mobile_no"]').fill(mobile);
  await expect(page.locator('input[name="mobile_no"]')).toHaveValue(mobile);
  await page.getByRole('radio', { name: 'Yes' }).check();
  await expect(page.locator('input[name="whatsapp_no"]')).toHaveValue(mobile);
  await page.locator('input[name="email"]').fill(email);
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const panNumber = `RSNSA${randomDigits}T`;
  await page.locator('input[name="pan_no"]').fill(panNumber);
  console.log('Generated PAN:', panNumber);
  await page.locator('textarea[name="any_other_awards"]').fill('Comment for Award and Landmark Achivement. ');
// Address details
 const ArchitectAddress =
  'G510 MAyfair Apartment Near Kolar Road Bhopal, Madhya Pradesh Pin: 462045';
  await page.getByRole('textbox', { name: 'Address' }).fill(ArchitectAddress);
 // Experience and Financial details
  await page.locator('select[name="experience_years"]').selectOption('10');
  await page.locator('select[name="experience_months"]').selectOption('5');
  await page.locator('input[name="turnover_lacs"]').fill('200000000');
  await page.locator('input[name="income_tax_paid"]').fill('256000');
  await expect(page.getByRole('button', { name: 'Save & Next ' })).toBeEnabled();
// Add data in User data file 
const userDataPath = path.join(
  process.cwd(),
  'test-results',
  'user-data.json'
);
userData.architectName = ArchitectName;
userData.architectAddress = ArchitectAddress;
fs.writeFileSync(
  userDataPath,
  JSON.stringify(userData, null, 2)
);
//

  await page.getByRole('button', { name: 'Save & Next ' }).click();
  //await expect(page.getByText('Application details submitted')).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.waitForTimeout(3000);
});


test('TCS005_Application Details_Update', async ({ page }) => {
  //await relogin(page);

  await page.getByRole('link', { name: 'Manage Empanelment', description: 'Manage Empanelment' }).click();
  await page.locator('#home1 input[name="architect_name"]').click();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const panNumber = `RSNSA${randomDigits}T`;
  await page.locator('input[name="pan_no"]').fill(panNumber);
  console.log('Generated PAN:', panNumber);
  await page.locator('textarea[name="any_other_awards"]').fill('Updated Comments : For Award and Landmark Achivement. ');
  await page.getByRole('textbox', { name: 'Address' }).fill('Updated Address : G510 MAyfair Apartment Near Kolar Road Bhopal, Madhya Pradesh Pin: 462045');
  await page.locator('select[name="experience_years"]').selectOption('10');
  await page.locator('select[name="experience_months"]').selectOption('5');
  await page.locator('input[name="turnover_lacs"]').fill('255000000');
  await page.locator('input[name="income_tax_paid"]').fill('267000');
  await expect(page.getByRole('button', { name: 'Update & Next ' })).toBeEnabled();
  await page.getByRole('button', { name: 'Update & Next ' }).click();
  //await expect(page.getByText('Application details submitted')).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.waitForTimeout(3000);

});

test('TCS006_Application Qualification', async ({ page }) => {
  //await relogin(page);
 
  await page.getByRole('link', { name: 'Manage Empanelment', description: 'Manage Empanelment' }).click();
  await page.getByRole('tab', { name: 'Qualification' }).click();
  await expect(page.getByRole('heading', { name: 'Qualification' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save & Next' })).toBeVisible();
  //*********Degree Selection ***************
  await page.locator('#react-select-2-input').click();
  await page.waitForTimeout(1000);
  const options = page.getByRole('option');
  const degreeArray = await options.allTextContents();
  console.log(degreeArray);
  const selectedDegree = degreeArray[2];
  console.log('Selected:', selectedDegree);
  // 3rd option click
  await options.nth(2).click();
  //await options.nth(2).click();
  await page.locator('[name="graduation.passing_year_to"]').fill('2010');
  await page.locator('input[name="graduation.grade_percentage"]').fill('88');

  //********* */ File Marksheet Upload *************
  await page.locator('#degree-upload-graduation').setInputFiles(
    'test-data/marksheet1.pdf'
  );
  await expect(page.getByRole('link', { name: 'View Uploaded Document' })).toBeVisible();

  // PG Details update
  await page.locator('[name="postGraduation.stream"]').fill('M.Com');
  await page.locator('[name="postGraduation.passing_year_to"]').fill('2012');
  await page.locator('input[name="postGraduation.grade_percentage"]').fill('90');
  // PG File Upload
  await page.locator('#degree-upload-postGraduation').setInputFiles
    ('test-data/marksheet2.pdf');
  // next button click
  await expect(page.getByRole('button', { name: 'Save & Next' })).toBeVisible();
  await page.getByRole('button', { name: 'Save & Next' }).click();
  await expect(page.getByRole('heading', { name: 'Certificate Details' })).toBeVisible();

});


test('TCS007_Certificate Details', async ({ page }) => {
  //await relogin(page);
  await page.getByRole('link', { name: 'Manage Empanelment', description: 'Manage Empanelment' }).click();
  await page.getByRole('tab', { name: 'Qualification' }).click();
  await expect(page.getByRole('heading', { name: 'Qualification' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save & Next' })).toBeVisible();
  // Going to Manage Empanelment and Certificate Details Tab
  await page.getByRole('link', { name: 'Manage Empanelment', description: 'Manage Empanelment' }).click();
  await page.getByRole('tab', { name: 'Certificate Details' }).click();
  await expect(page.getByRole('heading', { name: 'Certificate Details' })).toBeVisible();
  //Randomly generated Council of Architecture number
  const COA = `CA/2021/${Math.floor(10000 + Math.random() * 90000)}`;
  await page.locator('input[name="council_of_architecture"]').fill(COA);
  // Upload COA Document
  await page.setInputFiles('#coa_file', 'test-data/COA.pdf');
  await expect(page.getByRole('link', { name: 'View' })).toBeVisible();
  await page.locator('#certificate_issued_date').fill('10-11-2024');
  await page.locator('#certificate_validity_date').fill('22-12-2040');
  await page.locator('#certificate_validity_date').click();
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  //await expect(page.getByText('Certificate details saved')).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();
  //***************************************/
  // ITR Documents Upload and validation
  //***************************************/
  await expect(page.getByText('Minimum 3 years of ITR')).toBeVisible();
  const currentYear = new Date().getFullYear();
  const itrFiles = [
    'test-data/ITR1.pdf',
    'test-data/ITR2.pdf',
    'test-data/ITR3.pdf'
  ];

  for (let i = 0; i < itrFiles.length; i++) {
    //await page.getByRole('button', { name: '+ Add New' }).click();
    await page.locator('text=ITR Documents').locator('..').getByRole('button', { name: '+ Add New' }).click();
    // ITR 2024, ITR 2025, ITR 2026
    const documentName = `ITR ${currentYear - 2 + i}`;
    await page.getByPlaceholder('Enter document name').fill(documentName);
    await page.locator('input[name="newDocFile"]').setInputFiles(itrFiles[i]);
    await page.getByRole('button', { name: 'Save Document' }).click();
    await page.waitForTimeout(3000);
  }
  await expect(page.getByText('ITR requirement completed.')).toBeVisible();
  await expect(page.getByText('/3 uploaded')).toBeVisible();
  await page.getByRole('button', { name: '+ Add New' }).nth(1).click();

  // Add randomly generated Project Name, Place, Cost, Year and Status
  await page.getByRole('textbox', { name: 'Project Name *' }).click();
  const randomLetter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const randomNumber = String(Math.floor(100 + Math.random() * 900));
  const govtSchemeNo = `GOVT-SCHEM SNS-222710-${randomLetter}-${randomNumber}`;
  console.log(govtSchemeNo);

  await page.getByRole('textbox', { name: 'Project Name *' }).fill(govtSchemeNo);
  await page.getByRole('textbox', { name: 'Place *' }).click();
  await page.getByRole('textbox', { name: 'Place *' }).fill('BHOPAL');
  await page.getByRole('textbox', { name: 'Cost *' }).click();
  await page.getByRole('textbox', { name: 'Cost *' }).fill('250000000');
  await page.getByLabel('Year *').selectOption('2024');
  await page.getByText('On going').click();
  await page.getByRole('radio', { name: 'On going' }).check();
  await expect(page.getByRole('button', { name: 'Save Project' })).toBeVisible();
  await page.getByRole('button', { name: 'Save Project' }).click();
  await expect(page.getByText('Project added')).toBeVisible();
  await expect(page.getByRole('cell', { name: 'On going' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Next' })).toBeVisible();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('.mb-3.col-md-12 > .form-label > .text-danger').first().click({ modifiers: ['ControlOrMeta'] });
});

test('TCS008_Other Details and Acknowledgement', async ({ page }) => {
  //await relogin(page);
  
  await page.getByRole('link', { name: 'Manage Empanelment', description: 'Manage Empanelment' }).click();
  //await page.getByText('Other Details').click();
  await page.getByRole('tab', { name: 'Other Details' }).click();
  await expect(page.locator('textarea[name="member_of_town_planners"]')).toBeVisible();
  // OTHER DETAILS section
  const townPlannerMembership = `TPI/2021/${Math.floor(10000 + Math.random() * 90000)}`;
  const architectMembership = `IIA/2021/${Math.floor(10000 + Math.random() * 90000)}`;
  const govtEmpanelment = `MPPWD/2021/${Math.floor(10000 + Math.random() * 90000)}`;
  console.log(townPlannerMembership);
  console.log(architectMembership);
  console.log(govtEmpanelment);

  await page.locator('textarea[name="member_of_town_planners"]').fill(townPlannerMembership);
  await page.locator('textarea[name="member_of_indian_architecture"]').fill(architectMembership);
  await page.locator('textarea[name="empanelment_in_mp"]').fill(govtEmpanelment);
  await expect(page.getByRole('button', { name: 'Save & Next' })).toBeVisible();
  await page.getByRole('button', { name: 'Save & Next' }).click();
  await expect(page.getByText('Other additional details')).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByRole('heading', { name: 'Acknowledgement' })).toBeVisible();

  // Acknowledgement section
  await page.getByRole('textbox', { name: 'Remark (optional)' }).click();
  await page.getByRole('textbox', { name: 'Remark (optional)' }).click();
  await page.getByRole('textbox', { name: 'Remark (optional)' }).fill('Architect empanelment registration submitted successfully with all required documents, qualifications, experience details, and supporting records attached.');
  await page.getByRole('checkbox', { name: 'I hereby give my consent to' }).check();
  await page.getByRole('checkbox', { name: 'I self-certify and declare' }).check();
  await expect(page.getByRole('button', { name: 'Submit Application' })).toBeVisible();
  await page.getByRole('button', { name: 'Submit Application' }).click();
  await expect(page.getByRole('heading', { name: 'Confirm Application Submission' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Yes, Submit Application' })).toBeVisible();
  await page.getByRole('button', { name: 'Yes, Submit Application' }).click();
  await expect(page.getByRole('heading', { name: 'Submission Successful' })).toBeVisible();
  ApplicationNo = (await page.locator('text=Application No:').textContent())?.match(/\d+/)?.[0];
  console.log('Application Number:', ApplicationNo);
 // User details to be saved in user-data.json file for execution summary report
   const userDataPath = path.join(
  process.cwd(),
  'test-results',
  'user-data.json'
);
const userData = JSON.parse(
  fs.readFileSync(userDataPath, 'utf8')
);
userData.applicationNumber = ApplicationNo;
fs.writeFileSync(
  userDataPath,
  JSON.stringify(userData, null, 2)
);
 //
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByRole('heading', { name: 'Your registration journey' })).toBeVisible();
}); 

});
});