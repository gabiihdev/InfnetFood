import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome5 } from '@expo/vector-icons';

import HomeStackNavigator from './HomeStackNavigator';
import Pedidos from '../screens/Pedidos';
import Perfil from '../screens/Perfil';
import MapaStackNavigator from './MapaStackNavigator';
import Configuracoes from '../screens/Configuracoes';
import Checkout from '../screens/Checkout'; 

const Tab = createBottomTabNavigator();

export default function TabNavigator({ setUser }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Pedidos') iconName = 'shopping-cart';
          else if (route.name === 'Mapa') iconName = 'map-marker-alt';
          else if (route.name === 'Checkout') iconName = 'credit-card';
          else if (route.name === 'Perfil') iconName = 'user';
          else if (route.name === 'Configurações') iconName = 'cog';
          return <FontAwesome5 name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#D32F2F',
        tabBarInactiveTintColor: 'gray',
      })}>
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Pedidos" component={Pedidos} />
      <Tab.Screen name="Mapa" component={MapaStackNavigator} />
      <Tab.Screen name="Checkout" component={Checkout} />
      <Tab.Screen name="Perfil" children={() => <Perfil setUser={setUser} />} />
      <Tab.Screen name="Configurações" component={Configuracoes} />
    </Tab.Navigator>
  );
}
