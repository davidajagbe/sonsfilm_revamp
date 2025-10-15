import mongoose, { model, Schema } from "mongoose";
import { membershipStatusEnum, UserRolesEnum, type IUser } from "./user.interface";

const UserSchema: Schema<IUser> = new Schema(
  {
    artistId: { type: String, unique: true, sparse: true },
    passwordVersion: { type: Number, default: 0 },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    userName: { type: String, required: true, unique: true },
    email: {
      type: String,
      required: [true, "Please provide an email address"],
      trim: true,
      lowercase: true,
      match: [
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
        "Please provide a valid email address",
      ],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      minlength: [8, "Password must be at least 8 characters long"],
      select: true,
    },
    phoneNumber: {
      type: String,
      required: [true, "Please provide a phone number"],
      match: [
        /^(0)(7|8|9){1}(0|1){1}[0-9]{8}$/,
        "Please enter a valid Nigerian phone number",
      ],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    dob:{type:Date, required:false},
    profilePic: { type: String, default: "https://i.pravatar.cc/300" },
    isDeleted:{ type: Boolean, default: false },
    role: { type: String, enum: Object.values(UserRolesEnum), default: UserRolesEnum.USER },
    membershipStatus: { type: String, enum: Object.values(membershipStatusEnum), default: membershipStatusEnum.PENDING },
    lastPayment: {
      amount: { type: Number },
      slipUrl: { type: String },
      status: { type: String },
      createdAt: { type: Date },
    },
  },
  {
    timestamps: true,
  }
);

const User = model<IUser>("User", UserSchema);
export default User;
