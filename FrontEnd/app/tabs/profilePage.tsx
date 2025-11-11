import { useCountFollower, useCountFollowing } from "@/hooks/useFollow";
import { useProfile } from "@/hooks/useProfile";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { router } from "expo-router";
import React from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfilePage() {
  const { profileQuery } = useProfile();
  const { data: followerCount } = useCountFollower();
  const { data: followingCount } = useCountFollowing();
  const defaultAvatar = "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg";

  if (profileQuery.isLoading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  if (profileQuery.isError) return <Text style={{ marginTop: 40, textAlign: 'center' }}>Lỗi tải dữ liệu</Text>;

  const profile = profileQuery.data.data;
  
  return (
    <SafeAreaView style={{flex:1}}>
          <ScrollView style={styles.container}>
          <View style={styles.header}>
            <FontAwesome name="lock" size={16} color="black" />
            <Text style={styles.username}>{profile.username}</Text>
          </View>

          <View style={styles.profileSection}>
  <Image 
    source={{ uri: profile.avatarUrl || defaultAvatar }} 
    style={styles.avatar} 
  />

          <TouchableOpacity 
            style={styles.infoBox} 
          >
            <Text style={styles.infoNumber}>0</Text>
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
        </ScrollView>
    </SafeAreaView>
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
    justifyContent: "center",
    gap: 8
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
});
