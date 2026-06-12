
import { useRouter } from "next/navigation";
import { tokenService } from "../services/token.service";
import { useGetCurrentUserQuery } from "../api/auth.api";
import { useEffect } from "react";
import { User } from "@/types/auth.type";

interface UseAuthReturn {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  logout: () => void;
}


export const useAuth = (): UseAuthReturn => {
    const router = useRouter();
    const token = tokenService.getAccessToken();
     const {data,isLoading,isError} = useGetCurrentUserQuery(undefined,{
        skip:!token
     });
     const user = data?.data || null;
     const isAuthenticated = !!token && !!user;

     useEffect(()=>{
        if(isError || !isLoading && !token){
            tokenService.removeAccessToken();
            router.push('/auth/login');
        }
     },[isError, isLoading, token, router])

     const logout = ()=>{
        tokenService.removeAccessToken();
            router.push('/auth/login');
     }
     return {
        user,
        isLoading,
        isAuthenticated,
        logout
     }
}

export const useRequireAuth = (redirectTo:'/auth/login') =>{
    const {isAuthenticated,isLoading} = useAuth();
    const router = useRouter();
     useEffect(()=>{
        if(!isLoading && !isAuthenticated){
            router.push(redirectTo)
        }
     },[isAuthenticated, isLoading, redirectTo, router])

      return { isAuthenticated, isLoading };
}