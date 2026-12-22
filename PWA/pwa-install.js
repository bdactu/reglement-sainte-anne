let deferredPrompt;

// 1. Créer et styliser le bouton automatiquement
const installButton = document.createElement('button');
installButton.id = 'install-button';
installButton.textContent = "Installer l'application";
installButton.style.display = 'none';

// Positionnement en bas à droite de l'écran (modifiable selon vos goûts)
Object.assign(installButton.style, {
  position: 'fixed',
  bottom: '20px',
  right: '20px',
  padding: '12px 20px',
  backgroundColor: '#007bff',
  color: '#ffffff',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  zIndex: '9999',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
});

// Ajouter le bouton au body une fois la page chargée
window.addEventListener('DOMContentLoaded', () => {
  document.body.appendChild(installButton);
});

// 2. Intercepter l'événement d'installation
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installButton.style.display = 'block';
});

// 3. Déclencher le popup au clic
installButton.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  
  deferredPrompt = null;
  installButton.style.display = 'none';
});

// 4. Masquer après installation
window.addEventListener('appinstalled', () => {
  installButton.style.display = 'none';
  deferredPrompt = null;
});
