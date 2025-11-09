import { uploadToCloudinary } from "@/utils/uploadToCloudinary";
import * as ImagePicker from "expo-image-picker";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Step6Avatar({ form, updateForm, nextStep }: any) {
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) {
      updateForm("avatar", result.assets[0].uri);
    }
  };

    const handleFinish = async () => {
    let avatarUrl = form.avatar;
    if (avatarUrl) {
      try {
        const uploadedUrl = await uploadToCloudinary(avatarUrl);
        updateForm("avatar", uploadedUrl); 
      } catch (error) {
        console.log("Upload Cloudinary error:", error);
      }
    }

    nextStep(); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chọn ảnh đại diện</Text>
      {form.avatar && <Image source={{ uri: form.avatar }} style={styles.image} />}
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
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 20 },
  image: { width: 100, height: 100, borderRadius: 50, marginBottom: 20 },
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
