
import fs from 'fs';
import path from 'path';

class ExecutionSummaryReporter {

  onBegin(config, suite) {
    this.startTime = Date.now();
    this.results = new Map();
    this.totalTests = suite.allTests().length;

    this.projects = [
      ...new Set(
        suite.allTests().map(test => test.parent.project()?.name)
      )
    ];
  }

  onTestEnd(test, result) {
    // Keep the latest attempt for each test
    this.results.set(test.id, {
      title: test.title,
      file: path.basename(test.location.file),
      line: test.location.line,
      project: test.parent.project()?.name || 'default',
      status: result.status,
      retry: result.retry,
      duration: result.duration,
      error: result.error?.message
    });
  }

  async onEnd(result) {

    const tests = [...this.results.values()];

    const passed = tests.filter(t => t.status === 'passed').length;

    const failed = tests.filter(t =>
      ['failed', 'timedOut', 'interrupted'].includes(t.status)
    ).length;

    const skipped = tests.filter(t => t.status === 'skipped').length;

    const flaky = tests.filter(t =>
      t.status === 'passed' && t.retry > 0
    ).length;

    const totalTime = ((Date.now() - this.startTime) / 1000 / 60)
      .toFixed(1);

    const dateTime = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata'
    });

    const projectName = this.projects.join(', ') || 'N/A';

  let userData = {
  architectName: 'N/A',
  architectAddress: 'N/A',  
  registrationId: 'N/A',
  email: 'N/A',
  mobileNumber: 'N/A',
  applicationNumber: 'N/A'
  };

try {
  const userDataPath = path.join(
    process.cwd(),
    'test-results',
    'user-data.json'
  );

  if (fs.existsSync(userDataPath)) {
    userData = JSON.parse(
      fs.readFileSync(userDataPath, 'utf8')
    );
  }
} catch (error) {
  console.log('Unable to read user data:', error.message);
}

    let report = `
Playwright Test Execution Summary
=================================
Date & Time : ${dateTime}
Project     : ${projectName}
Total Time  : ${totalTime} min

Summary:
- All     : ${this.totalTests}
- Passed  : ${passed}
- Failed  : ${failed}
- Flaky   : ${flaky}
- Skipped : ${skipped}

  Architect Empanelment User Details
=====================================
Architect Name     : ${userData.architectName}
Architect Address  : ${userData.architectAddress}
Registration ID    : ${userData.registrationId}
Email              : ${userData.email}
Mobile Number      : ${userData.mobileNumber}
Application Number : ${userData.applicationNumber}

Test Execution Details
=================================
`;

    tests.forEach((test, index) => {

      const status = test.status.toUpperCase();

      report += `
${index + 1}. [${status}] ${test.title} (${test.project}) - ${(test.duration / 1000).toFixed(1)}s
   Location: ${test.file}:${test.line}
`;

      if (test.retry > 0) {
        report += `   Retry Count: ${test.retry}\n`;
      }

      if (test.error) {
        report += `   Error: ${test.error.split('\n')[0]}\n`;
      }
    });

    const outputFolder = path.join(process.cwd(), 'test-results');

    fs.mkdirSync(outputFolder, { recursive: true });

    const reportPath = path.join(
      outputFolder,
      'execution-summary.txt'
    );

    fs.writeFileSync(reportPath, report.trim() + '\n', 'utf8');

    console.log('\nExecution Summary Generated:');
    console.log(reportPath);
  }
}

export default ExecutionSummaryReporter;
