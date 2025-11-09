import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Step2Password({ form, updateForm, nextStep, prevStep }: any) {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tạo mật khẩu</Text>
      <TextInput
        placeholder="Nhập mật khẩu"
        secureTextEntry={!passwordVisible}
        style={styles.input}
        value={form.password}
        onChangeText={(text) => updateForm("password", text)}
      />

      <TouchableOpacity
        onPress={() => setPasswordVisible(!passwordVisible)}
        style={styles.toggle}
      >
        <Text style={styles.toggleText}>
          {passwordVisible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        </Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <TouchableOpacity style={styles.buttonBack} onPress={prevStep}>
          <Text style={styles.buttonText}>Quay lại</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonNext} onPress={nextStep}>
          <Text style={styles.buttonText}>Tiếp tục</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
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
    paddingHorizontal: 20,
  },
  buttonBack: {
    backgroundColor: "#6c757d",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
