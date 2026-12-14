import nodemailer from 'nodemailer';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();

// const reportContent = fs.readFileSync(
//   './test-results/ExecutionSummary.html',
//   'utf8'
// );
const reportContent = fs.readFileSync(
  './test-results/execution-summary.txt',
  'utf8'
);

const transporter = nodemailer.createTransport({
  //service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const currentDateTime = new Date().toLocaleString('en-IN', {
  timeZone: 'Asia/Kolkata'
});

await transporter.sendMail({
  from: 'sksmpsedc@gmail.com',
  to:   'sunilmcee@gmail.com',
   subject: `MPHB Automation Execution Report - ${currentDateTime}`, 
  //html: reportContent
  text: reportContent,
  attachments: [
    {
      filename: 'execution-summary.txt',
      path: './test-results/execution-summary.txt'
    }
  ]
});
console.log('Report Sent Successfully');