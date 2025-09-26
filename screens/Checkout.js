import { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
} from 'react-native';
import * as Notifications from 'expo-notifications';

export default function Checkout() {
  const [endereco, setEndereco] = useState('');
  const [pagamento, setPagamento] = useState('');

  const itensPedido = [
    { id: '1', nome: 'Hambúrguer Clássico', quantidade: 2, preco: 20 },
    { id: '2', nome: 'Refrigerante', quantidade: 1, preco: 8 },
    { id: '3', nome: 'Batata Frita', quantidade: 1, preco: 12 },
  ];

  const total = itensPedido.reduce(
    (sum, item) => sum + item.preco * item.quantidade,
    0
  );

  async function notificarPedido() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Pedido Confirmado',
        body: 'Seu pedido foi enviado para preparo!',
      },
      trigger: null,
    });
  }

  const handleFinalizar = () => {
    if (!endereco.trim() || !pagamento.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios!');
      return;
    }

    Alert.alert('Pedido finalizado!', 'Seu pedido foi enviado para preparo.');
    notificarPedido(); 
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Checkout</Text>

        <Text style={styles.subtitulo}>Itens do Pedido</Text>
        <FlatList
          data={itensPedido}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemCard}>
              <Text style={styles.itemNome}>
                {item.nome} x {item.quantidade}
              </Text>
              <Text style={styles.itemPreco}>
                R$ {(item.preco * item.quantidade).toFixed(2)}
              </Text>
            </View>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />

        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalValue}>R$ {total.toFixed(2)}</Text>
        </View>

        <Text style={styles.subtitulo}>Endereço de Entrega *</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu endereço"
          value={endereco}
          onChangeText={setEndereco}
        />

        <Text style={styles.subtitulo}>Método de Pagamento *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: Cartão de crédito, Pix"
          value={pagamento}
          onChangeText={setPagamento}
        />

        <TouchableOpacity style={styles.button} onPress={handleFinalizar}>
          <Text style={styles.buttonText}>Finalizar Pedido</Text>
        </TouchableOpacity>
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

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#D32F2F',
    marginBottom: 20,
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007BFF',
    marginTop: 15,
    marginBottom: 8,
  },

  itemCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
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

  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFE6E6',
    padding: 12,
    borderRadius: 12,
    marginVertical: 12,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D32F2F',
  },

  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#D32F2F',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 15,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#fff',
  },

  button: {
    backgroundColor: '#D32F2F',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
