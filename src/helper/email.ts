import nodemailer from 'nodemailer';

let smtpConfig = {
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  secure: false,
  auth: {
    user: process.env.MAIL_USERNAME,
    pass: process.env.MAIL_PASSWORD,
  },
  tls: {rejectUnauthorized: false},
};

export const  generateEmail = async (email : string, subject : string, html : string) => {
    try {
      const transporter = nodemailer.createTransport(smtpConfig as any);
      const mailOptions = {
        to: email,
        subject,
        text: "",
        html,
      };
      const res = await transporter.sendMail(mailOptions);
      // console.log(res);
      return true;
    } catch (err) {
      console.log("err in generate email: ", err);
      return true;
    }
  }
