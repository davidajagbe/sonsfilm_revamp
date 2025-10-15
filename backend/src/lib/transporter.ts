import nodemailer from "nodemailer";

const host = process.env.BREVO_SMTP_HOST || "smtp-relay.brevo.com";
const port = Number(process.env.BREVO_SMTP_PORT || 587);
const user = process.env.BREVO_EMAIL;
const pass = process.env.BREVO_PASSWORD;

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465, // true for 465, false for 587 (STARTTLS)
  auth: {
    user,
    pass,
  },
});

// Optional: verify connection at startup with clearer logging
transporter
  .verify()
  .then(() => {
    console.log("Mail transporter ready (host=%s port=%s user=%s)", host, port, user);
  })
  .catch((err) => {
    console.error(
      "Mail transporter verification failed (host=%s port=%s user=%s):",
      host,
      port,
      user,
      err
    );
  });

export default transporter;