import type { Document, Types } from "mongoose";

export enum UserRolesEnum {
	SUPER_ADMIN = "SUPER ADMIN",
	ADMIN = "ADMIN",
	USER = "USER",
	ARTIST = "ARTIST",
}

export enum membershipStatusEnum {
  PENDING= "PENDING",
  ACTIVE= "ACTIVE",
  EXPIRED= "EXPIRED"
}

export interface IUser extends Document {
  _id: Types.ObjectId;
  artistId?: string;
  firstName: string;
  lastName: string;
  userName: string;
  password: string | undefined;
  phone: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
  isVerified: boolean;
  membershipStatus?: membershipStatusEnum
  isDeleted: boolean;
  role: UserRolesEnum
  profilePic?:string;
  passwordVersion?: number;
  dob:Date;
  createdAt?: Date;
  updatedAt?: Date;
  lastPayment?: {
    amount?: number;
    slipUrl?: string;
    status?: string;
    createdAt?: Date;
  }
}

export interface AuthenticatedUser {
  userId: Types.ObjectId;
  _id?: Types.ObjectId;
  role: UserRolesEnum;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
  isVerified: boolean;
  isDeleted: boolean;
  membershipStatus?: membershipStatusEnum
  profilePic?:string;
  passwordVersion?: number;
}

export interface UpdateUserDTO {
  firstName?: string;
  lastName?: string;
  telephone?: string;
  role?: UserRolesEnum;
  phoneNumber?: string;
  isActive?: boolean;
  isVerified?: boolean;
  profilePic?:string;
  [key: string]: any;
}

export interface UserDTO {
  userId?: string;
  userName:string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  passwordVersion?: number;
  isActive: boolean;
  isVerified: boolean;
  role: UserRolesEnum;
  profilePic:string;
  membershipStatus: membershipStatusEnum;
}
