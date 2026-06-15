import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Parse JSON payloads
  app.use(express.json());

  // API endpoint for sending audit email
  app.post("/api/send-audit-email", async (req, res) => {
    const { name, school, email, phone, size, comment } = req.body;

    if (!name || !school || !email || !phone) {
      res.status(400).json({ error: "Required fields name, school, email, and phone are missing." });
      return;
    }

    console.log("-----------------------------------------");
    console.log("📨 INCOMING FREE OPERATIONAL AUDIT REQUEST:");
    console.log(`- Contact Name: ${name}`);
    console.log(`- Institution: ${school}`);
    console.log(`- Roster Capacity: ${size}`);
    console.log(`- Email ID: ${email}`);
    console.log(`- Phone Number: ${phone}`);
    console.log(`- Requirements: ${comment || "None provided"}`);
    console.log("-----------------------------------------");

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || smtpUser || "no-reply@gridaan.com";
    const smtpTo = process.env.SMTP_TO_EMAIL || "sales@gridaan.com";

    // Build beautiful HTML email layout
    const emailSubject = `🚨 New Gridaan School Audit Request: ${school}`;
    const htmlBody = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff; box-shadow: 0 4px 10px rgba(0,0,0,0.03);">
        <div style="text-align: center; border-bottom: 2px solid #F5F5F5; padding-bottom: 15px; margin-bottom: 20px;">
          <h2 style="color: #D90707; margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.5px;">Gridaan Cloud ERP</h2>
          <p style="color: #ff6a00; font-size: 11px; margin: 5px 0 0 0; font-weight: bold; text-transform: uppercase; letter-spacing: 2px;">Inbound Audit & Demo Registry</p>
        </div>
        <p style="font-size: 14.5px; line-height: 1.6; color: #4a4a4a;">
          Dear Team, a representative has requested a <strong>Free Operational Audit</strong> and dashboard mapping session for their institution.
        </p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; background-color: #fafafa; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0; font-weight: bold; font-size: 13px; color: #666; width: 35%;">Contact person</td>
            <td style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0; font-size: 13px; color: #1a1a1a;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0; font-weight: bold; font-size: 13px; color: #666;">School Name</td>
            <td style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0; font-size: 13px; color: #1a1a1a; font-weight: 600;">${school}</td>
          </tr>
          <tr>
            <td style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0; font-weight: bold; font-size: 13px; color: #666;">Roster Size</td>
            <td style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0; font-size: 13px; color: #1a1a1a;">${size} Students</td>
          </tr>
          <tr>
            <td style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0; font-weight: bold; font-size: 13px; color: #666;">Email Address</td>
            <td style="padding: 12px 15px; border-bottom: 1px solid #f0f0f0; font-size: 13px; color: #D90707;"><a href="mailto:${email}" style="color: #D90707; text-decoration: none; font-weight: 550;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 12px 15px; font-weight: bold; font-size: 13px; color: #666;">Mobile Phone</td>
            <td style="padding: 12px 15px; font-size: 13px; color: #1a1a1a;"><a href="tel:${phone}" style="color: #1a1a1a; text-decoration: none; font-weight: 550;">${phone}</a></td>
          </tr>
        </table>
        
        <h4 style="color: #1a1a1a; font-size: 14px; margin: 25px 0 10px 0; font-weight: 700;">Operational Requirements & Painpoints:</h4>
        <div style="background-color: #FFF8F8; border-left: 4px solid #D90707; padding: 15px; border-radius: 4px; font-size: 13.5px; color: #333; line-height: 1.6; margin-bottom: 25px;">
          ${comment ? comment.replace(/\n/g, "<br/>") : "<span style='color: #888; font-style: italic;'>None provided by user.</span>"}
        </div>

        <div style="text-align: center; border-top: 1px solid #eaeaea; padding-top: 20px; margin-top: 25px;">
          <p style="font-size: 11px; color: #999; margin: 0;">
            This email was generated from the Gridaan School Management System platform.
          </p>
        </div>
      </div>
    `;

    // Try routing via real SMTP transporter if parameters exist, else execute mock logger
    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: parseInt(smtpPort || "587"),
          secure: smtpPort === "465",
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const info = await transporter.sendMail({
          from: smtpFrom,
          to: smtpTo,
          subject: emailSubject,
          html: htmlBody,
        });

        console.log(`✅ Mail delivered successfully via SMTP! Message ID: ${info.messageId}`);
        res.json({ 
          success: true, 
          message: "Inquiry registered and notification email sent successfully!",
          smtp: true 
        });
      } catch (error: any) {
        console.error("❌ Failed to send email via SMTP transporter:", error);
        res.status(500).json({ 
          error: "Failed to dispatch email notification cover over SMTP.", 
          details: error.message 
        });
      }
    } else {
      console.log("ℹ️ SMTP configuration is missing in the environment. Simulation mode is active.");
      res.json({
        success: true,
        message: "Audit request registered in terminal system. (Simulation mode active - credentials pending).",
        smtp: false
      });
    }
  });

  // Vite development integration or static files delivery
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
