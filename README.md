# 🏠 AlugaAqui - Plataforma Profissional de Aluguel de Imóveis

> **Arrendamento profissional sem intermediários** - Conectando proprietários e inquilinos diretamente em Moçambique

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/sergioferdinanda/aluga-aqui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Made in Mozambique](https://img.shields.io/badge/Made%20in-Mozambique-green.svg)](https://mozambique.com)

## 📋 Sobre o Projeto

O **AlugaAqui** é uma plataforma web profissional desenvolvida com arquitetura fullstack moderna para facilitar o aluguel de imóveis em Moçambique. Construída com as melhores práticas de desenvolvimento web, oferece uma experiência excepcional tanto para proprietários quanto para inquilinos.

### ✨ Características Principais

- 🏢 **Arquitetura Fullstack**: Frontend profissional com JavaScript modular
- 🔍 **Busca Avançada**: Filtros inteligentes por localização, preço e características
- 📱 **Design Responsivo**: Otimizado para desktop, tablet e mobile
- ⚡ **Performance**: Carregamento otimizado com lazy loading e cache
- 🎨 **UI Moderna**: Interface profissional com componentes reutilizáveis
- 📊 **Analytics Avançado**: Rastreamento completo de uso e métricas
- 🔒 **Segurança**: Validação robusta e proteção de dados
- 🌐 **Localizado**: Suporte completo para português de Moçambique
- 🧩 **Component-based**: Arquitetura modular e escalável

## 🚀 Tecnologias Utilizadas

### Frontend
- **HTML5** - Estrutura semântica e acessível
- **CSS3** - Design system com variáveis CSS e utilities
- **JavaScript ES6+** - Arquitetura orientada a objetos e modular
- **LocalStorage API** - Persistência de dados local

### Arquitetura
- **Component-based Architecture**: Separação clara de responsabilidades
- **Modular JavaScript**: Classes organizadas e módulos independentes
- **CSS Architecture**: Sistema de variáveis e utilities (Tailwind-like)
- **Performance Monitoring**: Métricas em tempo real
- **Event-driven**: Sistema de eventos para comunicação entre componentes

### Ferramentas de Desenvolvimento
- **Python HTTP Server** - Servidor de desenvolvimento local
- **Git** - Controle de versão profissional
- **VS Code** - Ambiente de desenvolvimento
- **NPM** - Gerenciamento de dependências

## 📁 Estrutura do Projeto

```
aluga-aqui/
├── index.html                 # Página principal com arquitetura profissional
├── package.json              # Configuração completa do projeto
├── README.md                 # Documentação detalhada
├── assets/
│   ├── css/
│   │   ├── main.css         # Sistema de variáveis CSS e estilos base
│   │   ├── components.css   # Componentes reutilizáveis (modais, navegação)
│   │   ├── properties.css   # Estilos específicos de imóveis
│   │   └── utilities.css    # Framework de utilities (500+ classes)
│   ├── js/
│   │   ├── config.js        # Configurações globais e constantes
│   │   ├── app.js           # Serviços principais (Storage, Performance, Analytics)
│   │   ├── properties.js    # Gestão completa de imóveis (CRUD)
│   │   └── ui.js            # Componentes de interface (Modal, Navigation, Carousel)
│   └── images/              # Imagens e mídia otimizadas
├── src/
│   └── components/          # Componentes HTML modulares
└── outrasImagens/           # Galeria adicional
```

## 🛠️ Instalação e Execução

### Pré-requisitos

- Python 3.x (para servidor de desenvolvimento)
- Navegador web moderno (Chrome 60+, Firefox 60+, Safari 12+, Edge 79+)
- Git (opcional, para versionamento)

### Instalação

1. **Clone o repositório** (opcional):
   ```bash
   git clone https://github.com/sergioferdinanda/aluga-aqui.git
   cd aluga-aqui
   ```

2. **Instale dependências** (opcional):
   ```bash
   npm install
   ```

### Execução

#### Opção 1: Servidor Principal (Recomendado)
```bash
npm start
# ou
python -m http.server 8000
```
Acesse: `http://localhost:8000`

#### Opção 2: Desenvolvimento
```bash
npm run dev
```
Acesse: `http://localhost:3000`

#### Opção 3: Preview
```bash
npm run preview
```
Acesse: `http://localhost:4000`

#### Opção 4: Servidor Alternativo
```bash
npm run serve
```
Acesse: `http://localhost:8080`

## 🎯 Como Usar

### Para Proprietários

1. **Adicione seu imóvel**: Use o botão "Anunciar Imóvel"
2. **Preencha os detalhes**: Localização, preço, características, fotos
3. **Validação automática**: Sistema verifica dados em tempo real
4. **Publique**: Anúncio fica visível imediatamente no catálogo

### Para Inquilinos

1. **Explore imóveis**: Navegue pelo catálogo profissional
2. **Use filtros avançados**: Localização, preço, tipo, quartos
3. **Visualize detalhes**: Galeria de fotos, descrição completa
4. **Entre em contato**: WhatsApp direto com proprietário

## 📊 Funcionalidades Avançadas

### 🏠 Gestão Completa de Imóveis
- **CRUD profissional**: Criar, ler, atualizar, deletar imóveis
- **Validação robusta**: Regras de negócio e sanitização de dados
- **Upload múltiplo**: Até 10 imagens por imóvel com preview
- **Categorização inteligente**: Tipos, localização, características
- **Persistência local**: Dados salvos automaticamente

### 🔍 Sistema de Busca Inteligente
- **Filtros avançados**: Localização, preço, tipo, quartos
- **Busca em tempo real**: Resultados atualizados instantaneamente
- **Ordenação**: Por relevância, preço, data
- **Paginação**: Navegação eficiente por resultados

### 📱 Interface Responsiva Profissional
- **Mobile-first**: Design otimizado para mobile
- **Progressive enhancement**: Funciona em qualquer dispositivo
- **Acessibilidade**: Suporte completo para leitores de tela
- **Performance**: Carregamento otimizado e lazy loading

### 📈 Analytics e Monitoramento
- **Métricas em tempo real**: Visualizações, interações, performance
- **Rastreamento de eventos**: Cliques, filtros, contatos
- **Relatórios**: Dados de uso e engajamento
- **Performance monitoring**: Métricas de carregamento e otimização

### 🔧 Sistema de Configuração
- **Configuração centralizada**: Todas as constantes em um arquivo
- **Validações configuráveis**: Regras de negócio customizáveis
- **Internacionalização**: Suporte para português de Moçambique
- **Modo desenvolvimento**: Debug e logging configuráveis

## 🔧 Desenvolvimento

### Scripts Disponíveis

```bash
npm start      # Servidor principal (porta 8000)
npm run dev    # Desenvolvimento (porta 3000)
npm run serve  # Servidor alternativo (porta 8080)
npm run preview # Preview (porta 4000)
npm run clean  # Limpa caches e builds
npm run validate # Executa linting e testes (futuro)
```

### Arquitetura de Código

#### JavaScript Modules

- **`config.js`**: Configurações globais, validações, constantes
- **`app.js`**: Serviços principais (StorageManager, PerformanceManager, AnalyticsManager, EventManager)
- **`properties.js`**: Gestão de imóveis (Property, PropertyManager, PropertyCard, PropertyUI)
- **`ui.js`**: Componentes de interface (LoadingScreen, Modal, Navigation, Form, Carousel)

#### CSS Architecture

- **`main.css`**: Sistema de variáveis CSS, resets, tipografia base
- **`components.css`**: Componentes reutilizáveis (modais, navegação, formulários)
- **`properties.css`**: Estilos específicos de imóveis e cards
- **`utilities.css`**: Framework de utilities (grid, spacing, colors, responsive)

#### Padrões Implementados

- **Class-based JavaScript**: Programação orientada a objetos
- **Modular Architecture**: Separação clara de responsabilidades
- **Event-driven Communication**: Sistema de eventos entre componentes
- **CSS Variables**: Sistema de design tokens
- **Mobile-first CSS**: Design responsivo prioritário
- **Semantic HTML**: Acessibilidade e SEO

## 🌟 Roadmap

### Próximas Funcionalidades

- [ ] **Sistema de autenticação** (login/cadastro)
- [ ] **Dashboard administrativo** para proprietários
- [ ] **Sistema de favoritos** para usuários
- [ ] **Notificações push** e alertas
- [ ] **Integração com mapas** (Google Maps)
- [ ] **Sistema de avaliações** e reviews
- [ ] **Chat integrado** na plataforma
- [ ] **API REST** para backend
- [ ] **Progressive Web App** (PWA)
- [ ] **Aplicativo mobile** nativo

### Melhorias Técnicas Planejadas

- [ ] **Build system** (Vite/Webpack/Parcel)
- [ ] **Testes automatizados** (Jest, Cypress, Playwright)
- [ ] **Linting e formatação** (ESLint, Prettier)
- [ ] **TypeScript** migration
- [ ] **Service Worker** para offline
- [ ] **CDN integration** para assets
- [ ] **Database integration** (MongoDB/PostgreSQL)
- [ ] **CI/CD pipeline** (GitHub Actions)
- [ ] **Containerização** (Docker)

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Diretrizes de Contribuição

- Mantenha o código limpo e bem documentado
- Siga as convenções de nomenclatura estabelecidas
- Teste suas mudanças em múltiplos navegadores
- Atualize a documentação quando necessário
- Respeite a arquitetura modular implementada

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Contato

**Sergio Ferdinanda**
- 📧 Email: contato@alugaaqui.co.mz
- 📱 WhatsApp: [+258 85 732 0579](https://wa.me/258857320579)
- 🌐 Website: [alugaaqui.co.mz](https://alugaaqui.co.mz)
- 🐙 GitHub: [@sergioferdinanda](https://github.com/sergioferdinanda)

## 🙏 Agradecimentos

- Comunidade de desenvolvedores de Moçambique
- Fontes de inspiração: Airbnb, OLX, Imovirtual
- Tecnologias open source utilizadas
- Todos os colaboradores e usuários

---

<div align="center">

**Desenvolvido com ❤️ em Moçambique** 🇲🇿

⭐ Se este projeto te ajudou, dê uma estrela no GitHub!

[🐙 GitHub](https://github.com/sergioferdinanda/aluga-aqui) • [🌐 Website](https://alugaaqui.co.mz) • [📱 WhatsApp](https://wa.me/258857320579)

</div>