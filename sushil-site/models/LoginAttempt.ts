import mongoose from "mongoose";

const schema = new mongoose.Schema({
  ip: { type: String, unique: true },
  count: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, expires: 900 },
});

const LoginAttempt: mongoose.Model<any> =
  mongoose.models.LoginAttempt || mongoose.model("LoginAttempt", schema);

export default LoginAttempt;
