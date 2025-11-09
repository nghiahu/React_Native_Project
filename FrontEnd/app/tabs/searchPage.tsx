import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { useSearchUserByName } from '@/hooks/useUser';
import Feather from '@expo/vector-icons/Feather';
import { router } from 'expo-router';
import React, { useState } from "react";
import { FlatList, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function SearchPage() {
  const [search, setSearch] = useState("");
  const { data: searchValue = [] } = useSearchUserByName(search);
  
  
  const images = [
    { uri: "https://picsum.photos/400/400?1" },
    { uri: "https://picsum.photos/400/500?2" },
    { uri: "https://picsum.photos/400/450?3" },
    { uri: "https://picsum.photos/400/600?4" },
    { uri: "https://picsum.photos/400/480?5" },
    { uri: "https://picsum.photos/400/430?6" },
    { uri: "https://picsum.photos/400/520?7" },
    { uri: "https://picsum.photos/400/460?8" },
    { uri: "https://picsum.photos/400/410?9" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBar}>
        <Feather name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          placeholder="Search"
          placeholderTextColor="#888"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      <View style={{paddingBottom:20}}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryContainer}>
        <HStack space="xs" reversed={false} className='h-9'>
          <Box className="flex-row items-center justify-center rounded-md w-20 border border-gray-400">
            <Text className="ml-1">For you</Text>
          </Box>
          <Box className="flex-row items-center justify-center rounded-md w-20 border border-gray-400">
            <Text className="ml-1">Account</Text>
          </Box>
          <Box className={'justify-center items-center rounded-md w-20 border-gray-400 border'}>
            <Text>Reels</Text>
          </Box>
          <Box className={'justify-center items-center rounded-md w-20 border-gray-400 border'}>
            <Text>Audio</Text>
          </Box>
          <Box className={'justify-center items-center rounded-md w-20 border-gray-400 border'}>
            <Text>Tags</Text>
          </Box>
          <Box className={'justify-center items-center rounded-md w-20 border-gray-400 border'}>
            <Text>Places</Text>
          </Box>
        </HStack>
      </ScrollView>
      </View>
      <FlatList
        data={searchValue ?? []}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable style={styles.userItem} onPress={() => router.push({pathname: "/user/[id]", params: { id: item.id.toString() }})}>
            <Image
              source={{ uri: item.avatarUrl || "https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/avatar-trang-4.jpg" }}
              style={styles.avatar}
            />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.username}>{item?.username}</Text>
              <Text style={styles.fullname}>{item.fullname}</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          search.length > 0 ? (
            <Text style={{ padding: 15, color: "#555" }}>
              <Feather name="search" size={16} /> Không có kết quả tìm kiếm
            </Text>
          ) : null
        }
        showsVerticalScrollIndicator={false}
      />


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#eee",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginTop: 10,
    marginHorizontal: 15,
    height: 40,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },

  categoryContainer: {
    marginTop: 12,
    paddingLeft: 10,
  },
  categoryChip: {
    backgroundColor: "#f2f2f2",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryText: {
    color: "#222",
    fontSize: 14,
  },

  image: {
    width: "33.33%",
    aspectRatio: 1,
  },
    userItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#ddd",
  },
  username: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111",
  },
  fullname: {
    fontSize: 14,
    color: "#666",
  },
});
