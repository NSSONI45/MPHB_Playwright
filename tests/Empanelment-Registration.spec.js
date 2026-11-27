
import { test } from '@playwright/test';
import { ENV } from '../config/env.js';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import { LoginPage } from '../pages/LoginPage.js';

test.describe.configure({
  mode: 'serial',
  timeout: ENV.TIMEOUT
});

let regId;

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
  await page.waitForTimeout(3000);
  
// //**************************************************************** */
//   await page.getByRole('link', { name: 'Manage Empanelment', description: 'Manage Empanelment' }).click();
//   await page.locator('#home1 input[name="architect_name"]').click();
//   await page.locator('#home1 input[name="architect_name"]').fill('Sunil Kumar SK');
//   await page.locator('select[name="gender"]').selectOption('1');
//   await page.getByRole('textbox', { name: 'dd-mm-yyyy' }).click();
//   await page.getByRole('textbox', { name: 'dd-mm-yyyy' }).fill('30-06-1985');
//   await page.locator('#home1').getByText('No file chosen').click();
//   await page.locator('#photo_file').setInputFiles('person.jpeg');
//   const page1Promise = page.waitForEvent('popup');
//   await page.getByRole('link', { name: 'View' }).click();
//   const page1 = await page1Promise;
//   await page.locator('input[name="mobile_no"]').click();
//   await page.locator('input[name="mobile_no"]').fill('9911114141');
//   await page.getByRole('radio', { name: 'Yes' }).check();
//   await expect(page.locator('input[name="email"]')).toBeVisible();
//   await page.locator('input[name="email"]').click();
//   await page.locator('input[name="email"]').fill('ss@gmail.com');
//   await page.locator('input[name="email"]').press('Tab');
//   await page.locator('input[name="pan_no"]').press('CapsLock');
//   await page.locator('input[name="pan_no"]').fill('CEMSW4545Q');
//   await page.locator('input[name="pan_no"]').press('Tab');
//   await page.locator('textarea[name="any_other_awards"]').press('CapsLock');
//   await page.locator('textarea[name="any_other_awards"]').fill('Comment for Award and Landmar Achivement, ');
//   await page.getByRole('textbox', { name: 'Address' }).click();
//   await page.getByRole('textbox', { name: 'Address' }).fill('G510 MAyfair Apartment Near Kolar Road Bhopal');
//   await page.locator('select[name="experience_years"]').selectOption('10');
//   await page.locator('select[name="experience_months"]').selectOption('5');
//   await page.locator('input[name="turnover_lacs"]').click();
//   await page.locator('input[name="turnover_lacs"]').fill('150000000');
//   await page.locator('input[name="income_tax_paid"]').click();
//   await page.locator('input[name="income_tax_paid"]').fill('150000');
//   await page.getByRole('button', { name: 'Save & Next' }).click();
//   await expect(page.getByText('Application details submitted')).toBeVisible();
//   await page.getByRole('button', { name: 'OK' }).click();
//   await expect(page.getByRole('tab', { name: 'Qualification' })).toBeVisible();
//   await page.locator('path').click();
//   await page.getByRole('option', { name: 'B.Arch (Bachelor of' }).click();
//   await page.getByRole('row', { name: '1 Graduation * B.Arch (' }).getByPlaceholder('YYYY').click();
//   await page.getByRole('row', { name: '1 Graduation * B.Arch (' }).getByPlaceholder('YYYY').fill('2006');
//   await page.getByRole('row', { name: '1 Graduation * B.Arch (' }).getByPlaceholder('e.g., 85.5, B+').click();
//   await page.getByRole('row', { name: '1 Graduation * B.Arch (' }).getByPlaceholder('e.g., 85.5, B+').fill('85');
//   await page.locator('.btn.btn-dark > .fa-solid').first().click();
//   await page.getByRole('row', { name: '1 Graduation * B.Arch (' }).getByLabel('', { exact: true }).setInputFiles('marksheet.pdf');
//   await page.getByRole('textbox', { name: 'Enter stream' }).click();
//   await page.getByRole('textbox', { name: 'Enter stream' }).fill('MCA');
//   await page.getByRole('textbox', { name: 'Enter stream' }).press('Tab');
//   await page.getByRole('row', { name: 'Post-Graduation MCA' }).getByPlaceholder('YYYY').fill('201');
//   await page.getByRole('cell').filter({ hasText: /^$/ }).nth(4).click();
//   await page.getByText('Graduation passing year').click();
//   await page.getByRole('textbox', { name: 'Enter stream' }).click();
//   await page.getByRole('textbox', { name: 'Enter stream' }).press('Tab');
//   await page.getByText('It cannot be before').click();
//   await page.getByText('Graduation passing year').click();
//   await page.getByRole('cell', { name: 'It cannot be before 1950' }).getByPlaceholder('YYYY').click();
//   await page.getByRole('cell', { name: 'It cannot be before 1950' }).getByPlaceholder('YYYY').fill('2010');
//   await page.getByRole('row', { name: 'Post-Graduation MCA 2010' }).getByPlaceholder('e.g., 85.5, B+').click();
//   await page.getByRole('row', { name: 'Post-Graduation MCA 2010' }).getByPlaceholder('e.g., 85.5, B+').fill('90');
//   await page.locator('tr:nth-child(2) > td:nth-child(6) > .d-flex > .btn > .fa-solid').click();
//   await page.getByRole('row', { name: '2 Post-Graduation MCA 2010' }).getByLabel('', { exact: true }).setInputFiles('marksheet.pdf');
//   await page.getByRole('button', { name: 'Save & Next' }).click();
//   await expect(page.getByText('Qualification details saved')).toBeVisible();
//   await page.locator('body').press('ControlOrMeta+0');
//   await page.locator('input[name="council_of_architecture"]').click();
//   await page.locator('input[name="council_of_architecture"]').fill('COA-2710-A-01');
//   await page.locator('input[name="council_of_architecture"]').press('Tab');
//   await page.getByText('Choose File').click();
//   await page.getByLabel('Choose FileNo file chosen').setInputFiles('COA Doc.pdf');
//   await page.locator('#certificate_issued_date').click();
//   await page.getByRole('gridcell', { name: 'Choose Thursday, November 26th,' }).click();
//   await page.locator('#certificate_validity_date').click();
//   await page.getByRole('gridcell', { name: 'Choose Thursday, November 26th,' }).click();
//   await page.getByRole('option', { name: '2040' }).click();
//   await page.getByRole('option', { name: 'Nov' }).click();
//   await page.getByRole('gridcell', { name: 'Choose Friday, November 30th,' }).click();
//   await page.getByRole('button', { name: 'Save' }).click();
//   await expect(page.getByText('Certificate details saved')).toBeVisible();
//   await page.getByRole('button', { name: 'OK' }).click();
//   await expect(page.getByText('Minimum 3 years of ITR')).toBeVisible();
//   await page.locator('form').filter({ hasText: 'ITR Documents+ Add NewMinimum' }).getByRole('button').click();
//   await page.getByRole('textbox', { name: 'Enter document name' }).click();
//   await page.getByRole('textbox', { name: 'Enter document name' }).fill('ITR1');
//   await page.getByRole('button', { name: 'Choose File' }).setInputFiles('ITR1.pdf');
//   await page.getByRole('button', { name: 'Save Document' }).click();
//   await expect(page.getByText('Document added successfully')).toBeVisible();
//   await page.getByRole('button', { name: '+ Add New' }).first().click();
//   await page.getByRole('textbox', { name: 'Enter document name' }).click();
//   await page.getByRole('textbox', { name: 'Enter document name' }).fill('ITR2');
//   await page.getByRole('textbox', { name: 'Enter document name' }).press('Tab');
//   await page.getByRole('button', { name: 'Choose File' }).setInputFiles('ITR2.pdf');
//   await page.getByRole('button', { name: 'Save Document' }).click();
//   await page.getByRole('button', { name: '+ Add New' }).first().click();
//   await page.getByRole('textbox', { name: 'Enter document name' }).click();
//   await page.getByRole('textbox', { name: 'Enter document name' }).fill('ITR3');
//   await page.getByRole('button', { name: 'Choose File' }).setInputFiles('ITR3.pdf');
//   await page.getByRole('button', { name: 'Save Document' }).click();
//   await expect(page.getByText('ITR requirement completed.')).toBeVisible();
//   await page.getByRole('button', { name: '+ Add New' }).nth(1).click();
//   await page.getByRole('textbox', { name: 'Project Name *' }).click();
//   await page.getByRole('textbox', { name: 'Project Name *' }).fill('Pri');
//   await page.getByRole('textbox', { name: 'Project Name *' }).press('CapsLock');
//   await page.getByRole('textbox', { name: 'Project Name *' }).fill('PRIME MINISTER SUCCESS EMPLEMENT001');
//   await page.getByRole('textbox', { name: 'Place *' }).click();
//   await page.getByRole('textbox', { name: 'Place *' }).fill('BHOPAL');
//   await page.getByRole('textbox', { name: 'Cost *' }).click();
//   await page.getByRole('textbox', { name: 'Cost *' }).fill('200000000');
//   await page.getByLabel('Year *').selectOption('2024');
//   await page.getByText('On going').click();
//   await page.getByRole('radio', { name: 'On going' }).check();
//   await page.getByRole('button', { name: 'Save Project' }).click();
//   await expect(page.getByText('Project added')).toBeVisible();
//   await expect(page.getByRole('cell', { name: 'On going' })).toBeVisible();
//   await expect(page.getByRole('button', { name: 'Next' })).toBeVisible();
//   await page.getByRole('button', { name: 'Next' }).click();
//   await expect(page.getByRole('heading', { name: 'Other Details' })).toBeVisible();
//   await page.locator('textarea[name="member_of_town_planners"]').click();
//   await page.locator('textarea[name="member_of_town_planners"]').fill('m');
//   await page.locator('textarea[name="member_of_town_planners"]').press('CapsLock');
//   await page.locator('textarea[name="member_of_town_planners"]').fill('');
//   await page.locator('textarea[name="member_of_town_planners"]').press('CapsLock');
//   await page.locator('textarea[name="member_of_town_planners"]').fill('MOITPOT-2710-001');
//   await page.locator('textarea[name="member_of_indian_architecture"]').click();
//   await page.locator('textarea[name="member_of_indian_architecture"]').fill('MOIIOA-2710-001');
//   await page.locator('textarea[name="empanelment_in_mp"]').click();
//   await page.locator('textarea[name="empanelment_in_mp"]').fill('ERRIOGSGOMP-2710-001');
//   await page.getByRole('button', { name: 'Save & Next' }).click();
//   await expect(page.getByText('Other additional details')).toBeVisible();
//   await page.getByRole('button', { name: 'OK' }).click();
//   await page.getByRole('textbox', { name: 'Remark (optional)' }).click();
//   await page.getByRole('textbox', { name: 'Remark (optional)' }).fill('THIS ');
//   await page.getByRole('textbox', { name: 'Remark (optional)' }).press('CapsLock');
//   await page.getByRole('textbox', { name: 'Remark (optional)' }).press('CapsLock');
//   await page.getByRole('textbox', { name: 'Remark (optional)' }).fill('THIS IS THE FINAL REMARK AS PER THE ACKNOWLEDGE PART.');
//   await page.getByRole('checkbox', { name: 'I hereby give my consent to' }).check();
//   await page.getByRole('checkbox', { name: 'I self-certify and declare' }).check();
//   await expect(page.getByRole('button', { name: 'Submit Application' })).toBeVisible();
//   await page.getByRole('button', { name: 'Submit Application' }).click();
//   await expect(page.getByRole('heading', { name: 'Confirm Application Submission' })).toBeVisible();
//   await expect(page.getByRole('button', { name: 'Yes, Submit Application' })).toBeVisible();
//   await page.getByRole('button', { name: 'Yes, Submit Application' }).click();
//   await expect(page.getByRole('heading', { name: 'Submission Successful' })).toBeVisible();
//   await expect(page.getByText('Application No: 153864815507')).toBeVisible();
//   await page.getByRole('button', { name: 'OK' }).click();
//   await page.getByRole('button', { name: 'Next' }).click();
//   await page.getByRole('button', { name: 'Next' }).click();
//   await page.getByRole('button', { name: 'Next' }).click();
//   await page.getByRole('button', { name: 'Next' }).click();
//   await expect(page.getByText('Already submitted')).toBeVisible();
//   await page.getByRole('button', { name: 'Preview Application' }).click();
//   await expect(page.getByRole('heading', { name: 'Sunil Kumar SK' })).toBeVisible();
//   await page.getByText('Close').click();
//   await page.waitForTimeout(5000);
});
