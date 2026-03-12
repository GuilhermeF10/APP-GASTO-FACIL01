import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useRouter } from 'expo-router';

const HomeScreen = () => {
  const router = useRouter();

  const handleNavigate = () => {
    router.push('/perfil'); // Navegar para a tela de perfil
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo de volta!</Text>
      <Text style={styles.gastos}>Total gasto este mês: R$ 100,00</Text>
      <Button title="Ir para o perfil" onPress={handleNavigate} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  gastos: {
    fontSize: 18,
    color: '#4CAF50',
    marginTop: 10,
  },
});

export default HomeScreen;