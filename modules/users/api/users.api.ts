import { baseQueryWithErrorHandling } from "@/lib/api/base-query";
import { createApi } from "@reduxjs/toolkit/query/react";
import { UsersResponse } from "../types/user.types";
import { API_ENDPOINTS } from "@/config/api-config";
import { ApiResponse, User } from "@/types/common.types";

export const usersApi = createApi({
    reducerPath:'usersApi',
   baseQuery:baseQueryWithErrorHandling,
   tagTypes:['Users'],
   endpoints:(builder)=>({

    getUsers:builder.query<UsersResponse,Record<string,unknown>| void>({
        query:(params)=>({
            url:API_ENDPOINTS.USERS.VIEW,
            method:'GET',
            params:params || {}
        }),
        providesTags:['Users'],
    }),
    getUserById:builder.query<ApiResponse<User>, number | string>({
        query:(id)=>({
            url:API_ENDPOINTS.USERS.VIEW_BY_ID(id),
            method:'GET',
        }),
        providesTags: (result, error, id) => [{ type: 'Users', id }],
    }),
    deleteUser:builder.mutation<ApiResponse<{message:string}>,{email:string}>({
        query:(data)=>({
            url:API_ENDPOINTS.USERS.DELETE,
            method:'DELETE',
            body:data
        }),
        invalidatesTags: ['Users'],
    })
   }) 
})

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useDeleteUserMutation,

} = usersApi;