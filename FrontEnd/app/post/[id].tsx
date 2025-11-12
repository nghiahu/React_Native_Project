import { useCommentsByPost, useCreateComment } from "@/hooks/useComment";
import { useCheckLiked, useLikeCount, useToggleLike } from "@/hooks/useLike";
import { usePostById } from "@/hooks/usePost";
import Feather from "@expo/vector-icons/Feather";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const postId = parseInt(id || "0");

  const { data: postData, isLoading } = usePostById(postId);
  const post = postData?.data || postData;

  const toggleLikeMutation = useToggleLike();
  const { data: isLikedData } = useCheckLiked(postId);
  const { data: likeCountData } = useLikeCount(postId);
  const { data: commentsData, isLoading: commentsLoading } = useCommentsByPost(postId);
  const createCommentMutation = useCreateComment();

  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");

  const isLiked = isLikedData?.data || false;
  const likeCount = likeCountData?.data || 0;
  const comments = commentsData?.data || [];

  const handleLike = () => {
    toggleLikeMutation.mutate(postId);
  };

  const handleComment = () => {
    const trimmed = commentText.trim();
    
    if (!trimmed) {
      setCommentError("Vui lòng nhập bình luận");
      return;
    }

    if (trimmed.length > 1000) {
      setCommentError("Bình luận không được quá 1000 ký tự");
      return;
    }

    setCommentError("");
    createCommentMutation.mutate(
      {
        postId,
        content: trimmed,
      },
      {
        onSuccess: () => {
          setCommentText("");
          setCommentError("");
        },
      }
    );
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!post) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Post not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post</Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
      >
        <ScrollView style={styles.content}
        contentContainerStyle={{ paddingBottom: 90 }}
        showsVerticalScrollIndicator={false}>
          <View style={styles.postContainer}>
            <View style={styles.postHeader}>
              <Image
                source={{
                  uri: post.user?.avatarUrl || "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg",
                }}
                style={styles.postAvatar}
              />
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.postUsername}>{post.user?.username || "Unknown"}</Text>
                {post.location && <Text style={styles.postLocation}>{post.location}</Text>}
              </View>
            </View>

          {post.media && post.media.length > 0 && (
            <FlatList
              data={post.media}
              horizontal
              pagingEnabled
              keyExtractor={(item) => item.id.toString()}
              showsHorizontalScrollIndicator={false}
              style={styles.postMediaWrapper}
              renderItem={({ item }) => (
                <Image
                  source={{ uri: item.mediaUrl }}
                  style={styles.postImage}
                />
              )}
            />
          )}

            <View style={styles.actionRow}>
              <TouchableOpacity onPress={handleLike}>
                <Feather
                  name={isLiked ? "heart" : "heart"}
                  size={26}
                  color={isLiked ? "#ff3040" : "black"}
                  fill={isLiked ? "#ff3040" : "none"}
                />
              </TouchableOpacity>
              <Feather name="message-circle" size={26} color="black" style={{ marginLeft: 12 }} />
              <Feather name="send" size={26} color="black" style={{ marginLeft: 12 }} />
              <Feather
                name="bookmark"
                size={26}
                color="black"
                style={{ marginLeft: "auto" }}
              />
            </View>

            {likeCount > 0 && <Text style={styles.likes}>{likeCount} likes</Text>}

            <Text style={styles.caption}>
              <Text style={{ fontWeight: "bold" }}>{post.user?.username || "Unknown"} </Text>
              {post.caption}
            </Text>
          </View>

          <View style={styles.commentsSection}>
            <Text style={styles.commentsTitle}>Comments</Text>
            {commentsLoading ? (
              <ActivityIndicator style={{ marginVertical: 20 }} />
            ) : comments.length === 0 ? (
              <Text style={styles.noComments}>No comments yet</Text>
            ) : (
              <FlatList
                data={comments}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <View style={styles.commentItem}>
                    <Image
                      source={{
                        uri: item.user?.avatarUrl || "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg",
                      }}
                      style={styles.commentAvatar}
                    />
                    <View style={styles.commentContent}>
                      <Text style={styles.commentUsername}>{item.user?.username || "Unknown"}</Text>
                      <Text style={styles.commentText}>{item.content}</Text>
                    </View>
                  </View>
                )}
                scrollEnabled={false}
              />
            )}
          </View>
        </ScrollView>

        <View style={styles.commentInputContainer}>
          <View style={{ flex: 1 }}>
            <TextInput
              style={[styles.commentInput, commentError && styles.commentInputError]}
              placeholder="Add a comment..."
              value={commentText}
              onChangeText={(text) => {
                setCommentText(text);
                if (commentError) setCommentError("");
              }}
              multiline
              maxLength={1000}
            />
            {commentError ? (
              <Text style={styles.commentErrorText}>{commentError}</Text>
            ) : null}
            {commentText.length > 0 && (
              <Text style={styles.commentCharCount}>{commentText.length}/1000</Text>
            )}
          </View>
          <TouchableOpacity
            onPress={handleComment}
            disabled={!commentText.trim() || createCommentMutation.isPending}
          >
            <Text
              style={[
                styles.postButton,
                (!commentText.trim() || createCommentMutation.isPending) && styles.postButtonDisabled,
              ]}
            >
              Post
            </Text>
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
  content: {
    flex: 1,
  },
  postContainer: {
    borderBottomWidth: 0.3,
    borderColor: "#ccc",
    paddingBottom: 15,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  postUsername: {
    fontWeight: "bold",
    fontSize: 14,
  },
  postLocation: {
    fontSize: 12,
    color: "#666",
  },
  postMediaWrapper: {
    width: "100%",
    height: 400,
    backgroundColor: "#000",
  },
  postImage: {
    width: 400,
    height: 400,
    resizeMode: "cover",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingTop: 10,
    gap: 12,
  },
  likes: {
    paddingHorizontal: 10,
    paddingTop: 5,
    fontSize: 14,
    fontWeight: "600",
  },
  caption: {
    paddingHorizontal: 10,
    paddingTop: 4,
    fontSize: 14,
  },
  commentsSection: {
    padding: 15,
  },
  commentsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 15,
  },
  noComments: {
    color: "#666",
    textAlign: "center",
    marginVertical: 20,
  },
  commentItem: {
    flexDirection: "row",
    marginBottom: 15,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  commentContent: {
    flex: 1,
  },
  commentUsername: {
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 2,
  },
  commentText: {
    fontSize: 14,
    color: "#333",
  },
  commentInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderTopWidth: 0.5,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    position: "absolute",  
    bottom: 0,               
    left: 0,               
    right: 0,               
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 16,
    marginRight: 10,
    height: 50
  },
  postButton: {
    color: "#0095f6",
    fontWeight: "600",
    fontSize: 14,
  },
  postButtonDisabled: {
    color: "#ccc",
  },
  commentInputError: {
    borderColor: "#ff3040",
  },
  commentErrorText: {
    color: "#ff3040",
    fontSize: 11,
    marginTop: 4,
    marginLeft: 5,
  },
  commentCharCount: {
    fontSize: 11,
    color: "#666",
    marginTop: 4,
    alignSelf: "flex-end",
    marginRight: 5,
  },
});
