importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
const firebaseConfig = {
  apiKey: "AIzaSyCf0R9CFk5Xh7e37PLV_urUFKAmqI3WGmc",
  authDomain: "agenda-fariz.firebaseapp.com",
  databaseURL: "https://agenda-fariz-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "agenda-fariz",
  storageBucket: "agenda-fariz.firebasestorage.app",
  messagingSenderId: "1026996602407",
  appId: "1:1026996602407:web:785f5477ea5601e364f002"
};
firebase.initializeApp(firebaseConfig);
const messaging=firebase.messaging();
messaging.onBackgroundMessage(function(payload){
  const n=payload.notification||{};
  self.registration.showNotification(n.title||"farizgenz",{body:n.body||"",icon:"logo-hijau.png",badge:"logo-hijau.png",data:{url:(payload.data&&payload.data.url)||"./index.html"}});
});
self.addEventListener("notificationclick",function(e){e.notification.close();e.waitUntil(clients.openWindow((e.notification.data&&e.notification.data.url)||"./index.html"));});
