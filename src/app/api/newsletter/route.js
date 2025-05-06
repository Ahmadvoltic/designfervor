import { connect } from "@/components/dbConfig/dbConfig";
import Newsletter from "@/components/models/newsletter";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    await connect(); // Connect to the database
    const subscribers = await Newsletter.find(); // Fetch all messages
    return NextResponse.json({ success: true, subscribers }, { status: 200 });
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

export async function POST(req) {
    try {
        await connect(); // Connect to the database
        const { email } = await req.json(); // Parse request body
    
        // Check if email already exists
        const existingSubscriber = await Newsletter.findOne({ email });
        if (existingSubscriber) {
          return NextResponse.json(
            { success: false, message: "You are already subscribed!" },
            { status: 400 }
          );
        }
    
        const newSubscriber = new Newsletter({ email });
        await newSubscriber.save(); // Save subscriber to database
    
        return NextResponse.json(
          { success: true, message: "Subscribed successfully!", data: newSubscriber },
          { status: 201 }
        );
      } catch (error) {
        console.error("Error subscribing:", error);
        return NextResponse.json(
          { success: false, message: "Server error" },
          { status: 500 }
        );
      }
}
