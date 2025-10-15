import type { membershipStatusEnum, UserDTO, UserRolesEnum } from "./user.interface";

export class UserDto implements UserDTO {
  id: string;
  firstName: string;
  lastName: string;
  userName:string;
  email: string;
  phoneNumber: string;
  role: UserRolesEnum;
  passwordVersion?: number;
  profilePic:string;
  membershipStatus: membershipStatusEnum;
  isActive: boolean;
  isVerified: boolean;

  constructor(user: any) {
    this.id = user._id;
    this.firstName = user.firstName;
    this.lastName = user.lastName;
    this.email = user.email;
    this.phoneNumber = user.phoneNumber;
    this.userName = user.role;
    this.role = user.role;
    this.passwordVersion = user.passwordVersion;
    this.profilePic = user.profilePic;
    this.membershipStatus = user.membershipStatus;
    this.isVerified = user.isVerified;
    this.isActive = user.isActive;
  }
}

export default UserDto;