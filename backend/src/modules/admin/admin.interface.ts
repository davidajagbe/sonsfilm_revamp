import type {CourseQueryOptions} from "../course/course.interface";

export interface AdminQueryOptions extends CourseQueryOptions {}

export interface AdminInterface {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role?: "admin" | "superadmin";

}