import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'send.one.com',
    port: parseInt(process.env.SMTP_PORT || '465', 10),
    secure: true, // true for 465
    auth: {
      user: process.env.SMTP_USER || 'noreply@thetacontrols.com',
      pass: process.env.SMTP_PASS || 'Theta#2026',
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
};

/**
 * Sends inquiry to the designated group company desk and an auto-reply to the customer.
 */
export const sendInquiryEmails = async (inquiry) => {
  try {
    const transporter = createTransporter();

    // 1. Email to Company Desk
    const deskMailOptions = {
      from: `"THETA Controls Web Portal" <${process.env.SMTP_USER || 'noreply@thetacontrols.com'}>`,
      to: inquiry.targetEmail,
      cc: 'info@thetacontrols.com',
      replyTo: inquiry.email,
      subject: `[New Technical RFQ / Inquiry] - ${inquiry.name} (${inquiry.company || 'Direct Client'})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 650px; margin: auto; border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden;">
          <div style="background-color: #002244; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">New Technical Inquiry / RFQ Received</h2>
            <p style="margin: 4px 0 0 0; font-size: 13px; color: #b0c8e8;">THETA Controls Group Portal</p>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 10px 0; font-weight: bold; width: 35%; color: #555;">Target Division:</td>
                <td style="padding: 10px 0; color: #002244; font-weight: bold;">${inquiry.selectedCompany}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 10px 0; font-weight: bold; color: #555;">Customer Name:</td>
                <td style="padding: 10px 0; color: #111;">${inquiry.name}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 10px 0; font-weight: bold; color: #555;">Email:</td>
                <td style="padding: 10px 0; color: #0056b3;"><a href="mailto:${inquiry.email}">${inquiry.email}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 10px 0; font-weight: bold; color: #555;">Phone Number:</td>
                <td style="padding: 10px 0; color: #111;"><a href="tel:${inquiry.phone}">${inquiry.phone}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 10px 0; font-weight: bold; color: #555;">Company / Organization:</td>
                <td style="padding: 10px 0; color: #111;">${inquiry.company || 'Not Specified'}</td>
              </tr>
            </table>

            <div style="margin-top: 20px; padding: 16px; background-color: #f7f9fc; border-left: 4px solid #0056b3; border-radius: 4px;">
              <h4 style="margin: 0 0 8px 0; font-size: 14px; color: #002244;">Technical Specifications / Message:</h4>
              <p style="margin: 0; font-size: 14px; color: #333; line-height: 1.6; white-space: pre-wrap;">${inquiry.message}</p>
            </div>
          </div>
          <div style="background-color: #f0f4f8; padding: 12px 24px; text-align: center; font-size: 12px; color: #666;">
            Sent automatically via THETA Controls Enterprise Portal
          </div>
        </div>
      `,
    };

    // 2. Auto-Reply to Customer
    const autoReplyOptions = {
      from: `"THETA Controls & Systems" <${process.env.SMTP_USER || 'noreply@thetacontrols.com'}>`,
      to: inquiry.email,
      subject: `Thank you for contacting THETA Controls & Systems`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden;">
          <div style="background-color: #002244; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 18px;">Thank You, ${inquiry.name}!</h2>
          </div>
          <div style="padding: 24px; font-size: 14px; color: #333; line-height: 1.6;">
            <p>We have successfully received your inquiry for <strong>${inquiry.selectedCompany}</strong>.</p>
            <p>Our technical sales and engineering application team will review your specifications and contact you within <strong>24 business hours</strong>.</p>
            <div style="margin: 20px 0; padding: 14px; background-color: #f7f9fc; border-radius: 4px;">
              <strong>Emergency / Immediate RFQ Hotline:</strong><br/>
              Phone: +91-20 66 268 600<br/>
              Email: info@thetacontrols.com
            </div>
            <p style="margin-bottom: 0;">Warm regards,<br/><strong>THETA Controls & Systems Team</strong><br/>Pune, India</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(deskMailOptions);
    await transporter.sendMail(autoReplyOptions);
    console.log(`[Email] Inquiry emails dispatched for ${inquiry.name} -> ${inquiry.targetEmail}`);
  } catch (error) {
    console.error(`[Email] Failed to send inquiry email: ${error.message}`);
  }
};

/**
 * Sends job application with attached resume to HR and an auto-reply to the candidate.
 */
export const sendApplicationEmails = async (application, file) => {
  try {
    const transporter = createTransporter();

    // Attachments array
    const attachments = [];
    if (file && file.path) {
      attachments.push({
        filename: application.resumeFileName || file.originalname,
        path: file.path,
      });
    }

    // 1. Email to HR
    const hrMailOptions = {
      from: `"THETA Careers Portal" <${process.env.SMTP_USER || 'noreply@thetacontrols.com'}>`,
      to: 'careers@thetacontrols.com',
      replyTo: application.email,
      subject: `[Job Application] [${application.jobTitle}] - ${application.fullName}`,
      attachments,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 650px; margin: auto; border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden;">
          <div style="background-color: #002244; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">New Job Application Received</h2>
            <p style="margin: 4px 0 0 0; font-size: 13px; color: #b0c8e8;">Role: <strong>${application.jobTitle}</strong></p>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 8px 0; font-weight: bold; width: 35%; color: #555;">Candidate Name:</td>
                <td style="padding: 8px 0; color: #111; font-weight: bold;">${application.fullName}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Email:</td>
                <td style="padding: 8px 0; color: #0056b3;"><a href="mailto:${application.email}">${application.email}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Phone:</td>
                <td style="padding: 8px 0; color: #111;"><a href="tel:${application.phone}">${application.phone}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Total Experience:</td>
                <td style="padding: 8px 0; color: #111;">${application.totalExperience || 'N/A'}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Current CTC:</td>
                <td style="padding: 8px 0; color: #111;">${application.currentCtc || 'Not Disclosed'}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Expected CTC:</td>
                <td style="padding: 8px 0; color: #111;">${application.expectedCtc || 'Not Disclosed'}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Notice Period:</td>
                <td style="padding: 8px 0; color: #111;">${application.noticePeriod || 'Immediate'}</td>
              </tr>
              <tr style="border-bottom: 1px solid #eeeeee;">
                <td style="padding: 8px 0; font-weight: bold; color: #555;">LinkedIn Profile:</td>
                <td style="padding: 8px 0; color: #0056b3;">
                  ${application.linkedin ? `<a href="${application.linkedin}" target="_blank">${application.linkedin}</a>` : 'None Provided'}
                </td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #555;">Resume File:</td>
                <td style="padding: 8px 0; color: #28a745; font-weight: bold;">
                  ${application.resumeFileName ? `✓ Attached (${application.resumeFileName})` : 'No file attached'}
                </td>
              </tr>
            </table>
          </div>
          <div style="background-color: #f0f4f8; padding: 12px 24px; text-align: center; font-size: 12px; color: #666;">
            Delivered directly to THETA Controls HR Management
          </div>
        </div>
      `,
    };

    // 2. Auto-Reply to Candidate
    const candidateReplyOptions = {
      from: `"THETA Careers" <${process.env.SMTP_USER || 'noreply@thetacontrols.com'}>`,
      to: application.email,
      subject: `Application Received - ${application.jobTitle} | THETA Controls`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 6px; overflow: hidden;">
          <div style="background-color: #002244; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 18px;">Application Received: ${application.jobTitle}</h2>
          </div>
          <div style="padding: 24px; font-size: 14px; color: #333; line-height: 1.6;">
            <p>Dear <strong>${application.fullName}</strong>,</p>
            <p>Thank you for your interest in joining THETA Controls & Systems. We have safely received your profile and resume for the role of <strong>${application.jobTitle}</strong>.</p>
            <p>Our talent acquisition team will review your qualifications against our engineering benchmarks. If shortlisted, we will reach out to schedule an interview.</p>
            <p style="margin-bottom: 0;">Best of luck with your application!<br/><strong>THETA Controls HR Team</strong><br/>Pune, India</p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(hrMailOptions);
    await transporter.sendMail(candidateReplyOptions);
    console.log(`[Email] Application emails dispatched for ${application.fullName} -> careers@thetacontrols.com`);
  } catch (error) {
    console.error(`[Email] Failed to send application email: ${error.message}`);
  }
};
