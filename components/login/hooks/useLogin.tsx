import { useRouter } from "next/navigation";
import { tokenService } from "../services/token.service";
import { useLoginMutation } from "../store/login.api";

export const useLogin = () => {
  const [loginMutation, { isLoading: isLoggingIn }] = useLoginMutation();
  const router = useRouter();
  const login = async (email: string, password: string) => {
    // e.preventDefault();
    try {
      const response = await loginMutation({ email, password });
      tokenService.setAccessToken(
        response?.data?.data?.tokens?.accessToken || "",
      );
      router.push("/dashboard");
    } catch (error: any) {
      console.log("error", error);
    }
  };
  return { login, isLoggingIn };
};
