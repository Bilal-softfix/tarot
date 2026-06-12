import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithErrorHandling } from "@/lib/api/base-query";
import { API_ENDPOINTS } from "@/config/api-config";
import { LoginRequest, User } from "@/types/auth.type";
import { AuthResponse, ForgetPasswordRequest, ResetPasswordRequest, UpdateProfileRequest } from "../types/auth.types";
import { ApiResponse } from "@/types/common.types";


export const authApi  = createApi({
    reducerPath: 'authApi',
    baseQuery:baseQueryWithErrorHandling,
    tagTypes:['User','Profile'],
    endpoints:(builder)=>({

        login:builder.mutation<AuthResponse,LoginRequest>({
            query:(credentials) =>({
                url:API_ENDPOINTS.AUTH.LOGIN,
                method:'POST',
                body:credentials
            }),
            invalidatesTags:['User']
        }),

        getCurrentUser:builder.query<ApiResponse<User>,void>({
            query:() => ({
                url:'auth/me',
                method:'GET'
            }),
            providesTags:['User']
        }),

        changePassword:builder.mutation<ApiResponse<{message:string}>,UpdateProfileRequest>({
            query:(data)=>({
                url:API_ENDPOINTS.AUTH.CHANGE_PASSWORD,
                method:'POST',
                body:data
            }),
        }),
        updateProfile:builder.mutation<ApiResponse<User>,UpdateProfileRequest>({
            query:(data)=>({
                url:API_ENDPOINTS.AUTH.UPDATE_PROFILE,
                method:"POST",
                body:data,
            }),
            invalidatesTags:['User','Profile'],
        }),
        forgotPassword:builder.mutation<ApiResponse<{message:string,otp_sent?:boolean}>,ForgetPasswordRequest>({
            query:(data)=>({
                url:API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
                method:'POST',
                body:data
            })
        }),
        resetPassword:builder.mutation<ApiResponse<{message:string}>, ResetPasswordRequest>({
            query:(data)=>({
                url:API_ENDPOINTS.AUTH.RESET_PASSWORD,
                method:'POST',
                body:data
            })
        })
    }),
})

export const {
  useLoginMutation,
  useGetCurrentUserQuery,
  useChangePasswordMutation,
  useUpdateProfileMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;