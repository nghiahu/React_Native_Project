import {
  useAddMessageReaction,
  useConversation,
  useMarkMessageAsRead,
  useRemoveMessageReaction,
  useSendMessage,
} from "@/hooks/useMessage";
import { uploadToCloudinary } from "@/utils/uploadToCloudinary";
import Feather from "@expo/vector-icons/Feather";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EMOJI_OPTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];

export default function ChatScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const userIdNum = parseInt(userId || "0");

  const { data: messagesData, isLoading } = useConversation(userIdNum);
  const sendMessageMutation = useSendMessage();
  const addReactionMutation = useAddMessageReaction();
  const removeReactionMutation = useRemoveMessageReaction();
  const markAsReadMutation = useMarkMessageAsRead();

  const [messageText, setMessageText] = useState("");
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState<number | null>(null);
  const flatListRef = useRef<FlatList>(null);

  const messages = messagesData?.data || [];

  useEffect(() => {
    if (messages.length > 0) {
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  }, [messages.length]);

  const handleSendMessage = async () => {
    const trimmed = messageText.trim();
    
    if (!trimmed) {
      return;
    }

    if (trimmed.length > 1000) {
      Alert.alert("Lỗi", "Tin nhắn không được quá 1000 ký tự");
      return;
    }

    sendMessageMutation.mutate(
      {
        receiverId: userIdNum,
        content: trimmed,
      },
      {
        onSuccess: () => {
          setMessageText("");
        },
      }
    );
  };

  const handleSendMedia = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      try {
        const uploadedUrl = await uploadToCloudinary(result.assets[0].uri);
        sendMessageMutation.mutate({
          receiverId: userIdNum,
          mediaUrl: uploadedUrl,
          mediaType: result.assets[0].type === "video" ? "VIDEO" : "IMAGE",
        });
      } catch (error) {
        Alert.alert("Error", "Failed to upload media");
      }
    }
  };

  const handleReaction = (messageId: number, emoji: string) => {
    const message = messages.find((m: any) => m.id === messageId);
    const hasReaction = message?.reactions?.some(
      (r: any) => r.emoji === emoji
    );

    if (hasReaction) {
      removeReactionMutation.mutate(messageId);
    } else {
      addReactionMutation.mutate({ messageId, emoji });
    }
    setShowEmojiPicker(false);
    setSelectedMessageId(null);
  };

  const handleLongPress = (messageId: number) => {
    setSelectedMessageId(messageId);
    setShowEmojiPicker(true);
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const getCurrentUserId = () => {
    if (messages.length > 0) {
      const firstSender = messages[0]?.sender?.id;
      const isSender = messages.some((m: any) => m.sender?.id === firstSender);
      return isSender ? firstSender : messages[0]?.receiver?.id;
    }
    return 0;
  };

  const currentUserId = getCurrentUserId();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {messages[0]?.receiver?.username || messages[0]?.sender?.username || "Chat"}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 100}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            // Current screen chats with userIdNum; any message whose sender.id != userIdNum is from current user
            const isCurrentUser = item.sender?.id !== userIdNum;
            const avatarUri = !isCurrentUser
              ? (item.sender?.avatarUrl || "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg")
              : (item.receiver?.avatarUrl || "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg");
            const displayName = !isCurrentUser
              ? (item.sender?.username || "User")
              : (item.receiver?.username || "You");
            return (
              <View style={[styles.messageRow, isCurrentUser ? styles.rowRight : styles.rowLeft]}>
                {!isCurrentUser && (
                  <Image source={{ uri: avatarUri }} style={styles.avatarSmall} />
                )}
                <TouchableOpacity
                  style={[
                    styles.messageContainer,
                    isCurrentUser ? styles.messageRight : styles.messageLeft,
                  ]}
                  onLongPress={() => handleLongPress(item.id)}
                  activeOpacity={0.8}
                >
                  {!isCurrentUser && <Text style={styles.senderName}>{displayName}</Text>}
                  {item.replyTo && (
                    <View style={styles.replyContainer}>
                      <Text style={styles.replyText}>
                        Replying to: {item.replyTo.content}
                      </Text>
                    </View>
                  )}
                  {item.mediaUrl && (
                    <Image source={{ uri: item.mediaUrl }} style={styles.messageMedia} />
                  )}
                  {item.content && (
                    <Text
                      style={[
                        styles.messageText,
                        isCurrentUser ? styles.messageTextRight : styles.messageTextLeft,
                      ]}
                    >
                      {item.content}
                    </Text>
                  )}
                  {item.reactions && item.reactions.length > 0 && (
                    <View style={styles.reactionsContainer}>
                      {item.reactions.map((reaction: any, index: number) => (
                        <Text key={index} style={styles.reactionEmoji}>
                          {reaction.emoji}
                        </Text>
                      ))}
                    </View>
                  )}
                </TouchableOpacity>
                {isCurrentUser && null}
              </View>
            );
          }}
          contentContainerStyle={styles.messagesList}
        />

        {showEmojiPicker && (
          <View style={styles.emojiPicker}>
            {EMOJI_OPTIONS.map((emoji) => (
              <TouchableOpacity
                key={emoji}
                style={styles.emojiOption}
                onPress={() => selectedMessageId && handleReaction(selectedMessageId, emoji)}
              >
                <Text style={styles.emojiText}>{emoji}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.inputContainer}>
          <TouchableOpacity onPress={handleSendMedia} style={styles.mediaButton}>
            <Feather name="image" size={24} color="#0095f6" />
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="Message..."
            value={messageText}
            onChangeText={setMessageText}
            multiline
            maxLength={1000}
          />
          <TouchableOpacity
            onPress={handleSendMessage}
            disabled={!messageText.trim() || sendMessageMutation.isPending}
          >
            <Feather
              name="send"
              size={24}
              color={messageText.trim() ? "#0095f6" : "#ccc"}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 0.3,
    borderColor: "#ddd",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  messagesList: {
    padding: 15,
  },
  messageContainer: {
    maxWidth: "75%",
    marginBottom: 10,
    padding: 10,
    borderRadius: 12,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 10,
  },
  rowLeft: {
    justifyContent: "flex-start",
  },
  rowRight: {
    justifyContent: "flex-end",
  },
  messageLeft: {
    alignSelf: "flex-start",
    backgroundColor: "#f0f0f0",
  },
  messageRight: {
    alignSelf: "flex-end",
    backgroundColor: "#0095f6",
  },
  senderName: {
    fontSize: 11,
    color: "#666",
    marginBottom: 4,
  },
  messageText: {
    fontSize: 16,
  },
  messageTextLeft: {
    color: "#000",
  },
  messageTextRight: {
    color: "#fff",
  },
  messageMedia: {
    width: 200,
    height: 200,
    borderRadius: 8,
    marginBottom: 5,
  },
  replyContainer: {
    backgroundColor: "rgba(0,0,0,0.1)",
    padding: 5,
    borderRadius: 5,
    marginBottom: 5,
  },
  replyText: {
    fontSize: 12,
    fontStyle: "italic",
  },
  reactionsContainer: {
    flexDirection: "row",
    marginTop: 5,
    gap: 5,
  },
  reactionEmoji: {
    fontSize: 16,
  },
  avatarSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginHorizontal: 6,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 0.3,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  mediaButton: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    maxHeight: 100,
  },
  emojiPicker: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#f5f5f5",
    borderTopWidth: 0.3,
    borderColor: "#ddd",
  },
  emojiOption: {
    padding: 5,
  },
  emojiText: {
    fontSize: 24,
  },
});

