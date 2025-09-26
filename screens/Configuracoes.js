import { useState } from 'react';
import { View, Text, Switch, StyleSheet, SafeAreaView } from 'react-native';

export default function Configuracoes() {
  const [temaEscuro, setTemaEscuro] = useState(false);

  return (
    <SafeAreaView
      style={[
        styles.safeContainer,
        { backgroundColor: temaEscuro ? '#121212' : '#fdfdfd' },
      ]}>
      <Text style={[styles.titulo, { color: temaEscuro ? '#fff' : '#D32F2F' }]}>
        Configurações
      </Text>

      <View
        style={[
          styles.card,
          { backgroundColor: temaEscuro ? '#1e1e1e' : '#fff' },
        ]}>
        <Text style={[styles.label, { color: temaEscuro ? '#fff' : '#000' }]}>
          Tema Escuro
        </Text>
        <Switch
          value={temaEscuro}
          onValueChange={setTemaEscuro}
          trackColor={{ false: '#bbb', true: '#D32F2F' }}
          thumbColor={temaEscuro ? '#fff' : '#f4f3f4'}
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

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 15,
    color: '#D32F2F',
    textAlign: 'center',
  },

  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    marginBottom: 15,
    marginHorizontal: 20,
    marginTop: 10,
  },

  label: {
    fontSize: 18,
  },
});
