import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { User } from '../types/employee';

interface EmployeeCardProps {
  user: User;
  onPress: (user: User) => void;
}

export const EmployeeCard: React.FC<EmployeeCardProps> = ({ user, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(user)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.id}>ID: {user.id}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Username:</Text>
        <Text style={styles.value}>{user.username}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user.email}</Text>

        <Text style={styles.label}>City:</Text>
        <Text style={styles.value}>{user.address.city}</Text>

        <Text style={styles.label}>Company:</Text>
        <Text style={styles.value}>{user.company.name}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Tap untuk detail lengkap</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  id: {
    fontSize: 12,
    color: '#e0e0e0',
    marginTop: 4,
  },
  content: {
    padding: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginTop: 8,
  },
  value: {
    fontSize: 14,
    color: '#333',
    marginTop: 2,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#007AFF',
    fontStyle: 'italic',
  },
});
