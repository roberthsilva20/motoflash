importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyBD9qiDcnYQJDGn850KUkMpiBatuP0DWT8",
  authDomain: "motoflash-b1396.firebaseapp.com",
  projectId: "motoflash-b1396",
  storageBucket: "motoflash-b1396.firebasestorage.app",
  messagingSenderId: "709365607477",
  appId: "1:709365607477:web:5a83bf82fafef1ca9e957c"
};
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const notificationTitle = '🚨 NOVO PEDIDO NA MOTOFLASH!!!';
  const notificationOptions = {
    body: 'Acesse o painel do motoboy para aceitar o pedido!',
    icon: 'https://roberthsilva20.github.io/motoflash/icon.png'
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});
