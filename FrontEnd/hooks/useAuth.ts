import { login, register } from "@/apis/auth.api";
import { RegisterRequest } from "@/type";
import { useMutation } from "@tanstack/react-query";


export const useAuth = () => {
    const loginMutation = useMutation({
        mutationFn: (loginInfo: any) => login(loginInfo),
    });

  const registerMutation = useMutation({
    mutationFn: (registerInfo: RegisterRequest) => register(registerInfo),
  });

  return { loginMutation, registerMutation };
};