/**
 * AlugaAqui - Configuração da Aplicação
 * Configurações globais e constantes
 */

window.APP_CONFIG = {
  // Informações da aplicação
  name: 'AlugaAqui',
  version: '1.0.0',
  author: 'Sergio Ferdinanda',
  description: 'Plataforma profissional para aluguel de imóveis em Moçambique',

  // URLs e endpoints
  urls: {
    whatsapp: 'https://wa.me/258857320579',
    email: 'contato@alugaaqui.co.mz',
    website: 'https://alugaaqui.co.mz',
    api: {
      base: 'https://api.alugaaqui.co.mz',
      properties: '/api/properties',
      analytics: '/api/analytics'
    }
  },

  // Configurações de contato
  contact: {
    phone: '+258857320579',
    email: 'contato@alugaaqui.co.mz',
    whatsapp: '258857320579'
  },

  // Configurações de UI/UX
  ui: {
    alertDelay: 600,
    modalFadeTime: 300,
    scrollOffset: 100,
    debounceDelay: 300,
    toastDuration: 3000
  },

  // Configurações de validação
  validation: {
    rules: {
      phone: {
        mozambique: /^(\+258|258|0)?[8-9][0-9]{7}$/
      },
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      price: {
        min: 0,
        max: 10000000
      }
    },
    messages: {
      required: 'Este campo é obrigatório',
      email: 'Email inválido',
      phone: 'Número de telefone moçambicano inválido',
      price: 'Preço deve ser maior que zero'
    }
  },

  // Configurações de filtros
  filters: {
    location: {
      placeholder: 'Ex: Maputo, Beira, Nampula...',
      options: ['Maputo', 'Beira', 'Nampula', 'Chimoio', 'Tete', 'Quelimane', 'Pemba', 'Inhambane', 'Xai-Xai', 'Maxixe']
    },
    type: {
      options: [
        { value: 'Quarto', label: 'Quarto' },
        { value: 'Casa T1', label: 'Casa T1' },
        { value: 'Casa T2', label: 'Casa T2' },
        { value: 'Casa T3', label: 'Casa T3' },
        { value: 'Apartamento', label: 'Apartamento' },
        { value: 'Cobertura', label: 'Cobertura' },
        { value: 'Moradia', label: 'Moradia' },
        { value: 'Terreno', label: 'Terreno' }
      ]
    },
    price: {
      min: 0,
      max: 100000,
      step: 1000,
      currency: 'MZN'
    },
    bedrooms: {
      min: 1,
      max: 10,
      options: [
        { value: 1, label: '1+ quarto' },
        { value: 2, label: '2+ quartos' },
        { value: 3, label: '3+ quartos' },
        { value: 4, label: '4+ quartos' },
        { value: 5, label: '5+ quartos' }
      ]
    }
  },

  // Configurações de propriedades
  properties: {
    itemsPerPage: 12,
    maxImages: 10,
    imageMaxSize: 5 * 1024 * 1024, // 5MB
    allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
    features: [
      'WiFi',
      'Ar condicionado',
      'Garagem',
      'Jardim',
      'Piscina',
      'Segurança 24h',
      'Elevador',
      'Mobiliado',
      'Vista para o mar',
      'Próximo ao centro',
      'Cozinha americana',
      'Área de serviço'
    ]
  },

  // Configurações de analytics
  analytics: {
    enabled: true,
    trackPageViews: true,
    trackPropertyViews: true,
    trackContactClicks: true,
    trackFilterUsage: true,
    trackErrors: true
  },

  // Configurações de cache
  cache: {
    version: 'v1.0.0',
    propertiesExpiry: 24 * 60 * 60 * 1000, // 24 horas
    imagesExpiry: 7 * 24 * 60 * 60 * 1000, // 7 dias
    userDataExpiry: 30 * 24 * 60 * 60 * 1000 // 30 dias
  },

  // Configurações de performance
  performance: {
    lazyLoadImages: true,
    preloadCritical: true,
    compressImages: true,
    enableServiceWorker: false, // Para futura implementação
    enablePWA: false // Para futura implementação
  },

  // Configurações de acessibilidade
  accessibility: {
    enableKeyboardNavigation: true,
    enableScreenReader: true,
    enableHighContrast: false,
    enableReducedMotion: false
  },

  // Configurações de internacionalização
  i18n: {
    locale: 'pt-MZ',
    currency: 'MZN',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    timezone: 'Africa/Maputo'
  },

  // Configurações de desenvolvimento
  development: {
    debug: false,
    logLevel: 'warn', // error, warn, info, debug
    enableConsole: true,
    mockAPI: false
  },

  // Configurações de produção
  production: {
    enableErrorReporting: true,
    enableAnalytics: true,
    compressAssets: true,
    enableCDN: false
  }
};

// Alias para facilitar acesso
window.CONFIG = window.APP_CONFIG;