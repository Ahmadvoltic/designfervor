import mongoose from "mongoose";
import { boolean } from "zod";

const ContactSchema = new mongoose.Schema(
  {
    projectType: { type: String },
    firstName: { type: String },
    lastName: { type: String },
    email: { type: String },
    companyName: { type: String },
    phoneNumber: { type: String },
    projectDetails: { type: String },
    budget: { type: String },
    newsLetterSub: { type: Boolean},
  },
  { timestamps: true }
);

export default mongoose.models.Contact ||
  mongoose.model("Contact", ContactSchema);
