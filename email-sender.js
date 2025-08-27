let nodemailer = require("nodemailer");

async function sendEmail(params) {
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "kelvinchebet47@gmail.com",
      pass: "MySQL2025",
    },
  });

  let info = await transporter.sendMail({
    from: '"Node Test" kelvinchebet47@gmail.com',
    to: "kelvinchebet47@gmail.com",
    subject: "Hello from Node.js",
    text: "This is a test email sent using Node.js and Nodemailer!",
  });

  console.log("Message sent: %S", info.messageId);
}

sendEmail().catcha(console.error);
