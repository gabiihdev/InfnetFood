import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MapaSimulado from '../screens/MapaSimulado';
import DetalhesRestaurante from '../screens/DetalhesRestaurante';

const Stack = createNativeStackNavigator();

export default function MapaStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MapaSimulado"
        component={MapaSimulado}
        options={{ title: 'Mapa Simulado' }}
      />
      <Stack.Screen
        name="DetalhesRestaurante"
        component={DetalhesRestaurante}
        options={{ title: 'Detalhes' }}
      />
    </Stack.Navigator>
  );
}
