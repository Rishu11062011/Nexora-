import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

type Message = {
  role: 'user' | 'assistant';
  text: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Welcome to Nexora AI! Your personal AI assistant.',
    },
  ]);
  const [input, setInput] = useState('');

  function sendMessage() {
    const text = input.trim();
    if (!text) return;

    setMessages((previous) => [
      ...previous,
      { role: 'user', text },
      {
        role: 'assistant',
        text: 'Your message is saved in this chat. AI model integration is the next step.',
      },
    ]);
    setInput('');
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#090B12' }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View
          style={{
            padding: 20,
            borderBottomWidth: 1,
            borderBottomColor: '#25283A',
          }}
        >
          <Text style={{ color: '#FFFFFF', fontSize: 25, fontWeight: '900' }}>
            NEXORA <Text style={{ color: '#9B8AFF' }}>AI</Text>
          </Text>
          <Text style={{ color: '#9298AA', marginTop: 5, fontSize: 11 }}>
            YOUR PERSONAL AI ASSISTANT
          </Text>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, gap: 12 }}
        >
          {messages.map((message, index) => (
            <View
              key={index}
              style={{
                alignSelf:
                  message.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '90%',
                backgroundColor:
                  message.role === 'user' ? '#30265A' : '#171C2B',
                borderRadius: 15,
                padding: 13,
              }}
            >
              <Text
                style={{
                  color: '#B7A9FF',
                  fontSize: 10,
                  fontWeight: 'bold',
                  marginBottom: 6,
                }}
              >
                {message.role === 'user' ? 'YOU' : 'NEXORA AI'}
              </Text>
              <Text style={{ color: '#F1F1F7', fontSize: 14, lineHeight: 21 }}>
                {message.text}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View
          style={{
            flexDirection: 'row',
            padding: 12,
            gap: 9,
            borderTopWidth: 1,
            borderTopColor: '#25283A',
          }}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask Nexora anything..."
            placeholderTextColor="#777E91"
            multiline
            style={{
              flex: 1,
              color: '#FFFFFF',
              backgroundColor: '#171C2B',
              borderRadius: 13,
              paddingHorizontal: 14,
              paddingVertical: 12,
              maxHeight: 100,
            }}
          />

          <Pressable
            onPress={sendMessage}
            style={{
              backgroundColor: '#7865E8',
              borderRadius: 13,
              width: 49,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' }}>
              ↑
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

