import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
export default function Step2Password({ form, updateForm, nextStep, prevStep }: any) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState("");
  const [requirements, setRequirements] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  const validatePassword = (password: string) => {
    const newRequirements = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[@$!%*?&]/.test(password),
    };
    setRequirements(newRequirements);

    if (!password.trim()) {
      setError("Vui lòng nhập mật khẩu");
      return false;
    }

    if (!newRequirements.length) {
      setError("Mật khẩu phải có ít nhất 8 ký tự");
      return false;
    }

    if (!newRequirements.uppercase || !newRequirements.lowercase || !newRequirements.number || !newRequirements.special) {
      setError("Mật khẩu phải chứa chữ hoa, chữ thường, số và ký tự đặc biệt");
      return false;
    }

    setError("");
    return true;
  };

  const handleNext = () => {
    if (validatePassword(form.password)) {
      nextStep();
    }
  };

  return (
    <>
    <Pressable onPress={prevStep}>
      <MaterialIcons name="keyboard-backspace" size={30} color="black" />
    </Pressable>
    <View style={styles.container}>
      <Text style={styles.title}>Tạo mật khẩu</Text>
      <TextInput
        placeholder="Nhập mật khẩu"
        secureTextEntry={!passwordVisible}
        style={[styles.input, error && styles.inputError]}
        value={form.password}
        onChangeText={(text) => {
          updateForm("password", text);
          validatePassword(text);
        }}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {form.password.length > 0 && (
        <View style={styles.requirements}>
          <Text style={styles.requirementsTitle}>Yêu cầu mật khẩu:</Text>
          <Text style={[styles.requirement, requirements.length && styles.requirementMet]}>
            {requirements.length ? "✓" : "○"} Ít nhất 8 ký tự
          </Text>
          <Text style={[styles.requirement, requirements.uppercase && styles.requirementMet]}>
            {requirements.uppercase ? "✓" : "○"} Có chữ hoa
          </Text>
          <Text style={[styles.requirement, requirements.lowercase && styles.requirementMet]}>
            {requirements.lowercase ? "✓" : "○"} Có chữ thường
          </Text>
          <Text style={[styles.requirement, requirements.number && styles.requirementMet]}>
            {requirements.number ? "✓" : "○"} Có số
          </Text>
          <Text style={[styles.requirement, requirements.special && styles.requirementMet]}>
            {requirements.special ? "✓" : "○"} Có ký tự đặc biệt (@$!%*?&)
          </Text>
        </View>
      )}

      <TouchableOpacity
        onPress={() => setPasswordVisible(!passwordVisible)}
        style={styles.toggle}
      >
        <Text style={styles.toggleText}>
          {passwordVisible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        </Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <TouchableOpacity style={styles.buttonNext} onPress={handleNext}>
          <Text style={styles.buttonText}>Tiếp tục</Text>
        </TouchableOpacity>
      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { 
    alignItems: "center" ,
    marginTop: 30
  },
  title: { fontSize: 20, fontWeight: "600", marginBottom: 20 },
  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  toggle: { marginBottom: 20 },
  toggleText: { color: "#007bff", fontWeight: "500" },
  row: { flexDirection: "row", justifyContent: "space-between", width: "90%" },
  buttonNext: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 114,
  },
  buttonBack: {
    backgroundColor: "#6c757d",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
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
  requirements: {
    width: "90%",
    marginBottom: 10,
    padding: 10,
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
  },
  requirementsTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
  },
  requirement: {
    fontSize: 12,
    color: "#666",
    marginVertical: 2,
  },
  requirementMet: {
    color: "#28a745",
    fontWeight: "600",
  },
});
