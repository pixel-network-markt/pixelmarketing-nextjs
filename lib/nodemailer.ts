import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.example.com",
  port: Number(process.env.SMTP_PORT) || 465,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}) {
  const mailTo = process.env.MAIL_TO || "biuro@pixelmarketing.pl";

  await transporter.sendMail({
    from: `"Pixel Marketing" <${process.env.SMTP_USER || "noreply@pixelmarketing.pl"}>`,
    to: mailTo,
    subject: `Nowa wiadomość od ${data.name}`,
    html: `
      <h2>Nowa wiadomość z formularza kontaktowego</h2>
      <p><strong>Imię:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      ${data.phone ? `<p><strong>Telefon:</strong> ${data.phone}</p>` : ""}
      <p><strong>Wiadomość:</strong></p>
      <p>${data.message.replace(/\n/g, "<br>")}</p>
    `,
    replyTo: data.email,
  });
}

export async function sendAuditEmail(domain: string) {
  const mailTo = process.env.MAIL_TO || "biuro@pixelmarketing.pl";

  await transporter.sendMail({
    from: `"Pixel Marketing" <${process.env.SMTP_USER || "noreply@pixelmarketing.pl"}>`,
    to: mailTo,
    subject: `Nowy audit: ${domain}`,
    html: `
      <h2>Nowe zapytanie o audit strony</h2>
      <p><strong>Domena:</strong> ${domain}</p>
    `,
  });
}
