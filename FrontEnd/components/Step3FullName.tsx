import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Step3FullName({ form, updateForm, nextStep, prevStep }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tên đầy đủ của bạn</Text>
      <TextInput
        style={styles.input}
        placeholder="Họ và tên"
        value={form.fullName}
        onChangeText={(text) => updateForm("fullName", text)}
      />
      <TouchableOpacity style={styles.button} onPress={nextStep}>
        <Text style={styles.buttonText}>Tiếp</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={prevStep}>
        <Text style={{ color: "#007bff", marginTop: 10 }}>Quay lại</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center" },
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
});
