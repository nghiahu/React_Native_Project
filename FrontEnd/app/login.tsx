import { useAuth } from '@/hooks/useAuth';
import { saveTokens } from '@/utils/authStorage';
import Entypo from '@expo/vector-icons/Entypo';
import { router } from 'expo-router';
import React, { useState } from "react";
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";

export default function Login() {
  const { loginMutation } = useAuth();

  const [info, setInfo] = useState({ login: "", password: "" });

  const handleLogin = () => {
      loginMutation.mutate(info, {
        onSuccess: async (data) => {
          await saveTokens({
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
          });
          router.replace("/tabs")
        },
        onError: (error: any) => {
          Alert.alert(
            "Login failed",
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
        style={styles.input}
        placeholderTextColor="#999"
        value={info.login}
        onChangeText={(text) => setInfo({ ...info, login: text })}
      />

      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        placeholderTextColor="#999"
        value={info.password}
        onChangeText={(text) => setInfo({ ...info, password: text })}
      />

      <TouchableOpacity style={{ alignSelf: "flex-end" }}>
        <Text style={styles.forgot}>Forgot password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginText}>Log in</Text>
      </TouchableOpacity>

       <View style={{height: 70}}>
          <TouchableOpacity style={{ marginTop: 10, flex: 1, flexDirection: "row", alignItems: "center", gap: 10}}>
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
});
