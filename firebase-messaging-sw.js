importScripts("https://www.gstatic.com/firebasejs/10.8.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.8.1/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: "AIzaSyAvei2DXRT6TyZx4Z7hYgPu-j40Ov5XKzc",
    authDomain: "pocketflow-app-2b144.firebaseapp.com",
    projectId: "pocketflow-app-2b144",
    storageBucket: "pocketflow-app-2b144.firebasestorage.app",
    messagingSenderId: "621939926262",
    appId: "1:621939926262:web:2fd38d2ec7627db161b8d7"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    const notificationTitle = payload.notification?.title || "ตังค์พอ (TangPor)";
    const notificationOptions = {
        body: payload.notification?.body || "มีรายการใหม่ในกระเป๋าเงินของคุณ",
        icon: "icon.JPEG?v=2"
    };
    self.registration.showNotification(notificationTitle, notificationOptions);
});
