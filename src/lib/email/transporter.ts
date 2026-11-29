import nodemailer from "nodemailer";
export function createTransporter(){if(!process.env.SMTP_HOST||!process.env.SMTP_USER||!process.env.SMTP_PASS||!process.env.MAIL_FROM||!process.env.MAIL_TO)return null;return nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:process.env.SMTP_SECURE==="true",auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},requireTLS:process.env.SMTP_SECURE!=="true"})}
export function smtpConfigured(){return !!createTransporter()}
