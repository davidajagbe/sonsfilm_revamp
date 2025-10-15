import dayjs from "dayjs";
import { Types } from "mongoose";
import { env } from "../../config/env.config";
import type { AdminQueryOptions } from "../../shared/interfaces/query.interface";
import Course from "../course/Course.model";
import User from "../user/user.model";
import { UserRolesEnum } from "../user/user.interface";
import {UserCourseExtensionRequest}  from "../user/user-request.model";
import { CourseRequestStatus, type IUserCourseRequest } from "../user/user-request.model";
import { mailService } from "../../services/mail.service";
import bcrypt from "bcryptjs";
import { ApiError, ApiSuccess } from "../../utils/responseHandler";
import { paginate } from "../../utils/paginate";
import type { AdminInterface } from "./admin.interface";

export class AdminService {
  /**
   * Get paginated list of all course extension requests
   */
  public async getUsersRequestForCourseExtension(query : AdminQueryOptions) {
    try {
      const {
        page = "1",
        limit = "10",
        sort = "createdAt",
        order = "desc",
        search,
        fields,
        ...filters
      } = query;

      const filterQuery: Record<string, any> = { ...filters };

      if (search && search.trim().length > 0) {
        const rx = new RegExp(search.trim(), "i");
        filterQuery.$or = [
          { reason: rx },
          { status: rx },
        ];
      }

      const selectFields = fields
        ? (fields as string).split(",")
        : ["user", "course", "status", "extensionDays", "reason", "createdAt", "expiredAt"];

      const sortOrder = order === "asc" ? 1 : -1;

      const { documents: requests, pagination } = await paginate<IUserCourseRequest>({
        model: UserCourseExtensionRequest,
        query: filterQuery,
        page: Number(page),
        limit: Number(limit),
        sort: { [sort]: sortOrder },
        populateOptions: [
          { path: "user", select: "firstName lastName email" },
          { path: "course", select: "title" },
        ],
        select: selectFields,
      });

      if (!requests) {
        throw ApiError.internalServerError("Failed to fetch course extension requests");
      }

      return ApiSuccess.ok("Course extension requests fetched successfully", {
        requests,
        pagination,
      });
    } catch (error) {
      throw ApiError.internalServerError(
        (error as Error).message || "Failed to fetch course extension requests"
      );
    }
  }

  /**
   * Handle acceptance of user request for course extension
   */
  public async handleAcceptUserRequestForCourseExtension({
    extensionId,
    extensionDays,
  }: {
    extensionId: string | Types.ObjectId;
    extensionDays: number;
  }) {
    try {
      const extensionRequest = await UserCourseExtensionRequest.findById(extensionId);
      if (!extensionRequest) throw ApiError.notFound("Extension request not found");

      const user = await User.findById(extensionRequest.user);
      if (!user) throw ApiError.notFound("User not found");

      const expiredCourseIndex = user.expiredCourses.findIndex(
        (course) => course.course.toString() === extensionRequest.course.toString()
      );
      if (expiredCourseIndex === -1)
        throw ApiError.badRequest("Course not found in user's expired courses");

      const expiredCourse = user.expiredCourses[expiredCourseIndex];
      if(!expiredCourse){
        throw ApiError.notFound("No expired courses found")
      }
      const currentExpiry = new Date(expiredCourse.expiresAt);
      const newExpiry = new Date(
        currentExpiry.getTime() + extensionDays * 24 * 60 * 60 * 1000
      );

      const newEnrollment = {
        course: new Types.ObjectId(extensionRequest.course),
        expiresAt: newExpiry,
        isAssigned: true,
      };

      user.expiredCourses.splice(expiredCourseIndex, 1);
      user.courseEnrollments.push(newEnrollment);
      await user.save();

      await UserCourseExtensionRequest.findByIdAndUpdate(
        extensionId,
        { status: CourseRequestStatus.APPROVED },
        { new: true }
      );

      const course = await Course.findByIdAndUpdate(extensionRequest.course, {
        $addToSet: { participants: extensionRequest.user },
      });

      await mailService.sendEmailTemplate({
        subject: "Course Extension Request Accepted",
        template: "extension-accepted",
        to: user.email,
        variables: {
          firstName: user.firstName,
          extensionDays,
          courseName: course?.title ?? "your course",
          supportEmail: env.SUPPORT_EMAIL,
          expirationData: dayjs(newExpiry).format("DD-MM-YYYY"),
        },
      });

      return ApiSuccess.ok("Course access extended successfully", {
        newExpirationDate: newExpiry,
        courseId: extensionRequest.course,
        userId: extensionRequest.user,
      });
    } catch (error) {
      throw ApiError.internalServerError(
        (error as Error).message || "Failed to accept course extension request"
      );
    }
  }

  /**
   * Handle rejection of user request for course extension
   */
  public async handleRejectUserRequestForCourseExtension(
    extensionId: string,
    courseTitle: string
  ) {
    try {
      const extensionRequest = await UserCourseExtensionRequest.findById(extensionId);
      if (!extensionRequest) throw ApiError.notFound("Extension request not found");

      const user = await User.findById(extensionRequest.user);
      if (!user) throw ApiError.notFound("User not found");

      const expiredCourseIndex = user.expiredCourses.findIndex(
        (course) => course.course.toString() === extensionRequest.course.toString()
      );
      if (expiredCourseIndex === -1)
        throw ApiError.badRequest("Course not found in user's expired courses");

      await UserCourseExtensionRequest.findByIdAndUpdate(
        extensionId,
        { status: CourseRequestStatus.REJECTED },
        { new: true }
      );

      await mailService.sendEmailTemplate({
        subject: "Course Extension Request Rejected",
        template: "extension-declined",
        to: user.email,
        variables: {
          firstName: user.firstName,
          courseName: courseTitle,
          supportEmail: env.SUPPORT_EMAIL,
        },
      });

      return ApiSuccess.ok("Course extension request rejected successfully");
    } catch (error) {
      throw ApiError.internalServerError(
        (error as Error).message || "Failed to reject course extension request"
      );
    }
  }

  public async createAdmin({
    firstName,
    lastName,
    email,
    password,
  }:AdminInterface) {
    const exists = await User.findOne({email});
    if (exists) {
      throw ApiError.conflict("Admin with email already exists");
    }

    const salt = await bcrypt.genSalt(12);
    const hashed = await bcrypt.hash(password, salt);
    const admin = new User({
      firstName,
      lastName,
      email,
      password: hashed,
      isAdmin: true,
      role: UserRolesEnum.ADMIN,
      status: true,
      isEmailVerified: true,
      isActive: true,
    });

    await admin.save();

    return ApiSuccess.created("Admin account created successfully",admin);
  }
}
