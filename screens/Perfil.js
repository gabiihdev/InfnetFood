import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function Perfil({ setUser }) {
  const usuario = {
    nome: 'Gabriela Oinhos Almeida',
    email: 'gabiih.dev@gmail.com',
    avatar:
      'https://marketplace.canva.com/N2Y1c/MAEbiyN2Y1c/1/tl/canva-user-profile-avatar-MAEbiyN2Y1c.png',
  };

  const handleLogout = () => {
    setUser(null); 
  };

  return (
    <View style={styles.container}>
      <Image source={{ uri: usuario.avatar }} style={styles.avatar} />
      <Text style={styles.nome}>{usuario.nome}</Text>
      <Text style={styles.email}>{usuario.email}</Text>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginBottom: 8,
  },

  email: {
    fontSize: 16,
    color: '#555',
  },

  logoutButton: {
    marginTop: 30,
    backgroundColor: '#D32F2F',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
  },

  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
