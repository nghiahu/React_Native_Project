import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import Octicons from '@expo/vector-icons/Octicons';
import { Tabs } from 'expo-router';
import React from 'react';
export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "gray",
        tabBarShowLabel: false,
        headerShown: false
        
    }}>
      <Tabs.Screen name='index' options={{title: "HomePage",
        tabBarIcon: ({color, size}) => {
            return (
              <Octicons name="home" size={size} color={`${color}`} />
            )
        }
      }}/>
      <Tabs.Screen name='searchPage' options={{title: "Tìm kiếm",
                tabBarIcon: ({color, size}) => {
            return (
              <Feather name="search" size={size} color={`${color}`} />
            )
        }
      }} />
      <Tabs.Screen name='createPost' options={{title: "Tạo bài viết mới",
                tabBarIcon: ({color, size}) => {
            return (
              <Octicons name="diff-added" size={size} color={`${color}`} />
            )
        }
      }}/>
      <Tabs.Screen name='likePage' options={{title: "Bài viết yêu thích",
                tabBarIcon: ({color, size, focused}) => {
            return (
              <FontAwesome name={focused ? "heart" : "heart-o"} size={size} color={`${color}`} />
            )
        }
      }}/>
      <Tabs.Screen name='profilePage' options={{title: "Trang cá nhân",
                tabBarIcon: ({color, size}) => {
            return (
              <Ionicons name="person-circle-outline" size={size} color={`${color}`} /> 
            )
        }
      }}/>
    </Tabs>
  )
}
