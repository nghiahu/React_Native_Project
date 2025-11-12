import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import React from 'react';
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  const queryClient = new QueryClient();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}> 
      <GluestackUIProvider mode="light">
        <QueryClientProvider client={queryClient}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name='index'/>
            <Stack.Screen name='(tabs)'/>
            <Stack.Screen name='login'/>
            <Stack.Screen name='register'/>
            <Stack.Screen name='post/[id]'/>
            <Stack.Screen name='messages'/>
            <Stack.Screen name='chat/[userId]'/>
            <Stack.Screen name='notifications'/>
            <Stack.Screen name='(user)'/>
          </Stack>
        </QueryClientProvider>
      </GluestackUIProvider>
    </GestureHandlerRootView>
  )
}
