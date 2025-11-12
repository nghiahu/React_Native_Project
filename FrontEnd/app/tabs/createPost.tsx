import { useCreatePost } from "@/hooks/usePost";
import { uploadToCloudinary } from "@/utils/uploadToCloudinary";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from "react-native";

export default function CreatePost() {
  const [media, setMedia] = useState<any[]>([]);
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("PUBLIC");
  const [errors, setErrors] = useState({ caption: "", media: "" });

  const createPostMutation = useCreatePost(); 

  const pickMedia = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      const selected = result.assets.map((item, index) => ({
        mediaUrl: item.uri,
        mediaType: item.type?.toUpperCase() || "IMAGE",
        position: index,
      }));
      setMedia(selected);
    }
  };
  const [uploading, setUploading] = useState(false);

  const validatePost = () => {
    const newErrors = { caption: "", media: "" };
    let isValid = true;

    if (media.length === 0) {
      newErrors.media = "Vui lòng chọn ít nhất một ảnh hoặc video";
      isValid = false;
    }

    if (caption.length > 2200) {
      newErrors.caption = "Caption không được vượt quá 2200 ký tự";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleShare = async () => {
    if (!validatePost()) {
      return;
    }

    setUploading(true);
    try {
      const uploadedMedia = await Promise.all(
        media.map(async (m, index) => {
          const uploadedUrl = await uploadToCloudinary(m.mediaUrl);
          return {
            mediaUrl: uploadedUrl,
            mediaType: m.mediaType === "VIDEO" ? "VIDEO" : "IMAGE",
            position: index,
          };
        })
      );

      const payload = {
        caption,
        location,
        type,
        media: uploadedMedia,
      };

      createPostMutation.mutate(payload, {
        onSuccess: () => {
          setMedia([]);
          setCaption("");
          setLocation("");
          setType("PUBLIC");
          setUploading(false);
          router.push("/tabs");
        },
        onError: (error: any) => {
          console.log("Create post failed:", error);
          Alert.alert("Lỗi", "Không thể tạo bài viết. Vui lòng thử lại.");
          setUploading(false);
        },
      });
    } catch (error) {
      console.log("Upload failed:", error);
      Alert.alert("Lỗi", "Không thể upload media. Vui lòng thử lại.");
      setUploading(false);
    }
  };

  const handleCancel = () => {
    setMedia([]);
    setCaption("");
    setLocation("");
    setType("PUBLIC");
    router.push("/tabs");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleCancel}>
          <Text style={styles.cancel}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.title}>New Post</Text>
        <TouchableOpacity onPress={handleShare} disabled={uploading}>
          {uploading ? (
            <ActivityIndicator size="small" color="#0095f6" />
          ) : (
            <Text style={styles.share}>Share</Text>
          )}
        </TouchableOpacity>
      </View>

      {media.length > 0 ? (
        <View style={styles.mediaWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
          >
            {media.map((m, index) => (
              <Image
                key={index}
                source={{ uri: m.mediaUrl }}
                style={styles.mediaItem}
              />
            ))}
          </ScrollView>
        </View>
      ) : (
        <TouchableOpacity onPress={pickMedia} style={styles.pickBtn}>
          <Text style={styles.pickText}>Select Photos / Videos</Text>
        </TouchableOpacity>
      )}

      <TextInput
        placeholder="Write a caption..."
        style={[styles.input, errors.caption && styles.inputError]}
        multiline
        value={caption}
        onChangeText={(text) => {
          setCaption(text);
          if (errors.caption) setErrors({ ...errors, caption: "" });
        }}
        maxLength={2200}
      />
      {errors.caption ? <Text style={styles.errorText}>{errors.caption}</Text> : null}
      {caption.length > 0 && (
        <Text style={styles.charCount}>{caption.length}/2200</Text>
      )}
      {errors.media ? <Text style={styles.errorText}>{errors.media}</Text> : null}

      <TextInput
        placeholder="Add location"
        style={styles.input}
        value={location}
        onChangeText={setLocation}
      />

      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Post Visibility:</Text>
        <Picker selectedValue={type} onValueChange={(v) => setType(v)}>
          <Picker.Item label="Public" value="PUBLIC" />
          <Picker.Item label="Friends" value="FRIENDS" />
          <Picker.Item label="Private" value="PRIVATE" />
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  cancel: { fontSize: 16, color: "#777" },
  title: { fontSize: 16, fontWeight: "bold" },
  share: { fontSize: 16, color: "#0095f6", fontWeight: "bold" },

  pickBtn: {
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eee",
    marginHorizontal: 15,
    borderRadius: 10,
  },
  pickText: { fontSize: 14, color: "#555" },

  mediaWrapper: {
    width: "100%",
    height: 350,            
    backgroundColor: "#000",
    marginBottom: 10,
  },
  mediaItem: {
    width: 350,
    height: 350,
    resizeMode: "cover",     
    borderRadius: 10,
    marginRight: 10,
  },

  input: {
    backgroundColor: "#f7f7f7",
    padding: 10,
    marginHorizontal: 15,
    borderRadius: 10,
    marginVertical: 10,
    fontSize: 14,
  },

  pickerContainer: {
    marginHorizontal: 15,
    padding: 10,
    borderRadius: 10,
    backgroundColor: "#f7f7f7",
  },
  label: { fontSize: 14, marginBottom: 5 },
  inputError: {
    borderColor: "#ff3040",
  },
  errorText: {
    color: "#ff3040",
    fontSize: 12,
    marginTop: -8,
    marginBottom: 8,
    marginLeft: 15,
    alignSelf: "flex-start",
  },
  charCount: {
    fontSize: 12,
    color: "#666",
    marginTop: -8,
    marginBottom: 8,
    marginLeft: 15,
    alignSelf: "flex-end",
    marginRight: 15,
  },
});
