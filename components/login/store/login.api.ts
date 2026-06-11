import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { tokenService } from "../services/token.service";
import { LoginRequest, LoginResponse } from "@/types/auth.type";


const baseQuery = fetchBaseQuery({
    baseUrl:process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
    prepareHeaders:(headers)=>{
        const token = tokenService.getAccessToken() || "";
        if(token){
            headers.set('Authorization',`Bearer ${token}` );
        }
        return headers;
    },
    credentials:"include"
})

export const loginApi = createApi({
    reducerPath:"loginAPi",
    baseQuery,
    tagTypes:[""],
    endpoints:(builder)=>({
        login:builder.mutation<LoginResponse,LoginRequest>({
            query:(credentials) =>({
                url:'auth/signin',
                method:'POST',
                body:credentials
            })
        })
    })
})


export const {useLoginMutation} = loginApi