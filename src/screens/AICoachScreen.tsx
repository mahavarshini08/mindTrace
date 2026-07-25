import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {AIService} from '../services/mockServices';
import {Card} from '../components/Card';
import {AIMessage} from '../types';

export default function AICoachScreen() {
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    AIService.getInitialMessages().then(setMessages);
  }, []);

  const send = async () => {
    if (!text.trim()) {
      return;
    }
    const userMessage: AIMessage = {id: `${Date.now()}`, role: 'user', text};
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    const reply = await AIService.getReply(text);
    setMessages([...nextMessages, {id: `${Date.now()}-reply`, role: 'assistant', text: reply}]);
    setText('');
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.eyebrow}>AI Coach</Text>
      <Text style={styles.title}>Your calm, supportive focus mentor</Text>
      <ScrollView style={styles.chat} contentContainerStyle={styles.chatContent}>
        {messages.map(message => (
          <View key={message.id} style={message.role === 'user' ? styles.userBubble : styles.assistantBubble}>
            <Text style={message.role === 'user' ? styles.userText : styles.assistantText}>{message.text}</Text>
          </View>
        ))}
      </ScrollView>
      <Card style={styles.composeCard}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Ask about focus, burnout, or productivity"
          placeholderTextColor="#64748B"
          multiline
        />
        <TouchableOpacity style={styles.button} onPress={send}>
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#020617', padding: 20, paddingTop: 28},
  eyebrow: {color: '#6C63FF', fontSize: 12, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase'},
  title: {color: '#F8FAFC', fontSize: 24, fontWeight: '800', marginTop: 6, marginBottom: 14},
  chat: {flex: 1},
  chatContent: {paddingBottom: 16},
  userBubble: {alignSelf: 'flex-end', backgroundColor: '#6C63FF', borderRadius: 18, padding: 12, marginBottom: 10, maxWidth: '80%'},
  assistantBubble: {alignSelf: 'flex-start', backgroundColor: 'rgba(148,163,184,0.18)', borderRadius: 18, padding: 12, marginBottom: 10, maxWidth: '80%'},
  userText: {color: '#F8FAFC'},
  assistantText: {color: '#E2E8F0'},
  composeCard: {marginTop: 10},
  input: {minHeight: 48, color: '#F8FAFC', fontSize: 14},
  button: {marginTop: 12, backgroundColor: '#6C63FF', borderRadius: 999, paddingVertical: 12, alignItems: 'center'},
  buttonText: {color: '#FFF', fontWeight: '700'},
});
