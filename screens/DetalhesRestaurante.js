import { SafeAreaView, View, Text, FlatList, StyleSheet } from 'react-native';

export default function DetalhesRestaurante({ route }) {
  const { restaurante } = route.params;

  const cardapio = [
    { id: '1', nome: 'Hambúrguer Clássico', preco: 20 },
    { id: '2', nome: 'Refrigerante', preco: 8 },
    { id: '3', nome: 'Batata Frita', preco: 12 },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.nome}>{restaurante.nome}</Text>
        <Text style={styles.endereco}>{restaurante.endereco}</Text>

        <Text style={styles.subtitulo}>Cardápio</Text>
        <FlatList
          data={cardapio}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemCard}>
              <Text style={styles.itemNome}>{item.nome}</Text>
              <Text style={styles.itemPreco}>R$ {item.preco.toFixed(2)}</Text>
            </View>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fdfdfd',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 15,
  },

  nome: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginBottom: 6,
  },
  endereco: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },

  subtitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#007BFF',
  },

  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  itemNome: {
    fontSize: 16,
    color: '#333',
  },

  itemPreco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D32F2F',
  },

  separator: {
    height: 10,
  },
});
