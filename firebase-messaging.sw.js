importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBD9qiDcnYQJDGn850KUkMpiBatuP0DWT8",
  authDomain: "motoflash-b1396.firebaseapp.com",
  projectId: "motoflash-b1396",
  storageBucket: "motoflash-b1396.firebasestorage.app",
  messagingSenderId: "709365607477",
  appId: "1:709365607477:web:5a83bf82fafef1ca9e957c"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Mensagem recebida em background", payload);
  const titulo = payload.notification?.title || "🚨 NOVO PEDIDO MOTOFASH!";
  const corpo = payload.notification?.body || "Vai lá ver os pedidos disponíveis!";
  self.registration.showNotification(titulo, {
    body: corpo,
    icon: "https://roberthsilva20.github.io/motoflash/icon.png"
  });
});
