import { connect } from "@/components/dbConfig/dbConfig";
import Contact from "@/components/models/contact-us";
import Newsletter from "@/components/models/newsletter";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function GET() {
  try {
    await connect(); // Connect to the database
    const messages = await Contact.find(); // Fetch all messages
    return NextResponse.json({ success: true, messages }, { status: 200 });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

export async function POST(req, res) {
  try {
    await connect(); // Connect to the database
    const data = await req.json();
    const {
      projectType,
      firstName,
      lastName,
      email,
      companyName,
      phoneNumber,
      projectDetails,
      budget,
      newsLetterSub,
    } = data; // Parse request body
    console.log("console body:", data);

    // if (!name || !email || !phone || !message) {
    //   return NextResponse.json({ success: false, message: "All fields are required!" }, { status: 400 });
    // }

    if (newsLetterSub) NewLetterSubscription(newsLetterSub);

    const newMessage = new Contact({
      projectType,
      firstName,
      lastName,
      email,
      companyName,
      phoneNumber,
      projectDetails,
      budget,
      newsLetterSub,
    });
    await newMessage.save(); // Save message to database

    // Send Emails
    await sendAdminNotification({
      name: firstName,
      email,
      phone: phoneNumber,
      message: projectDetails,
    });
    await sendUserConfirmation({ email, name: firstName });

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully!",
        data: newMessage,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving message:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

const NewLetterSubscription = async (email) => {
  try {
    // Check if email already exists
    const existingSubscriber = await Newsletter.findOne({ email });
    if (existingSubscriber) {
      return console.error("Already Subscribed! ");
    } else {
      const newSubscriber = new Newsletter({ email });
      await newSubscriber.save();
      console.log("Successfully Subscribed!");
    }
    return;
  } catch (error) {
    console.error("Error subscribing:", error);
    return;
  }
};

// Function to send email notification to Admin
async function sendAdminNotification({ name, email, phone, message }) {
  try {
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS, // Your email password or app password
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Admin's email
      subject: "New Contact Form Submission",
      html: `
       <div style="width: auto padding: 20px; display: flex; justify-content: flex-center; align-items: center; overflow:hidden">
          <div style="width: 100%; max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);margin:0 auto">
            <div style="background-color: #ffffff; width:100%; padding: 20px; display: flex; align-items: center;jusitify-content:center;">
              <img 
                src="https://res.cloudinary.com/dbta5fj2e/image/upload/v1746528589/Logo_mfbwsn.png"
            width="95"
            height="40"
                alt="Design Tingle" 
                style="margin:0 auto"
              />
            </div>
            <div style="text-align:center">
              <p style="color: black; font-size: 18px; font-weight: bold; margin: 0;">New Contact Form Submission</p>
            </div>
            <div style="padding: 20px; color: black; font-size: 14px; text-align: left;">
              <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #007bff; text-decoration: none;">${email}</a></p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Message:</strong> ${message}</p>

            </div>
          </div>
        </div>

      `,
    });

    console.log("Admin notification sent.");
  } catch (error) {
    console.error("Error sending admin email:", error);
  }
}

// Function to send a Thank You email to the User
async function sendUserConfirmation({ email, name }) {
  try {
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS, // Your email password or app password
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Thank You for Contacting Us",
      html: `
        <div style="width: auto padding: 20px; display: flex; justify-content: flex-center; align-items: center; overflow:hidden">
          <div style="width: 100%; max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);margin:0 auto">
            <div style="background-color: #ffffff; width:100%; padding: 20px; display: flex; align-items: center;jusitify-content:center;">
              <img 
                src="https://res.cloudinary.com/dbta5fj2e/image/upload/v1746528589/Logo_mfbwsn.png"
            width="95"
            height="40"
                alt="Design Tingle" 
                style="margin:0 auto"
              />
            </div>
            <div style="text-align:center">
              <p style="color: black; font-size: 18px; font-weight: bold; margin: 0;">Thank You for Reaching Out!</p>
            </div>
            <div style="padding: 20px; color: black; font-size: 14px; text-align: left;">
              <p>Hello ${name},</p>
              <p>Thank you for getting in touch with us! We have received your message and will get back to you as soon as possible. Our team is reviewing your inquiry, and we will do our best to respond within 48 hours.</p>
              <p>If your matter is urgent, feel free to reply to this email or contact us at 
                <a href="https://www.DesignTingle.com/contact-us" style="color: #684FFF; text-decoration: none;">https://www.DesignTingle.com/contact-us</a> 
                or <span style="color: #684FFF;">+1 206 701 6598</span>.
              </p>
              <p>We appreciate your patience and look forward to assisting you!</p>
              <p><strong>Best regards,</strong></p>
              <p>Design Tingle's Team</p>
            </div>
          </div>
        </div>
      `,
    });

    console.log("User confirmation email sent.");
  } catch (error) {
    console.error("Error sending user email:", error);
  }
}
