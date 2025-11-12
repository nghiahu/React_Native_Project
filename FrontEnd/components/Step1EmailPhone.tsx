import { checkEmail, checkPhone } from "@/apis/auth.api"; // import API
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from "expo-router";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Step1EmailPhone({ form, updateForm, nextStep }: any) {
  const [useEmail, setUseEmail] = useState(true);
  const [error, setError] = useState("");

  const validateAndNext = async () => {
    const value = useEmail ? form.email : form.phone;

    if (!value.trim()) {
      setError(useEmail ? "Vui lòng nhập email" : "Vui lòng nhập số điện thoại");
      return;
    }

    if (useEmail) {
      const emailRegex = /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/;
      if (!emailRegex.test(value)) {
        setError("Email không hợp lệ");
        return;
      }

      try {
        const res = await checkEmail(false, value); 
        if (!res.data) {
          setError("Email đã được sử dụng");
          return;
        }
      } catch (err) {
        console.log("Error checking email:", err);
        setError("Lỗi kiểm tra email");
        return;
      }

    } else {
      const phoneRegex = /^(0|\+84)[0-9]{9}$/;
      if (!phoneRegex.test(value)) {
        setError("Số điện thoại không hợp lệ (VD: 0123456789 hoặc +84123456789)");
        return;
      }

      try {
        const res = await checkPhone(false, value);
        if (!res.data) {
          setError("Số điện thoại đã được sử dụng");
          return;
        }
      } catch (err) {
        console.log("Error checking phone:", err);
        setError("Lỗi kiểm tra số điện thoại");
        return;
      }
    }

    setError("");
    nextStep();
  };

  return (
    <>
      <Pressable onPress={() => router.push('/login')}>
        <MaterialIcons name="keyboard-backspace" size={30} color="black" />
      </Pressable>
      <View style={styles.container}>
        <Text style={styles.title}>Email của bạn là gì?</Text>
        <TextInput
          style={[styles.input, error && styles.inputError]}
          placeholder={useEmail ? "Nhập email" : "Nhập số điện thoại"}
          keyboardType={useEmail ? "email-address" : "phone-pad"}
          value={useEmail ? form.email : form.phone}
          onChangeText={(text) => {
            updateForm(useEmail ? "email" : "phone", text);
            if (error) setError("");
          }}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <TouchableOpacity style={styles.button} onPress={validateAndNext}>
          <Text style={styles.buttonText}>Tiếp</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setUseEmail(!useEmail)}>
          <Text style={{ color: "#007bff", marginTop: 10 }}>
            {useEmail ? "Đăng ký bằng số điện thoại" : "Đăng ký bằng email"}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}


const styles = StyleSheet.create({
  container: { 
    alignItems: "center",
    marginTop: 30
  },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 20 },
  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 12,
    width: "90%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  inputError: {
    borderColor: "#ff3040",
  },
  errorText: {
    color: "#ff3040",
    fontSize: 12,
    marginTop: -10,
    marginBottom: 10,
    alignSelf: "flex-start",
    marginLeft: "5%",
  },
});
