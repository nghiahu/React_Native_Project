import React, { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";

import Step1EmailPhone from "@/components/Step1EmailPhone";
import Step2Password from "@/components/Step2Password";

import Step3FullName from "@/components/Step3FullName";
import Step4Birthday from "@/components/Step4Birthday";
import Step5Username from "@/components/Step5Username";
import Step6Avatar from "@/components/Step6Avatar";
import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";

export default function RegisterScreen() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "",
    phone: "",
    password: "",
    fullName: "",
    birthday: "",
    username: "",
    avatar: "",
  });

  const { registerMutation } = useAuth();

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const updateForm = (key: string, value: any) => {
    setForm({ ...form, [key]: value });
  };

  const handleRegister = async () => {
    const payload = {
      email: form.email || undefined,
      phone: form.phone || undefined,
      password: form.password,
      fullName: form.fullName,
      dateOfBirth: form.birthday,
      userName: form.username,
      avatar: form.avatar,
    };
    console.log(payload);
    
    registerMutation.mutate(payload, {
      onSuccess: () => {
        Alert.alert("Thành công", "Đăng ký tài khoản thành công!");
        router.push("/login")
      },
      
      onError: (error: any) => {
        Alert.alert("Lỗi", error?.response?.data?.message || "Đăng ký thất bại!");
      },
    });
  };

  return (
    <View style={styles.container}>
      {step === 1 && <Step1EmailPhone form={form} updateForm={updateForm} nextStep={nextStep} />}
      {step === 2 && <Step2Password form={form} updateForm={updateForm} nextStep={nextStep} prevStep={prevStep} />}
      {step === 3 && <Step3FullName form={form} updateForm={updateForm} nextStep={nextStep} prevStep={prevStep} />}
      {step === 4 && <Step4Birthday form={form} updateForm={updateForm} nextStep={nextStep} prevStep={prevStep} />}
      {step === 5 && <Step5Username form={form} updateForm={updateForm} nextStep={nextStep} prevStep={prevStep} />}
      {step === 6 && (
          <Step6Avatar
            form={form}
            updateForm={updateForm}
            nextStep={handleRegister} 
            prevStep={prevStep}
          />
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    marginTop: 30
  },
});
