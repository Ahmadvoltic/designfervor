import mongoose from "mongoose";
import { boolean } from "zod";

const ContactSchema = new mongoose.Schema(
  {
    projectType: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    companyName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    ProjectDetails: { type: String, required: true },
    budget: { type: String, required: true },
    newsLetterSub: { type: Boolean, required: false },
  },
  { timestamps: true }
);

export default mongoose.models.Contact ||
  mongoose.model("Contact", ContactSchema);
