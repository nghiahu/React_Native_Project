  import { checkUsername } from "@/apis/auth.api";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useState } from "react";
import {
  KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, TouchableOpacity
} from "react-native";

  interface Step4UsernameProps {
    form: any;
    updateForm: (key: string, value: any) => void;
    nextStep: () => void;
    prevStep: () => void;
  }

  export default function Step5Username({
    form,
    updateForm,
    nextStep,
    prevStep,
  }: Step4UsernameProps) {
    const [username, setUsername] = useState(form.username || "");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const validateUsername = (value: string) => {
      const trimmed = value.trim();
      
      if (!trimmed) {
        setError("Vui lòng nhập tên người dùng");
        return false;
      }

      if (trimmed.length < 3) {
        setError("Tên người dùng phải có ít nhất 3 ký tự");
        return false;
      }

      if (trimmed.length > 30) {
        setError("Tên người dùng không được quá 30 ký tự");
        return false;
      }

      const usernameRegex = /^[a-zA-Z0-9._]+$/;
      if (!usernameRegex.test(trimmed)) {
        setError("Tên người dùng chỉ được chứa chữ cái, số, dấu chấm và dấu gạch dưới");
        return false;
      }

      setError("");
      return true;
    };

    const handleNext = async () => {
      if (!validateUsername(username)) return;

      setLoading(true);
      try {
        const res = await checkUsername(false, username); 
        if (!res.data) {
          setError("Tên người dùng đã được sử dụng");
          setLoading(false);
          return;
        }
        updateForm("username", username.trim());
        nextStep();
      } catch (err) {
        console.log("Error checking username:", err);
        setError("Lỗi kiểm tra tên người dùng");
      } finally {
        setLoading(false);
      }
    };

    const disabled = username.trim().length < 3 || loading;

    return (
      <>
        <Pressable onPress={prevStep}>
          <MaterialIcons name="keyboard-backspace" size={30} color="black" />
        </Pressable>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <Text style={styles.title}>Tên người dùng của bạn là gì?</Text>

          <TextInput
            style={[styles.input, error && styles.inputError]}
            placeholder="Tên người dùng"
            value={username}
            onChangeText={(text) => {
              setUsername(text);
              if (error) setError("");
            }}
            autoCapitalize="none"
          />
          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <TouchableOpacity
            style={[styles.nextButton, { opacity: disabled ? 0.5 : 1 }]}
            onPress={handleNext}
            disabled={disabled}
          >
            <Text style={styles.nextText}>{loading ? "Đang kiểm tra..." : "Tiếp"}</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </>
    );
  }


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#fff",
      marginTop: 20,
      padding: 20,
    },
    backButton: {
      position: "absolute",
      top: 50,
      left: 20,
    },
    backArrow: {
      fontSize: 24,
      color: "#000",
    },
    title: {
      fontSize: 22,
      fontWeight: "bold",
      marginBottom: 20,
    },
    input: {
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: 12,
      padding: 14,
      fontSize: 16,
      marginBottom: 30,
    },
    nextButton: {
      backgroundColor: "#007AFF",
      borderRadius: 25,
      paddingVertical: 14,
      alignItems: "center",
    },
    nextText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "600",
    },
    inputError: {
      borderColor: "#ff3040",
    },
    errorText: {
      color: "#ff3040",
      fontSize: 12,
      marginTop: -20,
      marginBottom: 10,
      alignSelf: "flex-start",
    },
  });
