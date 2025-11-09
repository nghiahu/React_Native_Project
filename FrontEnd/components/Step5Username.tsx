import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity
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

  const handleNext = () => {
    updateForm("username", username.trim());
    nextStep();
  };

  const disabled = username.trim().length < 3;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableOpacity onPress={prevStep} style={styles.backButton}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Tên người dùng của bạn là gì?</Text>

      <TextInput
        style={styles.input}
        placeholder="Tên người dùng"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TouchableOpacity
        style={[styles.nextButton, { opacity: disabled ? 0.5 : 1 }]}
        onPress={handleNext}
        disabled={disabled}
      >
        <Text style={styles.nextText}>Tiếp</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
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
});
