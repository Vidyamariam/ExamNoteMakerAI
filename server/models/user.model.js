import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      unique: true,
      required: true,
    },
    credits: {
      type: Number,
      default: 50,
      min: 0,
    },
    notes: {
      type: [mongoose.Schema.Types.ObjectId],
      default: [],
    },
  },
  { timeStamps: true },
);

const userModel = mongoose.model("UserModel", userSchema);

export default userModel;
