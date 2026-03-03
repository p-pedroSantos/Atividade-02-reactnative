import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const NavBar = () => {
  return (
    <View style={styles.bottomTab}>
      <TouchableOpacity style={styles.tabItem}>
        <Text style={styles.tabIcon}>🏠</Text>
        <Text style={styles.tabTextActive}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tabItem}>
        <Text style={styles.tabIcon}>⚕️</Text>
        <Text style={styles.tabText}>Doctors</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tabItem}>
        <Text style={styles.tabIcon}>📅</Text>
        <Text style={styles.tabText}>Appointment</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tabItem}>
        <Text style={styles.tabIcon}>👤</Text>
        <Text style={styles.tabText}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  bottomTab: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 75, // Aumentei um pouco para dar respiro
    backgroundColor: '#E6EFFF', // Azul clarinho conforme pedido
    borderTopLeftRadius: 30,    // Curva superior para combinar com o topo
    borderTopRightRadius: 30,
    position: 'absolute', 
    bottom: 0,
    left: 0,   // Essencial
    right: 0,  // Essencial
    zIndex: 1000, // Força a barra a ficar na frente de tudo
    elevation: 10, // Sombra no Android
    paddingBottom: 10,
  },
  // ... resto dos seus estilos
});

export default NavBar;