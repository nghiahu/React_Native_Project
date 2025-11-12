import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
interface Step3BirthdayProps {
  form: any;
  updateForm: (key: string, value: any) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export default function Step4Birthday({ form, updateForm, nextStep, prevStep }: Step3BirthdayProps) {
  const [date, setDate] = useState<Date>(form.birthday ? new Date(form.birthday) : new Date());
  const [showPicker, setShowPicker] = useState(false);

  const onChange = (_: any, selectedDate?: Date) => {
    if (selectedDate) {
      setDate(selectedDate);
      updateForm("birthday", selectedDate.toISOString());
    }
    setShowPicker(false);
  };

  const calculateAge = (birthDate: Date) => {
    const diff = Date.now() - birthDate.getTime();
    const ageDate = new Date(diff);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const age = calculateAge(date);

  return (
    <>
    <Pressable onPress={prevStep}>
      <MaterialIcons name="keyboard-backspace" size={30} color="black" />
    </Pressable>
    <View style={styles.container}>
      <Text style={styles.title}>Ngày sinh của bạn là khi nào?</Text>
      <Text style={styles.subtitle}>
        Hãy sử dụng ngày sinh của chính bạn, ngay cả khi tài khoản này dành cho doanh nghiệp,
        thú cưng hay chủ đề khác. Thông tin này sẽ không hiển thị với bất kỳ ai trừ khi bạn chọn chia sẻ.
      </Text>

      <TouchableOpacity style={styles.dateBox} onPress={() => setShowPicker(true)}>
        <Text style={styles.dateText}>
          {date.getDate()} tháng {date.getMonth() + 1}, {date.getFullYear()}
        </Text>
        <Text style={styles.ageText}>{age} tuổi</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onChange}
          maximumDate={new Date()} 
        />
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.nextButton, { opacity: age < 13 ? 0.5 : 1 }]}
          onPress={nextStep}
          disabled={age < 13}
        >
          <Text style={styles.nextText}>Tiếp tục</Text>
        </TouchableOpacity>
      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#fff",
     padding: 20,
     marginTop: 30
    },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 30 },
  dateBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginBottom: 20,
  },
  dateText: { fontSize: 18, fontWeight: "500" },
  ageText: { fontSize: 14, color: "#666", marginTop: 5 },
  buttonContainer: { flexDirection: "row", justifyContent: "space-between" },
  backButton: { padding: 15 },
  backText: { color: "#1a73e8", fontSize: 16 },
  nextButton: {
    backgroundColor: "#1a73e8",
    paddingVertical: 15,
    paddingHorizontal: 110,
    borderRadius: 10,
  },
  nextText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
