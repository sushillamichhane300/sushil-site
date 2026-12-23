import mongoose from "mongoose";

const schema = new mongoose.Schema({
  ip: { type: String, unique: true },
  count: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, expires: 3600 },
});

const ContactAttempt: mongoose.Model<any> =
  mongoose.models.ContactAttempt || mongoose.model("ContactAttempt", schema);

export default ContactAttempt;
