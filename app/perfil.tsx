import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useRouter } from 'expo-router';

const PerfilScreen = () => {
  const router = useRouter();

  const handleLogout = () => {
    // Aqui você pode adicionar a lógica de logout, como limpar o estado ou token
    router.push('/login'); // Redireciona para a tela de login
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meu Perfil</Text>
      <Text style={styles.info}>Nome: guivalenca39</Text>
      <Text style={styles.info}>Email: guivalenca39@gmail.com</Text>
      <Text style={styles.info}>Total de Gastos: R$ 100,00</Text>
      <Button title="Sair da Conta" onPress={handleLogout} />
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
  info: {
    fontSize: 18,
    marginBottom: 10,
  },
});

export default PerfilScreen;