import { useProfile } from "@/hooks/useProfile";
import { Image } from "react-native";

export default function TabAvatar({ size, color }: { size: number, color: string }) {
  const { profileQuery } = useProfile();
  const user = profileQuery.data?.data;
  const defaultAvatar = "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg";

  return (
    <Image 
      source={{ uri: user?.avatarUrl || defaultAvatar }} 
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 1,
        borderColor: color
      }}
    />
  );
}
