const nodemailer = require("nodemailer");

const port = Number(process.env.EMAIL_PORT || 465);
const secure =
    process.env.EMAIL_SECURE === undefined
        ? port === 465
        : process.env.EMAIL_SECURE === "true";

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port,
    secure,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
    connectionTimeout: 20_000,
    greetingTimeout: 20_000,
    socketTimeout: 20_000,
});

const sendEmail = async ({to, subject, html}) => {
    try {
        await transporter.sendMail({
            from: `Promise Keeper <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
        });

        console.log(`  Email sent to ${to}`);
    } catch (error) {
        console.error(
            `Failed to send email to ${to}:`,
            error.code,
            error.command,
            error.responseCode,
            error.message
        );
        throw error;
    }
}

const sendWelcomeEmail = async (email) =>{
    await sendEmail({
        to: email,
        subject: "Welcome to the promise keeper App",
        html: `<h1>Welcome to the promise keeper App</h1>
        <p>We are excited to have you on board. Thank you for joining us!</p>`,
    })
}

module.exports = {
    sendEmail,
    sendWelcomeEmail,
};