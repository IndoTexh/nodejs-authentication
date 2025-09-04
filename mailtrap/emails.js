import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplates.js";
import { mailtrapClient, sender } from "./mailtrap.config.js";

dotenv.config();

/* export const sendVerificationEmail = async (email, token) => {
  console.log(email);
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
      }
    });

    const mailOptions = {
      from: process.env.FROM,
      to: email,        
      subject: "Verify your email",
      html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", token)
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.response);

    return { success: true, message: "Email sent successfully!" };
  } catch (error) {
    console.error("Error sending verification email:", error.message);
    throw new Error("Error sending verification email: " + error.message);
  }
}; */

export const sendVerificationEmail = async (email, verificationToken) => {
  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: [{ email }], 
      subject: "Verify your email",
      html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
      category: "Email Verification",
    });

    console.log("Email sent successfully", response);
    return response;
  } catch (error) {
    console.error("Error sending verification:", error.response?.data || error.message);
    throw new Error("Error sending verification email: " + error.message);
  }
};


export const sendWelcomeEmail = async (email, name) => {
  const recipient = [{email}];
  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      template_uuid: "8727a217-3c39-4f2a-8983-25b0853e7917",
      template_variables: {
        "company_info_name": "NodeJS Auth Company",
        "name": name
      }
    });
    console.log("Welcome email sent successfully", response);
  } catch (error) {
    console.error(`Error sending welcome email`, error);
    throw new Error(`Error sending welcome email: ${error}`);
  }
}