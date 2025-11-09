import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Step1EmailPhone({ form, updateForm, nextStep }: any) {
  const [useEmail, setUseEmail] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Email của bạn là gì?</Text>
      <TextInput
        style={styles.input}
        placeholder={useEmail ? "Nhập email" : "Nhập số điện thoại"}
        keyboardType={useEmail ? "email-address" : "phone-pad"}
        value={useEmail ? form.email : form.phone}
        onChangeText={(text) => updateForm(useEmail ? "email" : "phone", text)}
      />
      <TouchableOpacity style={styles.button} onPress={nextStep}>
        <Text style={styles.buttonText}>Tiếp</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setUseEmail(!useEmail)}>
        <Text style={{ color: "#007bff", marginTop: 10 }}>
          {useEmail ? "Đăng ký bằng số điện thoại" : "Đăng ký bằng email"}
        </Text>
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
