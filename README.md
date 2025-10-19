# AuraFarming - PWA (Fitness Tech)

Autor: Black Forge

Projeto preparado para PWA + Play Store. Conteúdo:
- React + Vite + Tailwind + lucide-react
- Manifest (`/public/manifest.json`)
- Service Worker (`/public/service-worker.js`)
- Icons (`/public/icon-192.png`, `/public/icon-512.png`)
- Splash placeholder (`/public/splash.html`)

## Como rodar localmente

1. Instale dependências:
```
npm install
```

2. Rode em desenvolvimento:
```
npm run dev
```

3. Para build:
```
npm run build
```

## Publicação na Play Store (resumo)
1. Faça deploy do site (Vercel/Netlify) e confirme `manifest.json` acessível via HTTPS.
2. Use Bubblewrap:
```
npm install -g @bubblewrap/cli
bubblewrap init --manifest https://seu-site.com/manifest.json
bubblewrap build
```
3. Envie o arquivo `.aab` gerado para o Google Play Console.

--- 
Arquivo gerado automaticamente para você: `aurafarming_pwa.zip`
