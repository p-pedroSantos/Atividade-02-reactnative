import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// O padrão é receber name (ex: Consultation) e o ícone via props
const CategoryCard = ({ name, iconEmoji }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.iconBox}>
        {/* Usamos um Text para o emoji, mas você pode trocar por <Ionicons /> depois */}
        <Text style={styles.iconText}>{iconEmoji}</Text>
      </View>
      <Text style={styles.label}>{name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // Faz com que os itens ocupem o mesmo espaço no grid
    alignItems: 'center',
    justifyContent: 'center',
    margin: 8, // Espaçamento entre os cards
  },
  iconBox: {
    backgroundColor: '#F0F3FF', // Cor de fundo azulada suave vista no PDF [cite: 7, 8]
    width: 70,
    height: 70,
    borderRadius: 16, // Bordas arredondadas 
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconText: {
    fontSize: 28,
  },
  label: {
    fontSize: 12,
    color: '#6B7280', // Cinza médio para o texto [cite: 7, 8]
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default CategoryCard;