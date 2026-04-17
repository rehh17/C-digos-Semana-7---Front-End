// Registro do Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js')
    .then(() => console.log("Service Worker pronto!"))
    .catch((err) => console.log("Erro no SW:", err));
}

// Botão de Notificação
document.getElementById('notify-btn').addEventListener('click', () => {
    Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
            new Notification("EcoShop", {
                body: "Notificações ativadas com sucesso! 🌿",
                icon: "icons/icon-192x192.png"
            });
        }
    });
});
