



import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Share, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import allData from '../constants/data.json';

export default function HomeScreen() {
  const router = useRouter();
  
  // সেফটি চেক: ডাটা না থাকলে অ্যাপ ক্রাশ করবে না
  const allQuotes = useMemo(() => [
    ...(allData?.captions || []),
    ...(allData?.sera100 || []),
    ...(allData?.valentine || [])
  ], []);

  const [idx, setIdx] = useState(0);

  const nextQuote = () => setIdx((prev) => (prev + 1) % allQuotes.length);
  const prevQuote = () => setIdx((prev) => (prev - 1 + allQuotes.length) % allQuotes.length);

  const onShare = async () => {
    try {
      await Share.share({ message: allQuotes[idx]?.text || "" });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.quoteCard}>
        <Text style={styles.cardHeader}>আজকের উক্তি</Text>
        
        <View style={styles.contentWrapper}>
          <Pressable 
            onPress={prevQuote} 
            style={styles.arrow}
            hitSlop={20} 
          >
            <Ionicons name="chevron-back" size={28} color="#FF5722" />
          </Pressable>

          <View style={styles.textContainer}>
            <ScrollView contentContainerStyle={styles.textScrollContent} centerContent={true}>
               <Text style={styles.qText}>"{allQuotes[idx]?.text || 'লোড হচ্ছে...'}"</Text>
               <Text style={styles.author}>- সংগৃহীত</Text>
            </ScrollView>
          </View>

          <Pressable 
            onPress={nextQuote} 
            style={styles.arrow}
            hitSlop={20}
          >
            <Ionicons name="chevron-forward" size={28} color="#FF5722" />
          </Pressable>
        </View>
        
        <Pressable style={styles.share} onPress={onShare}>
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>শেয়ার করুন</Text>
        </Pressable>
      </View>

      <View style={styles.menuContainer}>
        <MenuBtn title="ফেসবুক ক্যাপশন" color="#3F51B5" onPress={() => router.push('/captions')} />
        <MenuBtn title="সেরা ১০০ উক্তি" color="#7B61FF" onPress={() => router.push('/sera100')} />
        <MenuBtn title="ভ্যালেন্টাইন স্পেশাল" color="#E9438D" onPress={() => router.push('/valentine')} />
        <MenuBtn title="সব উক্তি একসাথে" color="#2F353A" onPress={() => router.push('/allukhti')} />
      </View>
    </ScrollView>
  );
}

const MenuBtn = ({ title, color, onPress }: any) => (
  <Pressable style={[styles.btn, { backgroundColor: color }]} onPress={onPress}>
    <Text style={styles.btnT}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5', padding: 15, paddingTop: 30 },
  quoteCard: { 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 20, 
    alignItems: 'center', 
    marginBottom: 25, 
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    minHeight: 280, 
    justifyContent: 'space-between',
    marginTop: 10
  },
  cardHeader: { fontSize: 22, color: '#FF5722', fontWeight: 'bold', marginBottom: 10 },
  contentWrapper: { flexDirection: 'row', alignItems: 'center', flex: 1, width: '100%' },
  textContainer: { flex: 1, height: 120, justifyContent: 'center', alignItems: 'center' },
  textScrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center' },
  arrow: { 
    width: 45, height: 45, borderRadius: 25, backgroundColor: '#FFF5F2', 
    justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#FFCCBC'
  },
  qText: { fontSize: 18, fontStyle: 'italic', textAlign: 'center', color: '#333', lineHeight: 26, paddingHorizontal: 10 },
  author: { textAlign: 'center', color: '#999', marginTop: 8, fontSize: 14 },
  share: { backgroundColor: '#FF5722', paddingVertical: 12, paddingHorizontal: 45, borderRadius: 30, marginTop: 15, elevation: 3 },
  menuContainer: { marginBottom: 30 },
  btn: { padding: 20, borderRadius: 15, marginBottom: 15, alignItems: 'center', elevation: 2 },
  btnT: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});