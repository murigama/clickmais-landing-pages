# AMG Guincho e Oficina - Landing Page

Landing page profissional para a empresa AMG Guincho e Oficina, desenvolvida com **Parcel** e **Tailwind CSS**.

## 🚀 Instalação

1. Certifique-se de ter o Node.js instalado (versão 14 ou superior)
2. Clone ou acesse o diretório do projeto
3. Instale as dependências:

```bash
npm install
```

## 📝 Scripts Disponíveis

- **`npm run dev`** - Inicia o servidor de desenvolvimento (acesse em http://localhost:1234)
- **`npm run build`** - Cria um build otimizado para produção
- **`npm start`** - Alias para `npm run dev`

## 📁 Estrutura do Projeto

```
├── index.html                 # Arquivo HTML principal
├── src/
│   ├── styles.css            # Estilos customizados (Tailwind + CSS)
│   └── script.js             # JavaScript (modal de galeria, smooth scroll)
├── package.json              # Dependências do projeto
├── tailwind.config.js         # Configuração do Tailwind CSS
├── postcss.config.js          # Configuração do PostCSS
└── briefing.md               # Briefing do projeto
```

## 🎨 Seções da Landing Page

### 1. **Navigation Bar**
   - Menu fixo no topo com links para as seções
   - Logo e botão "Solicitar Serviço"
   - Responsivo para mobile

### 2. **Hero Banner**
   - Imagem de fundo com overlay
   - Logo, título e texto de apoio
   - Botões de ação (CTA)
   - Altura máxima de 800px

### 3. **Seção de Serviços**
   - 4 cards com ícones emoji
   - Descrição de cada serviço
   - Efeito hover com sombra

### 4. **Quem Somos**
   - Layout com imagem lateral e texto
   - Descrição da empresa e missão
   - Responsivo (imagem acima em mobile)

### 5. **Galeria de Fotos**
   - 4 imagens em grid
   - Cropped em formato 1:1
   - Modal para visualizar imagens completas
   - Navegação via ESC ou clique fora

### 6. **Seção Contato**
   - 2 colunas: informações e mapa
   - Endereço, telefone e email (com links)
   - Horário de funcionamento
   - Mapa do Google Maps integrado

### 7. **Call-to-Action (CTA)**
   - Container com bordas arredondadas
   - Imagem de fundo
   - Título, texto e botão

### 8. **Footer**
   - Background customizado
   - Logo centralizada
   - Copyright e informações

### 9. **Extras**
   - Botão WhatsApp flutuante (fixo no canto inferior direito)
   - Links para compartilhar via WhatsApp

## 🛠 Customização

### Alterar Cores Primárias
Edite `tailwind.config.js`:
```javascript
colors: {
  primary: "#1e40af",      // Azul
  secondary: "#0f172a",    // Preto
}
```

### Adicionar Imagens Reais
Substitua os URLs `unsplash.com` pelas suas próprias imagens

### Contato
Atualize os dados de contato em:
- Telefone: busque pelo número em `index.html`
- Email: altere `contato@amgguincho.com.br`
- Endereço: atualize a seção "Contato"
- Mapa: gere seu próprio embed no Google Maps

### WhatsApp
Atualize o número de WhatsApp em `index.html` (procure por `wa.me`)

## 📦 Dependências

- **Parcel** - Bundler moderno e zero-config
- **Tailwind CSS** - Framework CSS utilizado
- **PostCSS** - Processador CSS com Autoprefixer

## 🌐 Deploy

Para fazer deploy em produção:

```bash
npm run build
```

Isso criará uma pasta `dist/` com os arquivos otimizados prontos para deploy.

## 📱 Responsividade

O projeto é totalmente responsivo usando Tailwind CSS:
- Mobile-first approach
- Breakpoints: `sm`, `md`, `lg`, `xl`
- Imagens otimizadas para diferentes telas

## 🔧 Desenvolvimento

O servidor de desenvolvimento (Parcel) oferece:
- Hot Module Replacement (HMR) - atualização automática ao salvar
- Source maps para debugging
- Compressão automática de CSS

---

**Desenvolvido com ❤️ para AMG Guincho e Oficina**
