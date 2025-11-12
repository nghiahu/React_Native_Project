import { Picker } from "@react-native-picker/picker";

import { checkEmail, checkPhone, checkUsername } from "@/apis/auth.api";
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

  const user = profileQuery.data?.data || {};
  const defaultAvatar = "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg";

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [website, setWebsite] = useState(user?.website || "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
  const [username, setUserName] = useState(user?.username || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [gender, setGender] = useState(
  user?.gender === true ? "male" :
  user?.gender === false ? "female" :
  "other"
);
  const [errors, setErrors] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    website: "",
    bio: "",
  });

  React.useEffect(() => {
    if (profileQuery.data?.data) {
      const userData = profileQuery.data.data;
      setFullName(userData.fullName || "");
      setBio(userData.bio || "");
      setWebsite(userData.website || "");
      setAvatarUrl(userData.avatarUrl || "");
      setUserName(userData.username || "");
      setEmail(userData.email || "");
      setPhone(userData.phone || "");
      setGender(
        userData.gender === true ? "male" :
        userData.gender === false ? "female" :
        "other"
      );
    }
  }, [profileQuery.data]);

  if (profileQuery.isLoading) return <Text style={{ marginTop: 40 }}>Loading...</Text>;
  
  const validateForm = () => {
    const newErrors = {
      fullName: "",
      username: "",
      email: "",
      phone: "",
      website: "",
      bio: "",
    };
    let isValid = true;

    if (!fullName.trim()) {
      newErrors.fullName = "Vui lòng nhập họ và tên";
      isValid = false;
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = "Họ và tên phải có ít nhất 2 ký tự";
      isValid = false;
    }

    if (!username.trim()) {
      newErrors.username = "Vui lòng nhập tên người dùng";
      isValid = false;
    } else if (username.trim().length < 3) {
      newErrors.username = "Tên người dùng phải có ít nhất 3 ký tự";
      isValid = false;
    } else if (!/^[a-zA-Z0-9._]+$/.test(username.trim())) {
      newErrors.username = "Tên người dùng chỉ được chứa chữ cái, số, dấu chấm và dấu gạch dưới";
      isValid = false;
    }

    if (email && !/^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/.test(email)) {
      newErrors.email = "Email không hợp lệ";
      isValid = false;
    }

    if (phone && !/^(0|\+84)[0-9]{9}$/.test(phone)) {
      newErrors.phone = "Số điện thoại không hợp lệ (VD: 0123456789 hoặc +84123456789)";
      isValid = false;
    }

    if (website && !/^https?:\/\/.+/.test(website)) {
      newErrors.website = "Website phải bắt đầu bằng http:// hoặc https://";
      isValid = false;
    }

    if (bio && bio.length > 150) {
      newErrors.bio = "Bio không được quá 150 ký tự";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const onSave = async () => {
    if (!validateForm()) return;

    try {
      
      const [emailRes, usernameRes, phoneRes] = await Promise.all([
        checkEmail(true, email),
        checkUsername(true, username),
        checkPhone(true, phone),
      ]);

      const newErrors = { ...errors };
      let hasError = false;

      if (!emailRes.data) {
        newErrors.email = "Email đã được sử dụng";
        hasError = true;
      }
      if (!usernameRes.data) {
        newErrors.username = "Username đã được sử dụng";
        hasError = true;
      }
      if (!phoneRes.data) {
        newErrors.phone = "Số điện thoại đã được sử dụng";
        hasError = true;
      }

      setErrors(newErrors);

      if (hasError) return;

      const genderValue = gender === "male" ? true : gender === "female" ? false : null;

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
    } catch (err) {
      console.log("Error checking fields:", err);
    }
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
          <View style={{ width: "80%" }}>
            <TextInput 
              style={[styles.input, errors.fullName && styles.inputError]} 
              value={fullName} 
              onChangeText={(text) => {
                setFullName(text);
                if (errors.fullName) setErrors({ ...errors, fullName: "" });
              }} 
            />
            {errors.fullName ? <Text style={styles.errorText}>{errors.fullName}</Text> : null}
          </View>
        </View>

        <View style={styles.fromInfo}>
          <Text style={styles.label}>Usename</Text>
          <View style={{ width: "80%" }}>
            <TextInput 
              style={[styles.input, errors.username && styles.inputError]} 
              value={username} 
              onChangeText={(text) => {
                setUserName(text);
                if (errors.username) setErrors({ ...errors, username: "" });
              }}
              autoCapitalize="none"
            />
            {errors.username ? <Text style={styles.errorText}>{errors.username}</Text> : null}
          </View>
        </View>

        <View style={styles.fromInfo}>
          <Text style={styles.label}>Website</Text>
          <View style={{ width: "80%" }}>
            <TextInput 
              style={[styles.input, errors.website && styles.inputError]} 
              value={website} 
              onChangeText={(text) => {
                setWebsite(text);
                if (errors.website) setErrors({ ...errors, website: "" });
              }}
              keyboardType="url"
              autoCapitalize="none"
            />
            {errors.website ? <Text style={styles.errorText}>{errors.website}</Text> : null}
          </View>
        </View>

        <View style={styles.fromInfo}>
          <Text style={styles.label}>Bio</Text>
          <View style={{ width: "80%" }}>
            <TextInput 
              style={[styles.input, { height: 80 }, errors.bio && styles.inputError]} 
              value={bio} 
              onChangeText={(text) => {
                setBio(text);
                if (errors.bio) setErrors({ ...errors, bio: "" });
              }} 
              multiline
              maxLength={150}
            />
            {errors.bio ? <Text style={styles.errorText}>{errors.bio}</Text> : null}
            {bio.length > 0 && (
              <Text style={styles.charCount}>{bio.length}/150</Text>
            )}
          </View>
        </View>

        <Text style={{fontSize: 16, fontWeight: "bold", margin: 10}}>Private Infomation</Text>
        <View style={styles.fromInfo}>
          <Text style={styles.label}>Email</Text>
          <View style={{ width: "80%" }}>
            <TextInput 
              style={[styles.input, errors.email && styles.inputError]} 
              value={email} 
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
          </View>
        </View>
        <View style={styles.fromInfo}>
          <Text style={styles.label}>Phone</Text>
          <View style={{ width: "80%" }}>
            <TextInput 
              style={[styles.input, errors.phone && styles.inputError]} 
              value={phone} 
              onChangeText={(text) => {
                setPhone(text);
                if (errors.phone) setErrors({ ...errors, phone: "" });
              }}
              keyboardType="phone-pad"
            />
            {errors.phone ? <Text style={styles.errorText}>{errors.phone}</Text> : null}
          </View>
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
  inputError: {
    borderColor: "#ff3040",
  },
  errorText: {
    color: "#ff3040",
    fontSize: 11,
    marginTop: 4,
  },
  charCount: {
    fontSize: 11,
    color: "#666",
    marginTop: 4,
    alignSelf: "flex-end",
  },
});
