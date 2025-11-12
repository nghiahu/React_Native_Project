import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
export default function Step3FullName({ form, updateForm, nextStep, prevStep }: any) {
  const [error, setError] = useState("");

  const validateAndNext = () => {
    if (!form.fullName.trim()) {
      setError("Vui lòng nhập họ và tên");
      return;
    }

    if (form.fullName.trim().length < 2) {
      setError("Họ và tên phải có ít nhất 2 ký tự");
      return;
    }

    setError("");
    nextStep();
  };

  return (
    <>
      <Pressable onPress={prevStep}>
      <MaterialIcons name="keyboard-backspace" size={30} color="black" />
    </Pressable>
        <View style={styles.container}>
      <Text style={styles.title}>Tên đầy đủ của bạn</Text>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        placeholder="Họ và tên"
        value={form.fullName}
        onChangeText={(text) => {
          updateForm("fullName", text);
          if (error) setError("");
        }}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <TouchableOpacity style={styles.button} onPress={validateAndNext}>
        <Text style={styles.buttonText}>Tiếp tục</Text>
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
