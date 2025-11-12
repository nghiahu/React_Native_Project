import { Drawer, DrawerBackdrop, DrawerBody, DrawerCloseButton, DrawerContent, DrawerFooter, DrawerHeader } from "@/components/ui/drawer";
import { useCountFollower, useCountFollowing } from "@/hooks/useFollow";
import { useCountPostByUser, usePostsByUser } from "@/hooks/usePost";
import { useProfile } from "@/hooks/useProfile";
import { clearTokens } from "@/utils/authStorage";
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from "expo-router";
import React, { useState } from 'react';
import { ActivityIndicator, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function ProfilePage() {
  const { profileQuery } = useProfile();
  const { data: followerCount } = useCountFollower();
  const { data: followingCount } = useCountFollowing();
  const [showDrawer, setShowDrawer] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const defaultAvatar = "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg";
  const profile = profileQuery.data.data;
  const { data: postCount } = useCountPostByUser(profile?.id || 0);
  const { data: postsData, isLoading: isLoadingPosts } = usePostsByUser(profile?.id || 0);
  if (profileQuery.isLoading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  if (profileQuery.isError) return <Text style={{ marginTop: 40, textAlign: 'center' }}>Lỗi tải dữ liệu</Text>;
  const posts = postsData?.data || postsData || [];
  const handleLogut = () => {
    setShowDrawer(false);
    clearTokens();
    router.push("/login")
  }

  return (
    <>
          <SafeAreaView style={{flex:1}}>
          <ScrollView style={styles.container}>
          <View style={styles.header}>
            <View style={{flexDirection :"row", alignItems: "center", gap:5}}>
              <FontAwesome name="lock" size={16} color="black" />
              <Text style={styles.username}>{profile.username}</Text>
            </View>
            <Pressable onPress={() =>setShowDrawer(true)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <FontAwesome6 name="bars" size={24} color="black" />
            </Pressable>
          </View>

          <View style={styles.profileSection}>
  <Image 
    source={{ uri: profile.avatarUrl || defaultAvatar }} 
    style={styles.avatar} 
  />

          <TouchableOpacity 
            style={styles.infoBox} 
          >
            <Text style={styles.infoNumber}>{postCount || 0}</Text>
            <Text>Posts</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.infoBox} 
            onPress={() => router.push({pathname: "/FollowInfo", 
              params: {id: profile.id.toString(),
                      type: "followers",
                       username: profile.username
              }})}
          >
            <Text style={styles.infoNumber}>{followerCount || 0}</Text>
            <Text>Followers</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.infoBox} 
            onPress={() => router.push({pathname: "/FollowInfo", 
              params: {id: profile.id.toString(),
                      type: "followings",
                      username: profile.username
              }})}
          >
            <Text style={styles.infoNumber}>{followingCount || 0}</Text>
            <Text>Following</Text>
          </TouchableOpacity>

        </View>

          <View style={styles.bio}>
            <Text style={styles.bioName}>{profile.fullName}</Text>
            {profile.bio ? <Text>{profile.bio}</Text> : null}
          </View>

        <TouchableOpacity style={styles.editBtn} onPress={() => router.push("/EditProfilePage")}>
          <Text style={{ fontWeight: '600' }}>Edit Profile</Text>
        </TouchableOpacity>

        <View style={styles.postsContainer}>
          <View style={styles.tabsContainer}>
            <View style={[styles.tab, styles.tabActive]}>
              <Ionicons name="grid-outline" size={24} color="black" />
            </View>
            <View style={styles.tab}>
              <Ionicons name="person-outline" size={24} color="black" />
            </View>
          </View>
          {isLoadingPosts ? (
            <ActivityIndicator style={{ marginVertical: 20 }} />
          ) : posts.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Chưa có bài viết nào</Text>
            </View>
          ) : (
            <View style={styles.gridContainer}>
              {posts.map((post: any) => (
                <TouchableOpacity
                  key={post.id}
                  style={styles.gridItem}
                  onPress={() => router.push(`/post/${post.id}`)}
                >
                  <Image
                    source={{
                      uri: post.media && post.media.length > 0 
                        ? post.media[0].mediaUrl 
                        : "https://via.placeholder.com/150"
                    }}
                    style={styles.gridImage}
                    resizeMode="cover"
                  />
                  {post.media && post.media.length > 1 && (
                    <View style={styles.multipleIndicator}>
                      <Ionicons name="layers-outline" size={16} color="white" />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
        </ScrollView>

    </SafeAreaView>
    <Drawer
        isOpen={showDrawer}
        onClose={() => setShowDrawer(false)}
        size="md"
        anchor="right"
        style={{marginTop: 30}}
      >
        <DrawerBackdrop />
        <DrawerContent className="ml-auto w-[100%]">
          <DrawerHeader>

            <DrawerCloseButton>
              <Ionicons name="close" size={24} color="black" />
            </DrawerCloseButton>
          </DrawerHeader>
          <DrawerBody>
              <Pressable style={styles.drawerConten}>
                <Entypo name="back-in-time" size={24} color="black" />
                <Text>Archive</Text>
              </Pressable>
              <Pressable style={styles.drawerConten}>
                <AntDesign name="field-time" size={24} color="black" />
                <Text>Your Archive</Text>
              </Pressable>
              <Pressable style={styles.drawerConten}>
                <Feather name="tag" size={24} color="black" />
                <Text>Nametag</Text>
              </Pressable>
              <Pressable style={styles.drawerConten}>
                <AntDesign name="save" size={24} color="black" />
                <Text>Saved</Text>
              </Pressable>
              <Pressable style={styles.drawerConten}>
                <AntDesign name="bars" size={24} color="black" />
                <Text>Close Frields</Text>
              </Pressable>
              <Pressable style={styles.drawerConten}>
                <AntDesign name="user-add" size={24} color="black" />
                <Text>Discover People</Text>
              </Pressable>
              <Pressable style={styles.drawerConten}>
                <Feather name="settings" size={24} color="black" />
                <Text>Open Settings</Text>
              </Pressable>
            <View style={{marginTop: "100%"}}>
              <Pressable style={styles.drawerConten} onPress={() => setShowDeleteModal(true)}>
                <AntDesign name="logout" size={24} color="black" />
                <Text>Logout</Text>
              </Pressable>
            </View>
          </DrawerBody>
          <DrawerFooter>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <Modal transparent={true} visible={showDeleteModal} animationType="fade">
              <View style={styles.modalOverlay}>
                <View style={styles.modalBox}>
                  <Text style={styles.modalText}>
                    Bạn có chắc muốn đăng xuất không
                  </Text>
      
                  <View style={styles.modalActions}>
                    <TouchableOpacity
                      style={styles.modalBtnCancel}
                      onPress={() => setShowDeleteModal(false)}
                    >
                      <Text>Hủy</Text>
                    </TouchableOpacity>
      
                    <TouchableOpacity
                      style={styles.modalBtnConfirm}
                      onPress={() => handleLogut()}
                    >
                      <Text style={{ color: "white" }}>Xác nhận</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  header: { 
    padding: 15, 
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: "37%",
    gap: 120
  },
  username: { 
    fontSize: 18, 
    fontWeight: 'bold' 
  },

  profileSection: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 20 
  },
  avatar: { 
    width: 85, 
    height: 85, 
    borderRadius: 50, 
    marginRight: 25 
  },
  infoBox: { 
    alignItems: 'center', 
    flex: 1 
  },
  infoNumber: {
     fontSize: 18, 
     fontWeight: '700'
    },

  bio: { 
    paddingHorizontal: 20, 
    marginTop: 5 
  },
  bioName: { 
    fontWeight: '700' 
  },

  editBtn: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingVertical: 7,
    marginHorizontal: 20,
    alignItems: 'center',
    marginTop: 10
  },
  postsContainer: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 10,
  },
  tabsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "transparent",
  },
  tabActive: {
    borderBottomColor: "#000",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 0,
  },
  gridItem: {
    width: "33.33%",
    aspectRatio: 1,
    padding: 1,
    position: "relative",
  },
  gridImage: {
    width: "100%",
    height: "100%",
  },
  multipleIndicator: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 10,
    padding: 2,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
  },
  drawerConten:{
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    height: 40
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "#00000088",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "80%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 12,
  },
  modalText: { fontSize: 16, marginBottom: 20, textAlign: "center" },
  modalActions: { flexDirection: "row", justifyContent: "space-between" },
  modalBtnCancel: {
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 6,
    width: "45%",
    alignItems: "center",
  },
  modalBtnConfirm: {
    padding: 10,
    backgroundColor: "#d9534f",
    borderRadius: 6,
    width: "45%",
    alignItems: "center",
  },
});