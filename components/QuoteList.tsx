

import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import Toast from 'react-native-root-toast';

interface QuoteItem {
  id: string | number;
  text: string;
}

export default function QuoteList({ data, color }: { data: QuoteItem[], color: string }) {
  
  const copyToClipboard = async (text: string) => {
    await Clipboard.setStringAsync(text);
    Toast.show('উক্তিটি কপি করা হয়েছে', {
      duration: Toast.durations.SHORT,
      position: Toast.positions.BOTTOM,
      backgroundColor: '#333',
    });
  };

  // ডাটা না থাকলে এম্পটি স্টেট দেখাবে
  if (!data || data.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text>কোনো উক্তি পাওয়া যায়নি।</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        initialNumToRender={10}    
        windowSize={5}          
        maxToRenderPerBatch={10}   
        removeClippedSubviews={true}
        showsVerticalScrollIndicator={false} 
        
        // পারফরম্যান্স অপ্টিমাইজেশন: ফিক্সড হাইট লজিক
        getItemLayout={(data, index) => (
          {length: 170, offset: 170 * index, index}
        )}

        renderItem={({ item }) => (
          <View style={[styles.card, { borderLeftColor: color || '#FF5722' }]}>
            <Pressable onPress={() => copyToClipboard(item.text)} style={({pressed}) => [{opacity: pressed ? 0.6 : 1}]}>
              <Text style={styles.text}>{item.text}</Text>
              <Text style={[styles.author, { color: color || '#FF5722' }]}>- সংগৃহীত</Text>
              <Text style={styles.copyHint}>ট্যাপ করে কপি করুন</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 12 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { 
    backgroundColor: '#fff', padding: 20, borderRadius: 12, marginBottom: 15, 
    borderLeftWidth: 5, elevation: 2, height: 155, justifyContent: 'center' 
  },
  text: { fontSize: 16, color: '#333', lineHeight: 24 },
  author: { textAlign: 'right', marginTop: 10, fontWeight: 'bold' },
  copyHint: { textAlign: 'center', color: '#aaa', marginTop: 10, fontSize: 11 }
});