import nodemailer from "nodemailer";

async function handler(request, response) {
  try {
    const { name, email, subject, message } = request.body;

    const transporter = nodemailer.createTransport({
      service: "Gmail",
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Mail option to send confirmation to the user
    const mailOption = {
      from: process.env.DEFAULT_FROM_EMAIL,
      to: email,
      subject: "Thank You for Reaching Out!",
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Thank You</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f9;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                }
                .thank-you-container {
                    text-align: center;
                    background: white;
                    padding: 40px;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
                    width: 100%;
                    max-width: 600px;
                }
                .thank-you-container img {
                    max-width: 200px;
                    margin-bottom: 20px;
                }
                .thank-you-container h1 {
                    color: #f13024;
                    font-size: 26px;
                    margin-bottom: 15px;
                }
                .thank-you-container p {
                    color: #666;
                    line-height: 1.6;
                    font-size: 16px;
                    margin: 10px 0;
                }
                .button {
                    display: inline-block;
                    margin-top: 20px;
                    padding: 12px 25px;
                    font-size: 16px;
                    color: #f13024 !important;
                    border:1px solid #f13024 !important;
                    border: none;
                    border-radius: 5px;
                    text-decoration: none;
                    transition: background-color 0.3s ease;
                }
                .button:hover {
                    background-color: #f13024 ;
                    color:white !important;
                }
            </style>
        </head>
        <body>
            <div class="thank-you-container">
                <h1>Thank You for Reaching Out!</h1>
                <p>Dear <b>${name}</b>,</p>
                <p>i have received your message and reviewing it. I will get back to you shortly.</p>
                <p>Thank you for your patience!</p>
                <a href="https://web.algotradergt.com" class="button">Visit Our Website</a>
                <p>You can also connect to me via LinkedIn , Instagram or Github</p>
            </div>
        </body>
        </html>
      `,
    };

    // Mail option to send details to the reporting email
    const mailOption2 = {
      from: `"Grievance Portal" <${process.env.DEFAULT_FROM_EMAIL}>`,
      to: process.env.REPORTING_EMAIL,
      subject: `New Grievance from ${name} - ${subject}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Contact Details</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f9;
                    margin: 0;
                    padding: 0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                }
                .table-container {
                    text-align: center;
                    background: white;
                    padding: 40px;
                    border-radius: 12px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
                    width: 100%;
                    max-width: 600px;
                }
                .table-container img {
                    max-width: 200px;
                    margin-bottom: 20px;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }
                th, td {
                    padding: 12px 15px;
                    text-align: left;
                }
                th {
                    background-color: #f13024;
                    color: white;
                    font-size: 16px;
                }
                tr:nth-child(even) {
                    background-color: #f2f2f2;
                }
                tr:hover {
                    background-color: #ddd;
                }
                td.label {
                    font-weight: bold;
                    color: #333;
                }
                .header-text {
                    color: #f13024;
                    font-size: 22px;
                    margin-bottom: 15px;
                }
            </style>
        </head>
        <body>
            <div class="table-container">
                <img src="https://api.algotradergt.com/static/images/atgtlogo.png" alt="AlgoTraderGT Logo">
                <div class="header-text">Contact Form Submission Details</div>
                <table>
                    <tr>
                        <th>Label</th>
                        <th>Value</th>
                    </tr>
                    <tr>
                        <td class="label">Name</td>
                        <td>${name}</td>
                    </tr>
                    <tr>
                        <td class="label">Email</td>
                        <td>${email}</td>
                    </tr>
                    <tr>
                        <td class="label">Subject</td>
                        <td>${subject}</td>
                    </tr>
                    <tr>
                        <td class="label">Message</td>
                        <td>${message}</td>
                    </tr>
                </table>
            </div>
        </body>
        </html>
      `,
    };

    // Sending emails
    await transporter.sendMail(mailOption);
    await transporter.sendMail(mailOption2);

    return response.status(200).json({ message: "Email Sent Successfully" });
  } catch (error) {
    return response
      .status(500)
      .json({ message: `${error} Failed to Send Email` });
  }
}

export default handler;
