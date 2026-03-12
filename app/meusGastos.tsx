import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

const MeusGastosScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Gastos</Text>
      <Text style={styles.gasto}>Almoço: R$ 100,00</Text>
      <Text style={styles.gasto}>Transporte: R$ 50,00</Text>
      <Button title="Adicionar Gasto" onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  gasto: {
    fontSize: 18,
    marginBottom: 10,
  },
});

export default MeusGastosScreen;