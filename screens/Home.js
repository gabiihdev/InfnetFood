import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function Home({ navigation }) {
  const categorias = [
    { id: '1', nome: 'Lanches', icon: 'hamburger' },
    { id: '2', nome: 'Bebidas', icon: 'coffee' },
    { id: '3', nome: 'Sobremesas', icon: 'ice-cream' },
    { id: '4', nome: 'Pizzas', icon: 'pizza-slice' },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Produtos', { categoria: item })}>
      <FontAwesome5
        name={item.icon}
        size={24}
        color="#D32F2F"
        style={styles.icon}
      />
      <Text style={styles.cardText}>{item.nome}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Categorias</Text>
      <FlatList
        data={categorias}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.lista}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfdfd',
    padding: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#D32F2F',
  },

  lista: {
    paddingBottom: 20,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  icon: {
    marginRight: 15,
  },

  cardText: {
    fontSize: 18,
    color: '#333',
  },
});
