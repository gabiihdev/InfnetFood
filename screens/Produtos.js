import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Produtos({ route }) {
  const { categoria } = route.params;

  const produtosPorCategoria = {
    Lanches: [
      {
        id: '1',
        nome: 'Hamburguer Clássico',
        preco: 20,
        imagem:
          'https://www.unileverfoodsolutions.pt/dam/global-ufs/mcos/portugal/calcmenu/recipes/PT-recipes/In-Development/hamb%C3%BArguer-cl%C3%A1ssico/main-header.jpg',
      },
      {
        id: '2',
        nome: 'Cachorro-Quente',
        preco: 15,
        imagem:
          'https://static.itdg.com.br/images/1200-630/535cc599b45272dd1f4f02f339711e37/cachorro-quente-aprovadissimo.jpg',
      },
      {
        id: '3',
        nome: 'Cheeseburguer',
        preco: 22,
        imagem:
          'https://conteudo.imguol.com.br/c/entretenimento/44/2023/05/03/cheeseburger-1683134270752_v2_4x3.jpg',
      },
      {
        id: '4',
        nome: 'X-Tudo',
        preco: 28,
        imagem:
          'https://static.codepill.com.br/domains/7e4e09e5-31af-44d5-bd1e-428319709832/products/primary_1a5cc893-622d-4037-8612-1e4663558187.jpg',
      },
    ],
    Bebidas: [
      {
        id: '5',
        nome: 'Refrigerante',
        preco: 8,
        imagem:
          'https://yorkgrill.com.br/wp-content/uploads/2022/06/refrigerante.png',
      },
      {
        id: '6',
        nome: 'Suco Natural',
        preco: 10,
        imagem:
          'https://diariodonordeste.verdesmares.com.br/image/contentid/policy:1.3390911:1688940295/sucos-e-frutas.jpg?f=4x3&h=314&q=0.8&w=420&$p$f$h$q$w=3ac3e5c',
      },
      {
        id: '7',
        nome: 'Água Mineral',
        preco: 5,
        imagem:
          'https://cdn.awsli.com.br/300x300/446/446822/produto/231083650/shopping---2023-08-28t130846-088-b17cy747kz.jpg',
      },
      {
        id: '8',
        nome: 'Cerveja',
        preco: 12,
        imagem:
          'https://recursos.clubedomalte.com.br/i/_mainstream/populares_mob_.png',
      },
    ],
    Sobremesas: [
      {
        id: '9',
        nome: 'Sorvete',
        preco: 12,
        imagem:
          'https://imagens.jotaja.com/produtos/bbde5698-d7e1-44a4-aaab-2b518014b33f.jpg',
      },
      {
        id: '10',
        nome: 'Salada de Frutas',
        preco: 14,
        imagem:
          'https://imagens.jotaja.com/produtos/52a62721-f3f1-49bc-a2c4-2142d4c02d78.jpg',
      },
      {
        id: '11',
        nome: 'Pudim',
        preco: 10,
        imagem:
          'https://imagens.jotaja.com/produtos/90f04b1d-d276-466b-9baf-02a07edc0b22.jpg',
      },
      {
        id: '12',
        nome: 'Petit Gâteau',
        preco: 16,
        imagem:
          'https://imagens.jotaja.com/produtos/6921492a-9bf5-4de6-91e2-67ee203d51f6.jpg',
      },
    ],
    Pizzas: [
      {
        id: '13',
        nome: 'Pizza Calabresa',
        preco: 30,
        imagem:
          'https://cdn0.tudoreceitas.com/pt/posts/9/8/3/pizza_calabresa_e_mussarela_4389_600_square.jpg',
      },
      {
        id: '14',
        nome: 'Pizza Margherita',
        preco: 28,
        imagem:
          'https://rossopizza.com.br/salao/wp-content/uploads/2019/09/istock-181175167.jpg',
      },
      {
        id: '15',
        nome: 'Pizza Portuguesa',
        preco: 32,
        imagem:
          'https://www.ogastronomo.com.br/upload/389528334-curiosidades-sobre-a-pizza-portuguesa.jpg',
      },
      {
        id: '16',
        nome: 'Pizza Quatro Queijos',
        preco: 35,
        imagem:
          'https://alimentos10.com.br/wp-content/uploads/2023/06/imeretian-khachapuri-cheese-lemon-side-view-1.jpg',
      },
    ],
  };

  const produtos = produtosPorCategoria[categoria.nome] || [];
  const [carrinho, setCarrinho] = useState([]);
  const [mostrarCarrinho, setMostrarCarrinho] = useState(false);
  const [flashId, setFlashId] = useState(null);

  const adicionarAoCarrinho = (produto) => {
    const existente = carrinho.find((item) => item.id === produto.id);
    if (existente) {
      setCarrinho(
        carrinho.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      );
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }]);
    }

    setFlashId(produto.id);
    setTimeout(() => setFlashId(null), 300);
  };

  const total = carrinho.reduce(
    (sum, item) => sum + item.preco * item.quantidade,
    0
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imagem }} style={styles.imagem} />
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
        <TouchableOpacity
          style={[
            styles.button,
            flashId === item.id && { backgroundColor: '#4CAF50' },
          ]}
          onPress={() => adicionarAoCarrinho(item)}>
          <Text style={styles.buttonText}>Adicionar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>{categoria.nome}</Text>
        <TouchableOpacity onPress={() => setMostrarCarrinho(true)}>
          <Ionicons name="cart-outline" size={28} color="#D32F2F" />
          {carrinho.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{carrinho.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.lista}
      />

      <Modal
        visible={mostrarCarrinho}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setMostrarCarrinho(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalConteudo}>
            <Text style={styles.carrinhoTitulo}>Carrinho</Text>
            {carrinho.map((item) => (
              <Text key={item.id}>
                {item.nome} x {item.quantidade} = R${' '}
                {(item.preco * item.quantidade).toFixed(2)}
              </Text>
            ))}
            <Text style={styles.total}>Total: R$ {total.toFixed(2)}</Text>

            <TouchableOpacity
              style={styles.fecharBtn}
              onPress={() => setMostrarCarrinho(false)}>
              <Text style={styles.fecharTexto}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfdfd',
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D32F2F',
  },

  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#D32F2F',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },

  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },

  imagem: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
  },

  info: {
    flex: 1,
    justifyContent: 'center',
  },

  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  preco: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },

  button: {
    backgroundColor: '#D32F2F',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  modalConteudo: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },

  carrinhoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  total: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },

  fecharBtn: {
    backgroundColor: '#D32F2F',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },

  fecharTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
