import { Picker } from "@react-native-picker/picker";

import { useProfile, useUpdateProfile } from "@/hooks/useProfile";
import { uploadToCloudinary } from "@/utils/uploadToCloudinary";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function EditProfilePage() {
  const { profileQuery } = useProfile();
  const updateMutation = useUpdateProfile();

  const user = profileQuery.data.data;
  const defaultAvatar = "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg";

  const [fullName, setFullName] = useState(user.fullName || "");
  const [bio, setBio] = useState(user.bio || "");
  const [website, setWebsite] = useState(user.website || "");
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || "");
  const [username, setUserName] = useState(user.username || "");
  const [email, setEmail] = useState(user.email || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [gender, setGender] = useState(
  user.gender === true ? "male" :
  user.gender === false ? "female" :
  "other"
);
  if (profileQuery.isLoading) return <Text style={{ marginTop: 40 }}>Loading...</Text>;
  
      const onSave = () => {
      const genderValue =
        gender === "male" ? true :
        gender === "female" ? false :
        null;

      updateMutation.mutate(
        {
          fullName,
          bio,
          website,
          avatarUrl: avatarUrl || "",
          username,
          email,
          phone,
          gender: genderValue
        },
        { onSuccess: () => router.back() }
      );
    };


  return (
    <SafeAreaView style={{flex: 1}}>
        <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Edit Profile</Text>
        <TouchableOpacity onPress={onSave}>
          <Text style={styles.done}>{updateMutation.isPending ? "Saving..." : "Done"}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.avatarSection}>
        <Image source={{ uri: avatarUrl || defaultAvatar }} style={styles.avatar} />
      <TouchableOpacity onPress={async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          quality: 1,
        });

        if (!result.canceled) {
          const localUri = result.assets[0].uri;
          try {
            const url = await uploadToCloudinary(localUri);
            setAvatarUrl(url); 
          } catch (err) {
            console.log("Upload error:", err);
          }
        }
      }}>
        <Text style={styles.changePhoto}>Change Profile Photo</Text>
      </TouchableOpacity>

      </View>

      <View style={styles.form}>
        <View style={styles.fromInfo}>
          <Text style={styles.label}>Name</Text>
          <TextInput style={styles.input} value={fullName} onChangeText={setFullName} />
        </View>

        <View style={styles.fromInfo}>
          <Text style={styles.label}>Usename</Text>
          <TextInput style={styles.input} value={username} onChangeText={setUserName} />
        </View>

        <View style={styles.fromInfo}>
          <Text style={styles.label}>Website</Text>
          <TextInput style={styles.input} value={website} onChangeText={setWebsite} />
        </View>

        <View style={styles.fromInfo}>
          <Text style={styles.label}>Bio</Text>
          <TextInput style={[styles.input, { height: 80 }]} value={bio} onChangeText={setBio} multiline />          
        </View>

        <Text style={{fontSize: 16, fontWeight: "bold", margin: 10}}>Private Infomation</Text>
        <View style={styles.fromInfo}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} value={email} onChangeText={setEmail}/>
        </View>
        <View style={styles.fromInfo}>
          <Text style={styles.label}>Phone</Text>
          <TextInput style={styles.input} value={phone} onChangeText={setPhone}/>
        </View>
      <View style={styles.fromInfogrender}>
        <Text style={styles.label}>Gender</Text>
        <View style={styles.pickerWrapper}>
          <Picker
            selectedValue={gender}
            onValueChange={(value) => setGender(value)}
            style={styles.picker}
            dropdownIconColor="#555"
          >
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
            <Picker.Item label="Other" value="other" />
          </Picker>
        </View>
      </View>

      </View>
    </ScrollView>
    </SafeAreaView>
    
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#ddd"
  },
  cancel: { fontSize: 16 },
  title: { fontSize: 17, fontWeight: "600" },
  done: { fontSize: 16, color: "#0095f6", fontWeight: "600" },

  avatarSection: { alignItems: "center", marginVertical: 25 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  changePhoto: { marginTop: 10, color: "#0095f6", fontWeight: "500" },

  form: { paddingHorizontal: 20 },
  label: { marginTop: 20, fontSize: 14, color: "#333" },
  input: {
    borderBottomWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 6,
    fontSize: 15,
    width: "80%"
  },
  fromInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  fromInfogrender: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  pickerWrapper: {
    borderBottomWidth: 1,
    borderColor: "#ddd",
    width: "80%",
  },
  picker: {
    width: "100%",
    height: 50,
    color: "#000",
  },
});
