import React from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TextInput } from 'react-native'; 

// Importando todos os componentes separados
import Header from '../../components/Header';
import NavBar from '../../components/NavBar';
import CategoryCard from '../../components/CategoryCard'; 
import DoctorCard from '../../components/DoctorCard';

const categories = [
  { id: '1', name: 'Consultation', emoji: '👥' },
  { id: '2', name: 'Dentist', emoji: '🦷' },
  { id: '3', name: 'Cardiologist', emoji: '❤️' },
  { id: '4', name: 'Hospital', emoji: '🏥' },
  { id: '5', name: 'Emergency', emoji: '🚑' },
  { id: '6', name: 'Laboratory', emoji: '🔬' },
];

export default function MedicalScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      
      <ScrollView 
        style={styles.mainScroll} 
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* NOVA DIV AZUL COM BORDA CURVA */}
        <View style={styles.topContainer}>
          <Header />
          <TextInput 
            style={styles.searchBar} 
            placeholder="Search doctor" 
            placeholderTextColor="#999"
          />
        </View>

        {/* CONTEÚDO FORA DO AZUL (Fundo Branco) */}
        <View style={styles.contentPadding}>
            <Text style={styles.title}>Categories</Text>
            
            <FlatList
              data={categories}
              numColumns={3}
              keyExtractor={(item) => item.id}
              scrollEnabled={false} 
              renderItem={({ item }) => (
                <CategoryCard name={item.name} iconEmoji={item.emoji} />
              )}
            />

            <Text style={styles.title}>Top doctors</Text>

            <DoctorCard name="dr. Olivia Wilson" specialty="Physiotherapy" rating="4.9" />
            <DoctorCard name="dr. Jonathan Patterson" specialty="Internal Medicine" rating="4.9" />
        </View>
      </ScrollView>

      <NavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  mainScroll: {
    flex: 1,
    backgroundColor: '#fff', // Fundo da página
  },
  topContainer: {
    backgroundColor: '#E6EFFF', // O azul clarinho do PDF
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 30,
    borderBottomLeftRadius: 40,  // Curva acentuada na esquerda
    borderBottomRightRadius: 40, // Curva acentuada na direita
  },
  contentPadding: {
    paddingHorizontal: 20, // Mantém o alinhamento dos itens de baixo
  },
  searchBar: {
    backgroundColor: '#fff', // No PDF a barra de busca costuma ser branca sobre o fundo azul
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
    elevation: 2, // Uma sombra leve para destacar
  },
  title: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginVertical: 15 
  },
});