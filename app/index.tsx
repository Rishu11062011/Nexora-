import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { initLlama } from 'llama.rn';

type Message = {
  role: 'user' | 'assistant';
  text: string;
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Welcome to Nexora AI! Load a GGUF model to start chatting.',
    },
  ]);

  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [modelName, setModelName] = useState('No model loaded');
  const [error, setError] = useState('');

  const contextRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      contextRef.current?.release();
    };
  }, []);

  async function chooseModel() {
    setBusy(true);
    setError('');

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled || !result.assets?.length) return;

      const asset = result.assets[0];

      if (!asset.name.toLowerCase().endsWith('.gguf')) {
        throw new Error('Please select a GGUF model file.');
      }

      if (contextRef.current) {
        await contextRef.current.release();
        contextRef.current = null;
      }

      setModelName('Loading model...');

      const context = await initLlama({
        model: asset.uri,
        n_ctx: 2048,
        n_batch: 128,
        n_threads: 4,
        n_gpu_layers: 0,
        use_mlock: false,
        use_mmap: true,
      });

      contextRef.current = context;
      setModelName(asset.name);

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: 'Your AI model is loaded! Ask me something.',
        },
      ]);
    } catch (e: any) {
      setModelName('No model loaded');
      setError(e?.message || 'Could not load the model.');
    } finally {
      setBusy(false);
    }
  }

  async function sendMessage() {
    const question = input.trim();

    if (!question || busy) return;

    if (!contextRef.current) {
      setError('Please load a GGUF model first.');
      return;
    }

    setInput('');
    setError('');
    setMessages((previous) => [
      ...previous,
      { role: 'user', text: question },
    ]);

    setBusy(true);

    try {
      const history = [
        ...messages.slice(-8).map((message) => ({
          role: message.role,
          content: message.text,
        })),
        { role: 'user', content: question },
      ];

      const result = await contextRef.current.chatCompletion({
        messages: [
          {
            role: 'system',
            content: 'You are Nexora AI, a helpful and accurate assistant. Explain clearly and step by step.',
          },
          ...history,
        ],
        n_predict: 256,
        temperature: 0.7,
      });

      const answer =
        result.choices?.[0]?.message?.content ||
        'I could not generate a response.';

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', text: answer },
      ]);
    } catch (e: any) {
      setError(e?.message || 'AI response failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#090B12' }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={{ padding: 18, borderBottomWidth: 1, borderColor: '#25283A' }}>
          <Text style={{ color: 'white', fontSize: 25, fontWeight: '900' }}>
            NEXORA <Text style={{ color: '#9B8AFF' }}>AI</Text>
          </Text>
          <Text style={{ color: '#9298AA', fontSize: 11, marginTop: 4 }}>
            PRIVATE ON-DEVICE INTELLIGENCE
          </Text>
        </View>

        <Pressable
          onPress={chooseModel}
          disabled={busy}
          style={{
            margin: 14,
            padding: 14,
            borderRadius: 13,
            backgroundColor: '#19152D',
            borderWidth: 1,
            borderColor: '#6555A8',
          }}
        >
          <Text style={{ color: '#BFB2FF', fontWeight: 'bold' }}>
            CHOOSE GGUF MODEL
          </Text>
          <Text style={{ color: 'white', marginTop: 5 }}>
            {modelName}
          </Text>
        </Pressable>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 15, gap: 12 }}
        >
          {messages.map((message, index) => (
            <View
              key={index}
              style={{
                alignSelf:
                  message.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '92%',
                padding: 13,
                borderRadius: 15,
                backgroundColor:
                  message.role === 'user' ? '#30265A' : '#171C2B',
              }}
            >
              <Text style={{ color: '#B7A9FF', fontSize: 10, fontWeight: 'bold', marginBottom: 5 }}>
                {message.role === 'user' ? 'YOU' : 'NEXORA AI'}
              </Text>
              <Text style={{ color: '#F1F1F7', fontSize: 14, lineHeight: 21 }}>
                {message.text}
              </Text>
            </View>
          ))}

          {busy && <ActivityIndicator color="#9B8AFF" />}

          {!!error && (
            <Text style={{ color: '#FF8585', fontSize: 12 }}>
              {error}
            </Text>
          )}
        </ScrollView>

        <View style={{ flexDirection: 'row', padding: 12, gap: 8 }}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask Nexora anything..."
            placeholderTextColor="#777E91"
            multiline
            style={{
              flex: 1,
              color: 'white',
              backgroundColor: '#171C2B',
              borderRadius: 13,
              padding: 13,
              maxHeight: 100,
            }}
          />

          <Pressable
            onPress={sendMessage}
            disabled={busy}
            style={{
              width: 50,
              borderRadius: 13,
              backgroundColor: '#7865E8',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: 'white', fontSize: 22 }}>↑</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
