import { User } from "@/types/auth.type";
import { Gender } from "@/types/common.types";

export interface AuthResponse {
    success:boolean;
    message:string;
    data:{
        user:User;
        tokens:{
            accessToken:string;
            refreshToken?:string;
        }
    }
}

export interface LoginRequest{
    email:string;
    password:string;
    rememberMe?:boolean
}

export interface ChangePassword{
    oldPassword:string;
    newPassword:string
}

export interface UpdateProfileRequest{
    full_name:string;
    phone:number;
    gender?:Gender
}

export interface ForgetPasswordRequest{
    email:string;
}

export interface ResetPasswordRequest{
    email:string;
    confirmation_code:string;
    newPassword:string;
}

export interface PasswordValidation{
    minLength:boolean;
    upperCase:boolean;
    lowerCase:boolean;
    specialChar:boolean;
    number:boolean;
}