# Bio Portfolio

Portfólio de Fabiano Guimarães da Rocha - Desenvolvedor Python, JavaScript e especialista em Automação & DevOps.

## 🚀 Desenvolvimento

```bash
# Instalar dependências
npm install

# Modo desenvolvimento (com auto-reload)
npm run dev

# Servidor em produção
npm start
```

## 🔨 Build e Deploy

```bash
# Build (minificação de JS/CSS)
npm run build

# Build + Servir
npm run serve
```

### Deploy no Vercel

1. **Conectar repositório:**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Variáveis de ambiente** (no Vercel Dashboard):
   - `NODE_ENV=production`
   - `PORT=3000`

### Deploy no Render

1. **Criar novo Web Service**
2. **Conectar repositório GitHub**
3. **Configurar:**
   - Build: `npm install && npm run build`
   - Start: `npm start`
   - Environment: `Node`

## 📁 Estrutura

```
├── index.html          # HTML principal
├── app.js             # App React principal
├── server.js          # Servidor Express
├── build.js           # Script de build
├── package.json       # Dependências
├── components/        # Componentes React
│   ├── Header.js
│   ├── Hero.js
│   ├── Skills.js
│   ├── Services.js
│   ├── Projects.js
│   ├── Contact.js
│   └── Footer.js
└── dist/              # Build output (gerado)
```

## ✨ Recursos

- ✅ Minificação automática de JS/CSS
- ✅ Servidor Express com CORS
- ✅ Deploy em Vercel/Render com CI/CD
- ✅ Componentes React com Tailwind CSS
- ✅ Modo desenvolvimento com auto-reload

## 📝 Licença

MIT
