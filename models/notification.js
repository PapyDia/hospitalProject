import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  destinataireId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: "destinataireModel"
  },
  destinataireModel: {
    type: String,
    required: true,
    enum: ["Patient", "Medecin", "Infirmier"],
  },
  date: {
    type: Date,
    default: Date.now,
  },
  message: {
    type: String,
    required: true,
  },
  dateEnvoi: {
    type: Date,
    default: Date.now,
  },
  moyenEnvoi: {
    type: String,
    enum: ["email", "sms"],
    required: true,
  },
});

const Notification = mongoose.model("Notification", notificationSchema);
export default Notification;
