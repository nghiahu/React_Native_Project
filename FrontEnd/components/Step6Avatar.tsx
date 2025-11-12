import { uploadToCloudinary } from "@/utils/uploadToCloudinary";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
  interface Step6AvatarProps {
    form: any;
    updateForm: (key: string, value: any) => void;
    nextStep: () => void;
    prevStep: () => void;
  }
export default function Step6Avatar({ form, updateForm, nextStep, prevStep }: Step6AvatarProps) {
  const [avatarUrl, setAvatarUrl] = useState("");
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) {
      setAvatarUrl(result.assets[0].uri);
      try {
        updateForm("avatar", await uploadToCloudinary(avatarUrl)); 
      } catch (error) {
        console.log("Upload Cloudinary error:", error);
      }
    }
  };

    const handleFinish = async () => {
      nextStep(); 
  };

  return (
    <>
    <Pressable onPress={prevStep}>
      <MaterialIcons name="keyboard-backspace" size={30} color="black" />
    </Pressable>
      <View style={styles.container}>
      <Text style={styles.title}>Chọn ảnh đại diện</Text>
      <Image source={{ uri: form.avatar? form.avatar: "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg" }} style={styles.image} />
      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Chọn ảnh</Text>
      </TouchableOpacity>

        <TouchableOpacity
        style={[styles.button, { backgroundColor: "#28a745" }]}
        onPress={handleFinish}
        >
        <Text style={styles.buttonText}>Hoàn tất</Text>
        </TouchableOpacity>
      </View>
    </>

  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 20 },
  image: { width: 200, height: 200, borderRadius: 150, marginBottom: 20 },
  button: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 12,
    width: "90%",
    alignItems: "center",
    marginVertical: 5,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
