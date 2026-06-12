import { tokenService } from "@/components/login/services/token.service";
import { API_CONFIG } from "@/config/api-config";
import { BaseQueryFn, fetchBaseQuery } from "@reduxjs/toolkit/query";
import toast from "react-hot-toast";


export const baseQuery = fetchBaseQuery({
    baseUrl:API_CONFIG.BASE_URL,
    prepareHeaders:(headers) => {
        const token = tokenService.getAccessToken();
        if(token){
            headers.set('Authorization', `Bearer ${token}`)
        }
        headers.set('Content-Type', 'application/json')
        return headers;
    },
    credentials:'include',
})

export const baseQueryWithErrorHandling:BaseQueryFn = async (args, api, extraOptions)=>{
    const result =await baseQuery(args, api, extraOptions)
    console.log("args, api, extraOptions", args, api, extraOptions)
    if(result.error){
        const errorData = result.error.data as {message:string};
        const errorMessage = errorData.message || 'Something went wrong';

        if(result.error.status === 401){
            tokenService.removeAccessToken();
            window.location.href = '/auth/login';
        }
        else if(result.error.status !== 404){
            toast.error(errorMessage);
        }
    }

    return result;
}
