import {
  useAcceptFollow, useCountFollowerByUser, useCountFollowingByUser, useFollowers, useFollowings, usePendingFollows, useRejectFollow, useUnfollowUser
} from '@/hooks/useFollow';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Image, Modal, Pressable, SectionList, StyleSheet, Text, TouchableOpacity, View
} from 'react-native';

import { FollowItem, FollowSection } from '@/type';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FollowInfo() {
  const { id, type, username } = useLocalSearchParams();
  const userId = Number(id);
  const [activeTab, setActiveTab] = useState(type || "followers");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<FollowItem | null>(null);
  const { data: followerCount } = useCountFollowerByUser(userId);
  const { data: followingCount } = useCountFollowingByUser(userId);
  const { data: pendingList } = usePendingFollows(userId);
  const { data: followerList } = useFollowers(userId);
  const { data: followingList } = useFollowings(userId);

  const acceptMutation = useAcceptFollow();
  const rejectMutation = useRejectFollow();
  const unfollowMutation = useUnfollowUser();

  const defaultAvatar = "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg";

  const sections:FollowSection[] = activeTab === "followers"
    ? [
        { title: "Pending requests", data: pendingList || [], type: "pending" },
        { title: "Followers", data: followerList || [], type: "follower" }
      ]
    : [
        { title: "Following", data: followingList || [], type: "following" }
      ];

  const handleDeleteFollower = () => {
    if (!selectedUser) return;

    unfollowMutation.mutate(selectedUser.followId, {
      onSuccess: () => {
        setShowDeleteModal(false);
      }
    });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialIcons name="keyboard-backspace" size={30} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerUser}>{username || "undefined"}</Text>
      </View>
      <View style={styles.groupPage}>
        <TouchableOpacity
          style={[styles.btnPage, activeTab === "followers" && styles.activeTab]}
          onPress={() => setActiveTab("followers")}
        >
          <Text style={styles.textPage}>Followers: {followerCount || 0}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnPage, activeTab === "followings" && styles.activeTab]}
          onPress={() => setActiveTab("followings")}
        >
          <Text style={styles.textPage}>Following: {followingCount || 0}</Text>
        </TouchableOpacity>
      </View>

<SectionList<FollowItem, FollowSection>
  sections={sections}
  keyExtractor={(item) => item.userId.toString()}
  renderItem={({ item, section }) => (
    <View style={styles.userRow}>
    <Pressable
      style={styles.userItem}
      onPress={() =>
        router.push({
          pathname: "/user/[id]",
          params: { id: item.userId.toString() },
        })
      }
    >
      <Image
        source={{ uri: item.avatarUrl || defaultAvatar }}
        style={styles.avatar}
      />
      <View style={{ marginLeft: 12 }}>
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.fullname}>{item.fullName}</Text>
      </View>
    </Pressable>

    {section.type === "pending" && (
      <View style={styles.pendingActions}>
        <TouchableOpacity
          style={styles.acceptBtn}
          onPress={() => acceptMutation.mutate(item.followId)}
        >
          <Text style={styles.acceptText}>Accept</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.rejectBtn}
          onPress={() => rejectMutation.mutate(item.followId)}
        >
          <Text style={styles.rejectText}>Reject</Text>
        </TouchableOpacity>
      </View>
    )}

    {section.type === "follower" && (
      <TouchableOpacity
        onPress={() => {
          setSelectedUser(item);
          setShowDeleteModal(true);
        }}
      >
        <AntDesign name="close" size={22} color="black" />
      </TouchableOpacity>
    )}
  </View>

  )}
  renderSectionFooter={({ section }) => {
    if (section.data.length === 0) {
      if (section.type === "follower") {
        return (
          <View style={{ alignItems: "center", marginVertical: 20 }}>
            <Text style={{ color: "#555" }}>You have no followers yet</Text>
          </View>
        );
      }
      if (section.type === "following") {
        return (
          <View style={{ alignItems: "center", marginVertical: 20 }}>
            <Text style={{ color: "#555" }}>
              You are not following anyone yet
            </Text>
          </View>
        );
      }
    }
    return null;
  }}
/>

      <Modal transparent={true} visible={showDeleteModal} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>
              Bạn có chắc muốn xóa follower này?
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
                onPress={handleDeleteFollower}
              >
                <Text style={{ color: "white" }}>Xác nhận</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    gap: 20,
    padding: 10,
    alignItems: "center",
  },
  headerUser: { fontSize: 22 },
  groupPage: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  btnPage: {
    paddingBottom: 8,
    paddingHorizontal: "10%",
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: { borderBottomColor: "black" },
  textPage: { fontSize: 16, fontWeight: "500" },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 5,
    marginLeft: 15,
    color: "#555",
  },

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 15,
  },

  userItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
    flex: 1,
  },

  avatar: { width: 48, height: 48, borderRadius: 50 },
  username: { fontSize: 16, fontWeight: "600" },
  fullname: { fontSize: 14, color: "#666" },

  pendingActions: {
    flexDirection: "row",
    gap: 6,
    marginRight: 10,
  },
  acceptBtn: {
    backgroundColor: "#4CAF50",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  acceptText: { color: "white", fontWeight: "600" },
  rejectBtn: {
    backgroundColor: "#ccc",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  rejectText: { color: "black", fontWeight: "600" },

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
