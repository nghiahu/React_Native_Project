  import { useCheckFollow, useCountFollowerByUser, useCountFollowingByUser, useFollowUser, useUnfollowUser } from "@/hooks/useFollow";
import { useOtherProfile } from "@/hooks/useProfile";
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Modal from "react-native-modal";
import { SafeAreaView } from "react-native-safe-area-context";
  export default function UserProfile() {
    const { id } = useLocalSearchParams();
    const userId = Array.isArray(id) ? id[0] : id;
    const [isModalVisible, setModalVisible] = useState(false);
    const { data: userInfo } = useOtherProfile(Number(userId));
    const { data: followStatus } = useCheckFollow(Number(userId));
    const followMutation = useFollowUser();
    const unfollowMutation = useUnfollowUser();
    const { data: followerCount } = useCountFollowerByUser(Number(userId));
    const { data: followingCount } = useCountFollowingByUser(Number(userId));

    const buttonText =
      followStatus === "PENDING"
        ? "Đã gửi yêu cầu"
        : followStatus === "ACCEPTED"
        ? "Đang theo dõi"
        : "Theo dõi";

    const buttonStyle =
      followStatus === "PENDING"
        ? { backgroundColor: "#6c757d" }
        : followStatus === "ACCEPTED"
        ? { backgroundColor: "#bfbfbf" }
        : { backgroundColor: "#007bff" };
    const openModal = () => setModalVisible(true);
    const closeModal = () => setModalVisible(false);
    return (
      <>
      <SafeAreaView style={styles.container}>
        <View style={styles.username}>
          <View style={styles.leftGroup}>
            <Ionicons onPress={() => router.back()} name="arrow-back-outline" size={24} color="black" />
            <Text style={{ fontSize: 22, fontWeight: 500 }}>
              {userInfo?.data?.username || "undefined"}
            </Text>
          </View>
          <AntDesign name="more" size={22} color="black" />
        </View>

        <View style={styles.group2}>
          <Image
            source={{ uri: userInfo?.data?.avatarUrl || "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg" }}
            style={styles.avatar}
          />

          <View style={styles.group3}>
            <Text style={styles.fullname}>{userInfo?.data?.fullName || "undefined"}</Text>
            <View style={styles.row}>
              <View style={styles.stat}><Text style={styles.statNumber}>0</Text><Text style={styles.statLabel}>Post</Text></View>
              <View style={styles.stat}><Text style={styles.statNumber}>{followerCount || 0}</Text><Text style={styles.statLabel}>Follower</Text></View>
              <View style={styles.stat}><Text style={styles.statNumber}>{followingCount || 0}</Text><Text style={styles.statLabel}>Following</Text></View>
            </View>
          </View>
        </View>

        <View style={styles.bioContainer}>
          {userInfo?.data?.bio && <Text numberOfLines={2} style={styles.bioText}>{userInfo.data.bio}</Text>}
          {userInfo?.data?.website && (
            <View style={styles.websiteRow}>
              <AntDesign name="link" size={16} color="black" />
              <Text numberOfLines={1} style={styles.websiteText}>{userInfo.data.website}</Text>
            </View>
          )}
          <Text style={styles.usernameTag}>@{userInfo?.data?.username || "undefined"}</Text>
        </View>
          
        <TouchableOpacity
          style={[styles.followBtn, buttonStyle]}
          onPress={() => {
            if (!followStatus) {
              followMutation.mutate(Number(userId));
            } else {
              openModal();
            }
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>{buttonText}</Text>
        </TouchableOpacity>
        
        {userInfo?.data?.typeUser === "PRIVATE" && 
        (followStatus === null || followStatus === "PENDING") && (
          <View style={{ flexDirection: "row", marginTop: 20, alignItems: "center", paddingRight: 15}}>
              <View style={{backgroundColor: "#eee", padding: 15, borderRadius: 50, marginRight: 15}}>
                  <Ionicons name="lock-closed-outline" size={30} color="black" />
              </View>
              <View>
                <Text style={{ marginTop: 10, fontSize: 16, fontWeight: "600" }}>
                This is a private account
                </Text>
                <Text style={{ marginTop: 4, fontSize: 14, color: "#555", textAlign: "left", width: 250 }}>
                  Follow this account to see their photos and videos.
                </Text>
              </View>
          </View>
        )}
      </SafeAreaView>

        <Modal
          isVisible={isModalVisible}
          onBackdropPress={closeModal}
          backdropOpacity={0.4}
          animationIn="slideInUp"
          animationOut="slideOutDown"
          style={{ margin: 0, justifyContent: "flex-end" }}
          hardwareAccelerated
          useNativeDriver
          useNativeDriverForBackdrop
        >
        <View style={{ backgroundColor: "#fff", padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>

          {followStatus === "PENDING" && (
            <TouchableOpacity
              style={styles.modalBtn}
              onPress={() => {
                unfollowMutation.mutate(Number(userId));
                closeModal();
              }}
            >
              <Text style={styles.modalBtnText}>Hủy yêu cầu theo dõi</Text>
            </TouchableOpacity>
          )}

          {followStatus === "ACCEPTED" && (
            <>
              <TouchableOpacity
                style={styles.modalBtn}
                onPress={() => {
                  unfollowMutation.mutate(Number(userId));
                  closeModal();
                }}
              >
                <Text style={styles.modalBtnText}>Hủy theo dõi</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalBtn}>
                <Text style={[styles.modalBtnText, { color: "red" }]}>Chặn</Text>
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity style={[styles.modalBtn, { marginTop: 6 }]} onPress={closeModal}>
            <Text style={[styles.modalBtnText, { color: "#007bff" }]}>Đóng</Text>
          </TouchableOpacity>

        </View>
      </Modal>

      </>
    );
  }

  const styles = StyleSheet.create({
    container: { 
      backgroundColor: "#fff",
      flex: 1,
      paddingHorizontal: 20
      },
      username: { 
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 15,
      },

      leftGroup: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: 13, 
      },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: 100,
      alignSelf: "center",
      marginVertical: 15
    },
    fullname: { 
      textAlign: "center",
      fontSize: 16, 
      fontWeight: "500" 
  },
    row: { 
      flexDirection: "row", 
      justifyContent: "space-around",
  },
    stat: { 
      alignItems: "flex-start",
      marginRight: 10
  },
    statNumber: { 
      fontWeight: "700", 
      fontSize: 16 
  },
    statLabel: { 
      fontSize: 13, 
      color: "#444" 
  },
      followBtn: {
      paddingVertical: 10,
      borderRadius: 8,
      marginTop: 10,
      alignItems: "center"
      },

    group2:{
      flexDirection: "row"
    },
    group3:{
      flex: 1,
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-start",
      marginLeft: 20,
      gap: 8 
    },
    bioContainer: {
    alignItems: "flex-start",
    marginTop: 8,
    marginBottom: 10
  },

  bioText: {
    fontSize: 14,
    color: "#222",
    lineHeight: 18,
    width: "90%",
  },

  websiteRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  websiteText: {
    fontSize: 14,
    color: "#black",
    marginLeft: 4,
    width: "70%", 
  },

  usernameTag: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 6,
    color: "#333",
  },
  modalBtn: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  modalBtnText: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: "500",
  },

  });
