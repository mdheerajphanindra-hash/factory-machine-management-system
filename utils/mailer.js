const nodemailer = require('nodemailer');

function createTransporter() {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        return null;
    }

    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
}

const sendAssignmentEmail = async (to, machineName) => {
    try {
        const transporter = createTransporter();

        if (!transporter) {
            console.warn('Email credentials are missing. Assignment email was skipped.');
            return;
        }

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject: 'Machine Assigned: Immediate Action Required',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
                    <h2 style="color: #0056b3;">New Work Assignment</h2>
                    <p>Hello,</p>
                    <p>You have been officially assigned to the following machine:</p>
                    <div style="background: #f8f9fa; padding: 15px; border-left: 4px solid #0056b3; margin: 20px 0;">
                        <h3 style="margin: 0; color: #0d6efd;">${machineName}</h3>
                    </div>
                    <p>Please log in to your dashboard to review and begin work.</p>
                    <p style="margin-top: 30px; font-size: 0.9em; color: #777;">
                        - Factory Management System Auto-Notification
                    </p>
                </div>
            `
        });

        console.log(`Assignment email sent to ${to}`);
    } catch (err) {
        console.error('Email error:', err);
    }
};

module.exports = sendAssignmentEmail;
