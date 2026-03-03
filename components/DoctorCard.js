import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const DoctorCard = ({ name, specialty, rating, reviews }) => {
  return (
    <View style={styles.card}>
      {/* Imagem circular conforme o PDF [cite: 16, 18] */}
      <View style={styles.imagePlaceholder} /> 
      
      <View style={styles.infoContainer}>
        <Text style={styles.nameText}>{name}</Text>
        <Text style={styles.specialtyText}>{specialty}</Text>
        <Text style={styles.ratingText}>⭐ {rating} ({reviews} Reviews)</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    borderRadius: 20,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30, // Padrão para círculo [cite: 16, 18]
    backgroundColor: '#CCC',
  },
  infoContainer: {
    marginLeft: 15,
  },
  nameText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  specialtyText: {
    color: '#666',
    marginVertical: 2,
  },
  ratingText: {
    fontSize: 12,
    color: '#444',
  }
});

export default DoctorCard;