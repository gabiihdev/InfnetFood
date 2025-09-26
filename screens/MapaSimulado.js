import { SafeAreaView, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function MapaSimulado({ navigation }) {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Mapa de Restaurantes</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
        <style>
          #map { height: 100vh; width: 100%; }

          .restaurant-title {
            font-weight: bold;
            color: #007BFF; /* azul principal */
            margin-bottom: 4px;
          }
          .restaurant-info {
            color: #555;
            margin-bottom: 4px;
          }
          .popup-button {
            display: block;
            margin-top: 6px;
            padding: 4px 8px;
            background-color: #D32F2F;
            color: #fff;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
        <script>
          const map = L.map('map').setView([-22.9068, -43.1729], 14);

          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
          }).addTo(map);

          const restaurantes = [
            { id: '1', nome: 'Restaurante A', tipo: 'Lanches', nota: 4.5, endereco: 'Rua A, 123', lat: -22.905, lng: -43.172 },
            { id: '2', nome: 'Restaurante B', tipo: 'Bebidas', nota: 4.0, endereco: 'Rua B, 456', lat: -22.908, lng: -43.170 },
            { id: '3', nome: 'Restaurante C', tipo: 'Sobremesas', nota: 5.0, endereco: 'Rua C, 789', lat: -22.910, lng: -43.175 },
            { id: '4', nome: 'Restaurante D', tipo: 'Lanches', nota: 4.2, endereco: 'Rua D, 321', lat: -22.907, lng: -43.169 },
            { id: '5', nome: 'Restaurante E', tipo: 'Bebidas', nota: 3.9, endereco: 'Rua E, 654', lat: -22.904, lng: -43.174 },
            { id: '6', nome: 'Restaurante F', tipo: 'Sobremesas', nota: 4.7, endereco: 'Rua F, 987', lat: -22.906, lng: -43.176 },
            { id: '7', nome: 'Restaurante G', tipo: 'Lanches', nota: 4.1, endereco: 'Rua G, 111', lat: -22.909, lng: -43.171 },
            { id: '8', nome: 'Restaurante H', tipo: 'Bebidas', nota: 4.3, endereco: 'Rua H, 222', lat: -22.911, lng: -43.173 },
            { id: '9', nome: 'Restaurante I', tipo: 'Sobremesas', nota: 4.6, endereco: 'Rua I, 333', lat: -22.905, lng: -43.168 },
            { id: '10', nome: 'Restaurante J', tipo: 'Lanches', nota: 4.0, endereco: 'Rua J, 444', lat: -22.907, lng: -43.177 },
          ];

          restaurantes.forEach(r => {
            const popupContent = \`
              <div class="restaurant-title">\${r.nome}</div>
              <div class="restaurant-info">Tipo: \${r.tipo}</div>
              <div class="restaurant-info">Avaliação: \${r.nota}</div>
              <button class="popup-button" onclick="selectRestaurant('\${r.id}')">Ver detalhes</button>
            \`;

            L.marker([r.lat, r.lng], { title: r.nome })
             .addTo(map)
             .bindPopup(popupContent);
          });

          function selectRestaurant(id) {
            const restaurante = restaurantes.find(r => r.id === id);
            window.ReactNativeWebView.postMessage(JSON.stringify(restaurante));
          }
        </script>
      </body>
    </html>
  `;

  return (
    <SafeAreaView style={styles.safeArea}>
      <WebView
        originWhitelist={['*']}
        source={{ html: htmlContent }}
        style={styles.webview}
        onMessage={(event) => {
          const restaurante = JSON.parse(event.nativeEvent.data);
          navigation.navigate('DetalhesRestaurante', { restaurante });
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fdfdfd',
  },

  webview: {
    flex: 1,
  },
});
