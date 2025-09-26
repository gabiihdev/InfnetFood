import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([
    {
      id: '1',
      itens: [
        { nome: 'Hamburguer Clássico', quantidade: 2 },
        { nome: 'Refrigerante', quantidade: 1 },
      ],
      total: 48,
      status: 'Em preparação',
    },
    {
      id: '2',
      itens: [
        { nome: 'Pizza Calabresa', quantidade: 1 },
        { nome: 'Suco Natural', quantidade: 2 },
      ],
      total: 48,
      status: 'Entregue',
    },
    {
      id: '3',
      itens: [
        { nome: 'X-Tudo', quantidade: 1 },
        { nome: 'Água Mineral', quantidade: 2 },
      ],
      total: 50,
      status: 'Cancelado',
    },
    {
      id: '4',
      itens: [
        { nome: 'Cheeseburguer', quantidade: 3 },
        { nome: 'Refrigerante', quantidade: 3 },
      ],
      total: 96,
      status: 'Em preparação',
    },
    {
      id: '5',
      itens: [
        { nome: 'Pizza Quatro Queijos', quantidade: 2 },
        { nome: 'Suco Natural', quantidade: 2 },
      ],
      total: 90,
      status: 'Entregue',
    },
    {
      id: '6',
      itens: [
        { nome: 'Sorvete', quantidade: 2 },
        { nome: 'Cerveja', quantidade: 4 },
      ],
      total: 72,
      status: 'Em preparação',
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Entregue':
        return '#4CAF50';
      case 'Em preparação':
        return '#FF9800';
      case 'Cancelado':
        return '#F44336';
      default:
        return '#555';
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.pedidoCard}>
      <Text style={styles.pedidoId}>Pedido #{item.id}</Text>
      {item.itens.map((produto, index) => (
        <Text key={index} style={styles.item}>
          {produto.nome} x {produto.quantidade}
        </Text>
      ))}
      <Text style={styles.total}>Total: R$ {item.total.toFixed(2)}</Text>
      <Text style={[styles.status, { color: getStatusColor(item.status) }]}>
        {item.status}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Meus Pedidos</Text>
        <FlatList
          data={pedidos}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#fdfdfd',
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#D32F2F',
    textAlign: 'center',
  },

  pedidoCard: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  pedidoId: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },

  item: {
    fontSize: 14,
    marginBottom: 4,
    color: '#555',
  },

  total: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 8,
    color: '#D32F2F',
  },

  status: {
    fontWeight: 'bold',
    marginTop: 4,
    fontSize: 14,
  },
});
