
import { BasePage } from './BasePage.js';
import { URLS } from '../config/url.js';
import { ENV } from '../config/env.js';
// Latest update by 28/11/2026
export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
  }
  async open() {
    await this.navigate(URLS.LOGIN);
  }

  async selectArchitect() {
    await this.selectFromDropdown(this.page.getByRole('button', {name: /Select User Type/i}),
    this.page.getByText('Architect', { exact: true }));
  }

  async login(regId, password) {
    await this.selectArchitect();
    await this.fill(this.page.getByRole('textbox', {name: ' Username *'}), regId);
    await this.fill(this.page.getByRole('textbox', {name: ' Password * Show password'  }),password);   
    await this.fill(this.page.getByRole('textbox', {name: 'Enter CAPTCHA'  }),ENV.CAPTCHA_VALUE);   
    await this.click(this.page.getByRole('button', { name: 'Login »'}));
    await this.verifyVisible(this.page.getByRole('heading', { name: 'Welcome!'}));
  }

  async changePassword() {
    await this.click(this.page.getByRole('heading', {name: 'Change Password'}));
    await this.verifyVisible(this.page.getByRole('heading', {name: 'Change Password'}));
    await this.fill(this.page.getByRole('textbox', {name: 'Current Password *'}),ENV.INITIAL_PASSWORD);
    await this.fill(this.page.getByRole('textbox', {name: 'New Password *',exact: true}),ENV.NEW_PASSWORD);
    await this.fill(this.page.getByRole('textbox', {name: 'Confirm New Password *'}),ENV.NEW_PASSWORD);
    await this.click(this.page.getByRole('button', {name: 'Update Password'}));
    console.log('Password Changed Successfully');
    await this.wait(5000);
  }
}
