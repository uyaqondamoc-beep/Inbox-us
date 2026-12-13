import React, { useState } from 'react';
import  { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet ,Linking} from 'react-native';

const INITIAL_PROFILES = [
  { id: 1, name: 'Secret_Queen', age: 23, town: 'Umtata', bio: 'Shy but fun. Love music 🎵', color: '#FF69B4', emoji: '👑', verified: true },
  { id: 2, name: 'MrMystery', age: 26, town: 'Mthatha', bio: 'Quiet guy, love soccer ⚽', color: '#7B61FF', emoji: '🕶️', verified: true },
  { id: 3, name: 'PinkLover', age: 21, town: 'East London', bio: 'Love chatting late night 🌙', color: '#FF8C00', emoji: '💖', verified: false },
  { id: 4, name: 'Cool_Kay', age: 24, town: 'Umtata', bio: 'Funny, love amapiano 🎶', color: '#00B894', emoji: '😎', verified: true },
  { id: 5, name: 'Sweet_Sihle', age: 22, town: 'Qonce', bio: 'Sweet & loyal ❤️', color: '#E17055', emoji: '🌸', verified: false },
];
  
  

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [nickname, setNickname] = useState('');
  const [town, setTown] = useState('');
  const [age, setAge] = useState('');
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);
  const [selected, setSelected] = useState(null);
  const [chats, setChats] = useState({
    1: [{ from: 'them', text: 'Heyy 😊 Saw you liked my profile' }],
    2: [{ from: 'them', text: 'Yo, whats up?' }],
    3: [{ from: 'them', text: 'Hii, tell me about yourself 💕' }],
  });
  const [msg, setMsg] = useState('');
  const [hasPaid, setHasPaid] = useState(false);

  const sendMsg = () => {
    if (!msg.trim() || !selected) return;
    const id = selected.id;
    const newChats = { ...chats, [id]: [...(chats[id] || []), { from: 'me', text: msg }] };
    setChats(newChats);
    setMsg('');
    setTimeout(() => {
      const replies = ['Haha really? 😂', 'Tell me more 👀', 'I like you already ❤️', 'You seem cool, where you from?', 'Aww thats sweet 🥰'];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      setChats(prev => ({ ...prev, [id]: [...(prev[id] || []), { from: 'them', text: reply }] }));
    }, 1200);
  };

  if (screen === 'welcome') {
    return (
      <View style={styles.center}>
        <Text style={styles.logo}>Inbox Us ❤️</Text>
        <Text style={styles.sub}>We Hide Your Identity</Text>
        <Text style={styles.desc}>Chat, flirt & meet people near you — safely and secretly.</Text>
        <TouchableOpacity style={styles.btn} onPress={() => setScreen('signup')}>
          <Text style={styles.btnText}>Join for R10 Once</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => setScreen('home')}>
  <Text style={styles.btnText}>Browse Profiles First 👀</Text>
</TouchableOpacity>
        <Text style={styles.small}>No real names. No photos needed. Just vibes.</Text>
      </View>
    );
  }

  if (screen === 'signup') {
    return (
      <ScrollView contentContainerStyle={styles.center}>
        <Text style={styles.title}>Create Secret Profile</Text>
        <TextInput style={styles.input} placeholder="Choose Nickname" value={nickname} onChangeText={setNickname} />
        <TextInput style={styles.input} placeholder="Your Town" value={town} onChangeText={setTown} />
        <TextInput style={styles.input} placeholder="Your Age" value={age} onChangeText={setAge} keyboardType="numeric" />
        <TouchableOpacity style={styles.btn} onPress={() => setScreen('pay')}>
          <Text style={styles.btnText}>Continue to Pay R10</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (screen === 'pay') {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Pay R10 Once</Text>
        <Text style={styles.sub}>Hi {nickname || 'friend'} {age} from {town}, pay R10 to unlock all profiles and inbox.</Text>
        <TouchableOpacity style={styles.btn} onPress={()  => Linking.openURL('https://paystack.shop/pay/w5na2ug-q6')}>
          <Text style={styles.btnText}>PAY R10 - Test Button</Text>
        </TouchableOpacity>
        <Text style={styles.small}>Test mode for now. Real payment in Step 3.</Text>
      </View>
    );
  }

  if (screen === 'chat' && selected) {
    const messages = chats[selected.id] || [];
    return (
      <View style={{ flex: 1, backgroundColor: '#FFF5F8' }}>
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setScreen('home')}><Text style={{ fontSize: 22 }}>⬅️</Text></TouchableOpacity>
          <View style={[styles.avatar, { backgroundColor: selected.color }]}><Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 20 }}>{selected.name[0]}</Text></View>
          <View><Text style={{ fontWeight: 'bold', fontSize: 17 }}>{selected.name}, {selected.age}</Text><Text style={{ color: 'green', fontSize: 12 }}>● Online now</Text></View>
        </View>
        <ScrollView style={{ flex: 1, padding: 12 }}>
          {messages.map((m, i) => (
            <View key={i} style={[styles.bubble, m.from === 'me' ? styles.myBubble : styles.theirBubble]}>
              <Text style={{ color: m.from === 'me' ? '#fff' : '#000' }}>{m.text}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={styles.sendRow}>
          <TextInput style={styles.chatInput} placeholder="Type a message..." value={msg} onChangeText={setMsg} />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMsg}><Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text></TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.home}>
      <Text style={styles.title}>Hi {nickname || 'friend'} ❤️</Text>
      <Text style={styles.sub}>People near {town || 'you'}</Text>
      {profiles.length === 0 && <Text style={{ textAlign: 'center', marginTop: 30 }}>No more profiles. Check again later!</Text>}
      {profiles.map((p) => (
        <View key={p.id} style={styles.card}>
          <View style={[styles.avatar, { backgroundColor: p.color }]}><Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 22 }}>{p.name[0]}</Text></View>
          <Text style={styles.name}>{p.name}, {p.age} - {p.town}</Text>
          <Text style={{ color: '#666', textAlign: 'center' }}>{p.bio}</Text>
          <View style={styles.row}>
            <TouchableOpacity style={styles.passBtn} onPress={() => setProfiles(profiles.filter(x => x.id !== p.id))}><Text>✖️ Pass</Text></TouchableOpacity>
            <TouchableOpacity style={styles.inboxBtn}  onPress={() => { if (hasPaid) { setSelected(p); setScreen('chat'); } else { setSelected(p); setScreen('signup'); } }}>}><Text style={{ color: '#fff', fontWeight: 'bold' }}>❤️ Inbox</Text></TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#FFF5F8' },
  logo: { fontSize: 36, fontWeight: 'bold', color: '#FF2E7E' },
  title: { fontSize: 26, fontWeight: 'bold', color: '#FF2E7E', textAlign: 'center', marginBottom: 10 },
  sub: { fontSize: 16, color: '#555', textAlign: 'center', marginBottom: 10 },
  desc: { fontSize: 15, color: '#777', textAlign: 'center', marginBottom: 20 },
  small: { fontSize: 12, color: '#999', textAlign: 'center', marginTop: 12 },
  btn: { backgroundColor: '#FF2E7E', padding: 15, borderRadius: 25, width: '100%', alignItems: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  input: { backgroundColor: '#fff', width: '100%', padding: 14, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#FFD1E3' },
  home: { flex: 1, padding: 15, backgroundColor: '#FFF5F8' },
  card: { backgroundColor: '#fff', padding: 18, borderRadius: 16, marginBottom: 12, alignItems: 'center' },
  avatar: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  name: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  row: { flexDirection: 'row', marginTop: 12, gap: 10 },
  passBtn: { backgroundColor: '#eee', padding: 10, paddingHorizontal: 20, borderRadius: 20 },
  inboxBtn: { backgroundColor: '#FF2E7E', padding: 10, paddingHorizontal: 20, borderRadius: 20 },
  chatHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, backgroundColor: '#fff' },
  bubble: { padding: 10, borderRadius: 14, marginBottom: 8, maxWidth: '80%' },
  myBubble: { backgroundColor: '#FF2E7E', alignSelf: 'flex-end' },
  theirBubble: { backgroundColor: '#fff', alignSelf: 'flex-start' },
  sendRow: { flexDirection: 'row', padding: 10, backgroundColor: '#fff', gap: 8 },
  chatInput: { flex: 1, backgroundColor: '#f1f1f1', padding: 12, borderRadius: 20 },
  sendBtn: { backgroundColor: '#FF2E7E', padding: 12, paddingHorizontal: 18, borderRadius: 20 },
});

