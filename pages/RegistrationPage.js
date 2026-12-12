import fs from 'fs';
import path from 'path';
import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { URLS } from '../config/url.js';
export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async open() {
    await this.navigate(URLS.REGISTRATION);
    await this.wait(15000);
  }

  async selectUserDetails() {
    await this.selectFromDropdown(
      this.page.getByRole('button', { name: /User Type/i }),
      this.page.getByText('Architect', { exact: true })
    );

    await this.selectFromDropdown(
      this.page.getByRole('button', { name: 'Organization Type *' }),
      this.page.getByText('Individual', { exact: true })
    );
  }
  async enterMobileNumber() {
    const mobile = '9' + Math.floor(100000000 + Math.random() * 900000000);
    this.mobile = mobile;
    console.log('Generated Mobile Number:', mobile);
    const mobileField = this.page.getByRole('textbox', { name: 'Mobile No. *' }
    );
    await this.fill(mobileField, mobile);
    await this.click(this.page.getByRole('button', { name: ' Send Mobile OTP' })
    );
    const otpLocator = this.page.locator(
      'text=Your mobile OTP is:'
    );

    await this.verifyVisible(otpLocator);
    const otpText = await otpLocator.textContent();
    const mobileOtp = otpText?.match(/\d+/)?.[0];
    expect(mobileOtp, 'Mobile OTP should be generated').toBeTruthy();
    console.log('Mobile OTP:', mobileOtp);
    await this.fill(this.page.getByRole('textbox', { name: 'Mobile OTP *' }), mobileOtp);
    await this.click(this.page.getByRole('button', { name: ' Verify Mobile OTP' }));
    console.log('Mobile OTP Validated Successfully');
  }

  async enterEmail() {
    const email = `test${Date.now()}@mail.com`;
    this.email = email;
    const emailField = this.page.getByRole('textbox', { name: ' Email ID *' });
    await this.fill(emailField, email);
    await this.click(this.page.getByRole('button', { name: ' Send Email OTP' }));
    await this.verifyVisible(this.page.getByText('OTP sent to your email'));
    const otpLocator = this.page.locator('text=Your email OTP is:');
    await this.verifyVisible(otpLocator);
    const emailOtpText = await otpLocator.textContent();
    const emailOtp = emailOtpText?.match(/\d+/)?.[0];
    expect(emailOtp, 'Email OTP should be generated').toBeTruthy();
    console.log('Email OTP:', emailOtp);
    await this.fill(this.page.getByRole('textbox', { name: 'Email OTP *' }), emailOtp);
    await this.click(this.page.getByRole('button', { name: ' Verify Email OTP' }));
    await this.verifyVisible(this.page.getByText('Email verified successfully'));
    await this.wait(3000);
  }

  async submitRegistration() {
    await this.click(this.page.getByRole('checkbox', { name: 'Please confirm & accept Terms' }));
    await this.click(this.page.getByRole('button', { name: ' Register »' }));
    await this.click(this.page.getByRole('button', { name: 'OK' }));
  }

  async getRegistrationId() {
    const registrationText = await this.page.locator('text=Your Registration Id is').textContent();
    const regId = registrationText?.match(/\d+/)?.[0];
    expect(regId, 'Registration ID should be generated').toBeTruthy();
    console.log('Captured Registration ID:', regId);
    return regId;
  }

  async registerNewUser() {
    //async registerNewUser() {
    await this.open();
    await this.selectUserDetails();
    await this.enterMobileNumber();
    await this.enterEmail();
    await this.submitRegistration();

    const regId = await this.getRegistrationId();

const userData = {
  registrationId: regId,
  email: this.email,
  mobileNumber: this.mobile
};

console.log('User Data = ', userData);
const outputFolder = path.join(process.cwd(),'test-results');
console.log('Creating File = ', path.join(outputFolder, 'user-data.json'));
fs.mkdirSync(outputFolder, {
  recursive: true
});
fs.writeFileSync(
  path.join(outputFolder, 'user-data.json'),
  JSON.stringify(userData, null, 2));
  console.log('User Data Saved Successfully');
  console.log('Registration Completed Successfully. Registration ID IS:', regId);
  await this.wait(3000);
  return regId;
  }
}