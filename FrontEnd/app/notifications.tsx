import {
  useMarkAllNotificationsAsRead,
  useMarkNotificationAsRead,
  useNotifications,
} from "@/hooks/useNotification";
import Feather from "@expo/vector-icons/Feather";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotificationsScreen() {
  const { data: notificationsData, isLoading, refetch } = useNotifications();
  const markAsReadMutation = useMarkNotificationAsRead();
  const markAllAsReadMutation = useMarkAllNotificationsAsRead();

  const notifications = notificationsData?.data || [];

  const handleNotificationPress = (notification: any) => {
    if (!notification.isRead) {
      markAsReadMutation.mutate(notification.id);
    }
    switch (notification.type) {
      case "MESSAGE":
        if (notification.actor?.id) {
          router.push({
            pathname: "/chat/[userId]",
            params: { userId: notification.actor.id.toString() },
          });
        }
        break;
      case "FOLLOW":
        if (notification.actor?.id) {
          router.push({
            pathname: "/user/[id]",
            params: { id: notification.actor.id.toString() },
          });
        }
        break;
      case "LIKE":
      case "COMMENT":
      case "REPLY":
        if (notification.post?.id) {
          router.push({
            pathname: "/post/[id]",
            params: { id: notification.post.id.toString() },
          });
        }
        break;
      default:
        break;
    }
  };

  const getNotificationText = (notification: any) => {
    const actorName = notification.actor?.username || "Someone";
    switch (notification.type) {
      case "LIKE":
        return `${actorName} đã thích bài viết của bạn`;
      case "COMMENT":
        return `${actorName} đã bình luận bài viết của bạn`;
      case "REPLY":
        return `${actorName} đã trả lời bình luận của bạn`;
      case "FOLLOW":
        return `${actorName} đã gửi yêu cầu theo dõi bạn`;
      case "MENTION":
        return `${actorName} đã nhắc đến bạn`;
      case "MESSAGE":
        return `${actorName} đã gửi tin nhắn cho bạn`;
      default:
        return "Thông báo mới";
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "LIKE":
        return "heart";
      case "COMMENT":
      case "REPLY":
        return "message-circle";
      case "FOLLOW":
        return "user-plus";
      case "MESSAGE":
        return "send";
      default:
        return "bell";
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} ngày trước`;
    } else if (hours > 0) {
      return `${hours} giờ trước`;
    } else if (minutes > 0) {
      return `${minutes} phút trước`;
    } else {
      return "Vừa xong";
    }
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back-outline" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thông báo</Text>
        {notifications.length > 0 && (
          <TouchableOpacity onPress={() => markAllAsReadMutation.mutate()}>
            <Text style={styles.markAllRead}>Đánh dấu đã đọc</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id.toString()}
        onRefresh={refetch}
        refreshing={isLoading}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.notificationItem,
              !item.isRead && styles.notificationItemUnread,
            ]}
            onPress={() => handleNotificationPress(item)}
          >
            <Image
              source={{
                uri:
                  item.actor?.avatarUrl ||
                  "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg",
              }}
              style={styles.avatar}
            />
            <View style={styles.notificationContent}>
              <View style={styles.notificationHeader}>
                <View style={styles.iconContainer}>
                  <Feather
                    name={getNotificationIcon(item.type) as any}
                    size={18}
                    color="#fff"
                  />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.notificationText}>
                    {getNotificationText(item)}
                  </Text>
                  <Text style={styles.notificationTime}>
                    {formatTime(item.createdAt)}
                  </Text>
                </View>
              </View>
              {item.post?.media && item.post.media.length > 0 && (
                <Image
                  source={{ uri: item.post.media[0].mediaUrl }}
                  style={styles.postPreview}
                />
              )}
            </View>
            {!item.isRead && <View style={styles.unreadDot} />}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Chưa có thông báo nào</Text>
          </View>
        }
      />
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
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  markAllRead: {
    color: "#0095f6",
    fontSize: 14,
    fontWeight: "600",
  },
  notificationItem: {
    flexDirection: "row",
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 0.3,
    borderColor: "#eee",
    backgroundColor: "#fff",
    alignItems: "center",
  },
  notificationItemUnread: {
    backgroundColor: "#f0f8ff",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  notificationHeader: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#0095f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
  },
  notificationText: {
    fontSize: 14,
    color: "#000",
    marginBottom: 4,
    lineHeight: 20,
  },
  notificationTime: {
    fontSize: 12,
    color: "#666",
  },
  postPreview: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginLeft: 10,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#0095f6",
    marginLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 100,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    marginTop: 16,
  },
});

