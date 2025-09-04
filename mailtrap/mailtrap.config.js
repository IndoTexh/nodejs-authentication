import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { response } from "express";
import { MailtrapClient } from "mailtrap";

dotenv.config();


export const mailtrapClient = new MailtrapClient({
  endpoint: process.env.MAILTRAP_ENDPOINT || "https://send.api.mailtrap.io",
  token: process.env.MAILTRAP_TOKEN,
});

export const sender = {
  email: "hello@demomailtrap.com",
  name: "NodeJS",
};
