
import Cookies from "js-cookie"

class TokenService {
    private readonly KEYS = {
        ACCESS_TOKEN:"accessToken",
        REFRESH_TOKEN:"refreshToken",
        USER_DATA:"userData"
    } as const;

storeAuth( tokens: string): void {

    localStorage.setItem(this.KEYS.ACCESS_TOKEN, tokens);
}

 getAccessToken(): string | null {
    return (

      Cookies.get(this.KEYS.ACCESS_TOKEN) ||
      null
    );
  }
 setAccessToken(token:string){
    return (
      Cookies.set(this.KEYS.ACCESS_TOKEN,token)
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