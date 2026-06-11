
import Cookies from "js-cookie"

class TokenService {
    private readonly KEYS = {
        ACCESS_TOKEN:"accessToken",
        REFRESH_TOKEN:"refreshToken",
        USER_DATA:"userData"
    } as const;

storeAuth( tokens: string): void {

    localStorage.setItem(this.KEYS.ACCESS_TOKEN, tokens);


//       const sameSite =
//   process.env.NEXT_PUBLIC_ENV === 'production'
//     ? "strict" as const
//     : "lax" as const;


//     const cookieOptions = {
//       expires: rememberMe ? 7 : undefined,
//       sameSite:sameSite,
//       secure: (process.env.NEXT_PUBLIC_ENV === 'production'),
//     };
//     cookies.set(this.KEYS.ACCESS_TOKEN, tokens, cookieOptions);
}

 getAccessToken(): string | null {
    return (
      // localStorage.getItem(this.KEYS.ACCESS_TOKEN) ||
      // sessionStorage.getItem(this.KEYS.ACCESS_TOKEN) ||
      Cookies.get(this.KEYS.ACCESS_TOKEN) ||
      null
    );
  }
 setAccessToken(token:string){
    return (
      // localStorage.setItem(this.KEYS.ACCESS_TOKEN,token) 
      // ||
      // sessionStorage.setItem(this.KEYS.ACCESS_TOKEN,token) ||
      Cookies.set(this.KEYS.ACCESS_TOKEN,token)
      //  ||
      // null
    );
  }
 removeAccessToken(){
    return Cookies.remove(this.KEYS.ACCESS_TOKEN);
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }



}

export const tokenService = new TokenService();