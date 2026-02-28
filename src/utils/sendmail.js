import transporter from "../config/nodemail.config.js";

async function sendMail(to, subject, html) {
  return await transporter.sendMail({
    from: "My App <muddasirbutt3@gmail.com>",
    to,
    subject,
    html,
    bcc: process.env.GMAIL,
  });
}

export default sendMail;
