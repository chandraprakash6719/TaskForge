
require("dotenv").config();

const { Resend } = require("resend");

const sendEmail = async (options) => {
  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY missing in server/.env");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { data, error } = await resend.emails.send({
    from: "TaskForge <onboarding@resend.dev>",
    to: options.email,
    subject: options.subject,
    text: options.message
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

module.exports = sendEmail;
