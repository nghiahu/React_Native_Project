import { useAllPosts } from "@/hooks/usePost";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const { data: posts, isLoading } = useAllPosts();

  const stories = [
    { id: 1, name: "Your Story", avatar: "https://avatar.iran.liara.run/public/1" },
    { id: 2, name: "karenne", avatar: "https://avatar.iran.liara.run/public/2" },
    { id: 3, name: "zackjohn", avatar: "https://avatar.iran.liara.run/public/3" },
    { id: 4, name: "kieron_d", avatar: "https://avatar.iran.liara.run/public/4" },
  ];
  console.log(posts);
  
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
          <Feather name="send" size={24} color="black" />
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
  return (
    <View style={styles.postContainer}>
      <View style={styles.postHeader}>
        <Image
          source={{ uri: post.user.avatarUrl }}
          style={styles.postAvatar}
        />

        <View style={{ marginLeft: 10 }}>
          <Text style={styles.postUsername}>{post.user.username}</Text>
          <Text style={styles.postLocation}>{post.location}</Text>
        </View>

        <Feather
          name="more-horizontal"
          size={22}
          color="black"
          style={{ marginLeft: "auto" }}
        />
      </View>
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

      <View style={styles.actionRow}>
        <Feather name="heart" size={26} color="black" />
        <Feather name="message-circle" size={26} color="black" />
        <Feather name="send" size={26} color="black" />
        <Feather
          name="bookmark"
          size={26}
          color="black"
          style={{ marginLeft: "auto" }}
        />
      </View>

      <Text style={styles.caption}>
        <Text style={{ fontWeight: "bold" }}>{post.user.username} </Text>
        {post.caption}
      </Text>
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
  },
  caption: {
    paddingHorizontal: 10,
    paddingTop: 4,
    fontSize: 14,
  },
});
