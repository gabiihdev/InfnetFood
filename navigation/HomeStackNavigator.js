import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from '../screens/Home';
import Produtos from '../screens/Produtos';

const Stack = createNativeStackNavigator();

export default function HomeStackNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ title: 'Categorias' }}
      />
      <Stack.Screen
        name="Produtos"
        component={Produtos}
        options={({ route }) => ({ title: route.params.categoria.nome })}
      />
    </Stack.Navigator>
  );
}