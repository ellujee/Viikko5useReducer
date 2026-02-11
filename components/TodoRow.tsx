import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';

interface TodoRowProps {
  item: {
    id: string;
    text: string;
    isDone: boolean;
  };
  onToggle: (id: string) => void;
  onRemove: (id: string) => void; 
}

export default function TodoRow({ item, onToggle, onRemove }: TodoRowProps) {
  return (
    <Pressable 
      onPress={() => onToggle(item.id)}
      onLongPress={() => onRemove(item.id)} 
    >
      <Text style={[
        styles.text,
        item.isDone && styles.doneText 
      ]}>
        {item.text}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    paddingVertical: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  doneText: {
    textDecorationLine: 'line-through', 
    color: 'gray',
  },
});