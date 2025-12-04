
import nodemailer from "nodemailer";

export const sendemail = async (to, subject, text) => {
    try{
    const transporter = nodemailer.createTransport({
service: "gmail",
auth: {
    user : process.env.EMAIL_USER,
    pass : process.env.EMAIL_PASS,
},
    });

    await transporter.sendMail({
        from : process.env.EMAIL_USER,
        to,
        subject,
        text,
    });

         console.log('Email sent successfully to:', to);
    } catch (error) {
        console.error('Email sending failed:', error);
        throw new Error('Failed to send email');
    }

};