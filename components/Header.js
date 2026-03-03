import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Header = () => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.welcomeText}>Welcome</Text>
        <Text style={styles.userName}>Dani Martinez</Text>
      </View>
      <View style={styles.profilePic} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  welcomeText: { fontSize: 14, color: '#888' },
  userName: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  profilePic: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    backgroundColor: '#4A61FF' 
  },
});

export default Header;