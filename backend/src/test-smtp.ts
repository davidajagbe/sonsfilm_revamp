import transporter from "./lib/transporter.js";

async function testSMTPConnection() {
  try {
    console.log("Testing SMTP connection...");
    const result = await transporter.verify();
    console.log("SMTP connection successful:", result);
  } catch (error) {
    console.error("SMTP connection error:", error);
  }
}

testSMTPConnection();
