import { useAuth } from '@/hooks/useAuth';
import { saveTokens } from '@/utils/authStorage';
import Entypo from '@expo/vector-icons/Entypo';
import { router } from 'expo-router';
import React, { useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  const { loginMutation } = useAuth();

  const [info, setInfo] = useState({ login: "", password: "" });
  const [errors, setErrors] = useState({ login: "", password: "" });
  const [serverError, setServerError] = useState("");

  const validateLogin = () => {
    const newErrors = { login: "", password: "" };
    let isValid = true;

    if (!info.login.trim()) {
      newErrors.login = "Vui lòng nhập email, số điện thoại hoặc username";
      isValid = false;
    }

    if (!info.password.trim()) {
      newErrors.password = "Vui lòng nhập mật khẩu";
      isValid = false;
    } else if (info.password.length < 6) {
      newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = () => {
    if (!validateLogin()) return;

    setServerError(""); // reset lỗi server mỗi lần submit

    loginMutation.mutate(info, {
      onSuccess: async (data) => {
        await saveTokens({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        });
        router.replace("/tabs");
      },
      onError: (error: any) => {
        setServerError(
          error?.response?.data?.message || "Tài khoản hoặc mật khẩu không đúng"
        );
      },
    });
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/Instagram_logo.svg.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <TextInput
        placeholder="Phone number, username or email"
        style={[styles.input, errors.login && styles.inputError]}
        placeholderTextColor="#999"
        value={info.login}
        onChangeText={(text) => {
          setInfo({ ...info, login: text });
          if (errors.login) setErrors({ ...errors, login: "" });
          if (serverError) setServerError("");
        }}
      />
      {errors.login ? <Text style={styles.errorText}>{errors.login}</Text> : null}

      <TextInput
        placeholder="Password"
        style={[styles.input, errors.password && styles.inputError]}
        secureTextEntry
        placeholderTextColor="#999"
        value={info.password}
        onChangeText={(text) => {
          setInfo({ ...info, password: text });
          if (errors.password) setErrors({ ...errors, password: "" });
          if (serverError) setServerError("");
        }}
      />
      {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

      {/* Hiển thị lỗi server dưới input password */}
      {serverError ? <Text style={styles.errorText}>{serverError}</Text> : null}

      <TouchableOpacity style={{ alignSelf: "flex-end" }}>
        <Text style={styles.forgot}>Forgot password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>Log in</Text>
      </TouchableOpacity>

      <View style={{ height: 70 }}>
        <TouchableOpacity style={{ marginTop: 10, flex: 1, flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Entypo name="facebook" size={24} color="#219de4ff" />
          <Text style={styles.fbText}>Log in with Facebook</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.orContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.bottom}>
        <Text style={{ color: "#999" }}>Don’t have an account?</Text>
        <TouchableOpacity onPress={() => router.push('/register')}>
          <Text style={styles.signup}> Sign up.</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: 80,
    paddingHorizontal: 30,
  },
  logo: {
    width: 220,
    height: 90,
    marginBottom: 40,
    marginTop: 50
  },
  input: {
    width: "100%",
    height: 45,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: "#fafafa",
    marginBottom: 12,
  },
  forgot: {
    color: "#0095f6",
    fontSize: 13,
    marginBottom: 20,
  },
  loginButton: {
    width: "100%",
    backgroundColor: "#0095f6",
    paddingVertical: 12,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 20,
  },
  loginText: {
    color: "#fff",
    fontWeight: "bold",
  },
  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginVertical: 10,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ddd",
  },
  orText: {
    marginHorizontal: 10,
    color: "#666",
    fontWeight: "bold",
  },
  fbText: {
    color: "#219de4ff",
    fontWeight: "600",
  },
  bottom: {
    flexDirection: "row",
    position: "absolute",
    bottom: 120,
  },
  signup: {
    color: "#0095f6",
    fontWeight: "600",
  },
  inputError: {
    borderColor: "#ff3040",
  },
  errorText: {
    color: "#ff3040",
    fontSize: 12,
    marginTop: -8,
    marginBottom: 8,
    marginLeft: 10,
    alignSelf: "flex-start",
  },
});
