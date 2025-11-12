import { useCommentsByPost } from "@/hooks/useComment";
import { useCheckLiked, useLikeCount, useToggleLike } from "@/hooks/useLike";
import { useUnreadMessageCount } from "@/hooks/useMessage";
import { useUnreadNotificationCount } from "@/hooks/useNotification";
import { usePostsFromFriends } from "@/hooks/usePost";
import Feather from "@expo/vector-icons/Feather";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import React from "react";
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function HomeScreen() {
  const { data: postsData, isLoading } = usePostsFromFriends();
  const posts = Array.isArray(postsData) ? postsData : postsData?.data || [];
  const { data: unreadMessages } = useUnreadMessageCount();
  const { data: unreadNotifications } = useUnreadNotificationCount();
  console.log(postsData);
  
  const stories = [
    { id: 1, name: "Your Story", avatar: "https://avatar.iran.liara.run/public/1" },
    { id: 2, name: "karenne", avatar: "https://avatar.iran.liara.run/public/2" },
    { id: 3, name: "zackjohn", avatar: "https://avatar.iran.liara.run/public/3" },
    { id: 4, name: "kieron_d", avatar: "https://avatar.iran.liara.run/public/4" },
  ];  
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.header}>
        <Feather name="camera" size={24} color="black" />
        <Image
          style={styles.logo}
          source={require("../../assets/images/Instagram_logo.svg.png")}
        />
        <View style={styles.headerRight}>
          <MaterialIcons name="live-tv" size={24} color="black" />
          <TouchableOpacity onPress={() => router.push("/notifications")} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Feather name="bell" size={24} color="black" />
            {unreadNotifications?.data > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadNotifications.data > 9 ? '9+' : unreadNotifications.data}</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/messages")}  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Feather name="send" size={24} color="black" />
            {unreadMessages?.data > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadMessages.data > 9 ? '9+' : unreadMessages.data}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<Stories data={stories} />}
        renderItem={({ item }) => <PostItem post={item} />}
      />
    </View>
  );
}


const Stories = ({ data }: any) => {
  return (
    <FlatList
      data={data}
      horizontal
      keyExtractor={(item) => item.id.toString()}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.storyList}
      renderItem={({ item }) => (
        <View style={styles.storyItem}>
          <View style={styles.storyBorder}>
            <Image source={{ uri: item.avatar }} style={styles.storyAvatar} />
          </View>
          <Text style={styles.storyName}>{item.name}</Text>
        </View>
      )}
    />
  );
};
const PostItem = ({ post }: any) => {
  const toggleLikeMutation = useToggleLike();
  const { data: isLikedData } = useCheckLiked(post.id);
  const { data: likeCountData } = useLikeCount(post.id);
  const { data: commentsData } = useCommentsByPost(post.id);
  
  const isLiked = isLikedData?.data || false;
  const likeCount = likeCountData?.data || 0;
  const commentCount = commentsData?.data?.length || 0;

  const handleLike = () => {
    toggleLikeMutation.mutate(post.id);
  };

  const handleComment = () => {
    router.push({ pathname: "/post/[id]", params: { id: post.id.toString() } });
  };

  return (
    <View style={styles.postContainer}>
      <View style={styles.postHeader}>
        <Image
          source={{ uri: post.user?.avatarUrl || "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg" }}
          style={styles.postAvatar}
        />

        <View style={{ marginLeft: 10 }}>
          <Text style={styles.postUsername}>{post.user?.username}</Text>
          {post.location && <Text style={styles.postLocation}>{post.location}</Text>}
        </View>

        <Feather
          name="more-horizontal"
          size={22}
          color="black"
          style={{ marginLeft: "auto" }}
        />
      </View>
      <FlatList
        data={post.media || []}
        horizontal
        pagingEnabled
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        showsHorizontalScrollIndicator={false}
        style={styles.postMediaWrapper}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item.mediaUrl }} 
            style={styles.postImage}
          />
        )}
      />

      <View style={styles.actionRow}>
        <TouchableOpacity onPress={handleLike}>
          <FontAwesome 
            name={isLiked ? "heart" : "heart-o"} 
            size={26} 
            color={isLiked ? "#ff3040" : "black"} 
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleComment}>
          <Feather name="message-circle" size={26} color="black" />
        </TouchableOpacity>
        <Feather name="send" size={26} color="black" />
        <Feather
          name="bookmark"
          size={26}
          color="black"
          style={{ marginLeft: "auto" }}
        />
      </View>

      {likeCount > 0 && (
        <Text style={styles.likes}>{likeCount} likes</Text>
      )}

      <Text style={styles.caption}>
        <Text style={{ fontWeight: "bold" }}>{post.user?.username || "Unknown"} </Text>
        {post.caption}
      </Text>

      {commentCount > 0 && (
        <TouchableOpacity onPress={handleComment}>
          <Text style={styles.viewComments}>View all {commentCount} comments</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};



const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    height: 90,
    paddingBottom: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 0.3,
    borderColor: "#ddd",
  },
  logo: {
    width: 120,
    height: 50,
    resizeMode: "contain",
    marginLeft: 30
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },

  storyList: {
    paddingVertical: 10,
    paddingLeft: 12,
    borderBottomColor: "#eee",
    borderBottomWidth: 1,
    width: "100%"
  },
  storyItem: {
    marginRight: 14,
    alignItems: "center",
    width: 70,
  },
  storyBorder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    padding: 3,
    borderWidth: 3,
    borderColor: "#ff237a",
    justifyContent: "center",
    alignItems: "center",
  },
  storyAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  storyName: {
    fontSize: 12,
    marginTop: 5,
  },

  postContainer: {
    marginTop: 10,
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
  commentInputContainer: {
    flexDirection: "row",
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: "center",
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    marginRight: 10,
    fontSize: 14,
  },
  postButton: {
    color: "#0095f6",
    fontWeight: "600",
    fontSize: 14,
  },
  postButtonDisabled: {
    color: "#ccc",
  },
  viewComments: {
    paddingHorizontal: 10,
    paddingTop: 4,
    fontSize: 14,
    color: "#666",
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ff3040',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
});
