import mongoose, { Types } from "mongoose";
import { GenderEnum, IUser, PrivacyAccountEnum, ProviderEnum, RoleEnum } from "../../common/index";

const userSchema = new mongoose.Schema<IUser>({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  age: {
    type: Number,
    required: true
  },
  bio: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: RoleEnum,
    default: RoleEnum.user
  },
  gender: {
    type: Number,
    enum: GenderEnum
  },
  phoneNumber: {
    type: String,
    required: false
  },
  isVerived: {
    type: Boolean,
    default: false
  },
  privacyAccount: {
    type: Number,
    enum: PrivacyAccountEnum,
    default: 0
  },
  provider: {
    type: Number,
    enum: ProviderEnum,
    default: ProviderEnum.system
  },
  profileImage: {
    type: String,
    default: undefined,
  },
  coverImage: {
    type: [String],
    default: undefined,
  },
  followers: {
    type: [Types.ObjectId],
    default: []
  },
  blocked: {
    type: [Types.ObjectId],
    default: []
  },
  followersCount: {
    type: Number,
    default: 0
  }
},
  {
    timestamps: true,
    strict: true,
  }
);

export const userModel = mongoose.model<IUser>("user", userSchema);
