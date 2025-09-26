import * as Notifications from 'expo-notifications';

export async function enviarNotificacao(titulo, corpo) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: titulo,
      body: corpo,
      sound: true,
    },
    trigger: null, 
  });
}
