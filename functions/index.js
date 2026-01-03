const functions = require("firebase-functions");
const nodemailer = require("nodemailer");

// 🔐 Secure config values
const gmailEmail = functions.config().gmail.email;
const gmailPassword = functions.config().gmail.password;

// 📬 Create transporter using Gmail SMTP
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: gmailEmail,
    pass: gmailPassword,
  },
});

// 📤 Cloud Function to send emails
exports.sendBill = functions.https.onRequest(async (req, res) => {
const {email, subject, message} = req.body;


  const mailOptions = {
    from: `GrabNgo <${gmailEmail}>`,
    to: email,
    subject: subject,
    text: message,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).send("Email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
    return res.status(500).send("Failed to send email");
  }
});
