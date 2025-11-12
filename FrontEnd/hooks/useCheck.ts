import { checkEmail, checkPhone, checkUsername } from "@/apis/auth.api";
import { useQuery } from "@tanstack/react-query";

export const useCheckEmail = (email: string, isUpdate: boolean) => {
  return useQuery({
    queryKey: ["check-email", email],
    queryFn: () => checkEmail(isUpdate, email),
    enabled: email.length > 0 && email.includes("@"), 
  });
};

export const useCheckUsername = (username: string, isUpdate: boolean) => {
  return useQuery({
    queryKey: ["check-username", username],
    queryFn: () => checkUsername(isUpdate, username),
    enabled: username.length > 0,
  });
};

export const useCheckPhone = (phone: string, isUpdate: boolean) => {
  return useQuery({
    queryKey: ["check-phone", phone],
    queryFn: () => checkPhone(isUpdate, phone),
    enabled: phone.length > 0, 
  });
};
