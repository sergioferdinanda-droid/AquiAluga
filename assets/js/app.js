/**
 * AlugaAqui - Plataforma de Aluguel de Imóveis
 * Arquivo Principal JavaScript
 * Versão: 1.0.0
 * Autor: Sergio Ferdinanda
 */

'use strict';

// ===========================================
// CONFIGURAÇÕES GLOBAIS
// ===========================================

const CONFIG = {
  VERSION: '1.0.0',
  AUTHOR: 'Sergio Ferdinanda',
  WHATSAPP: '+258857320579',
  EMAIL: 'contato@alugaaqui.co.mz',
  WEBSITE: 'https://alugaaqui.co.mz',

  // Configurações de API e Endpoints
  API: {
    BASE_URL: 'https://api.alugaaqui.co.mz',
    TIMEOUT: 5000
  },

  // Configurações de UI
  UI: {
    ALERT_DELAY: 600,
    MODAL_FADE_TIME: 300,
    SCROLL_OFFSET: 100
  },

  // Configurações de Analytics
  ANALYTICS: {
    ENABLED: true,
    TRACK_VIEWS: true,
    TRACK_CLICKS: true
  },

  // Configurações de Cache
  CACHE: {
    VERSION: 'v1.0.0',
    MAX_AGE: 86400000 // 24 horas
  }
};

// ===========================================
// UTILITÁRIOS GERAIS
// ===========================================

class Utils {
  /**
   * Verifica se um valor é válido (não null, undefined ou vazio)
   */
  static isValid(value) {
    return value !== null && value !== undefined && value !== '';
  }

  /**
   * Formata um número como moeda MZN
   */
  static formatCurrency(amount) {
    return new Intl.NumberFormat('pt-MZ', {
      style: 'currency',
      currency: 'MZN'
    }).format(amount);
  }

  /**
   * Formata uma data relativa (ex: "há 3 dias")
   */
  static formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'há 1 dia';
    if (diffDays < 7) return `há ${diffDays} dias`;
    if (diffDays < 30) return `há ${Math.floor(diffDays / 7)} semanas`;
    return `há ${Math.floor(diffDays / 30)} meses`;
  }

  /**
   * Anima um contador numérico
   */
  static animateCounter(element, target, duration = 2000) {
    const start = parseInt(element.textContent) || 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current).toLocaleString();
      }
    }, 16);
  }

  /**
   * Verifica se um elemento está visível na tela
   */
  static isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  /**
   * Anima entrada de elementos
   */
  static animateOnScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(element => {
      if (this.isElementInViewport(element)) {
        element.classList.add('animate-in');
      }
    });
  }
}

// ===========================================
// GERENCIADOR DE ANIMAÇÕES
// ===========================================

class AnimationManager {
  constructor() {
    this.animatedElements = new Set();
    this.init();
  }

  init() {
    this.setupScrollAnimations();
    this.setupCounterAnimations();
    this.setupHoverEffects();
  }

  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el);
    });
  }

  setupCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
          this.animatedElements.add(entry.target);
          const target = parseInt(entry.target.dataset.target) || 0;
          Utils.animateCounter(entry.target, target);
        }
      });
    });

    counters.forEach(counter => observer.observe(counter));
  }

  setupHoverEffects() {
    // Efeitos de hover para cards
    document.querySelectorAll('.card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.02)';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
      });
    });

    // Efeitos para botões
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-2px)';
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0)';
      });
    });
  }

  // Animação de entrada suave
  static fadeIn(element, duration = 500) {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = `all ${duration}ms ease-out`;

    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    });
  }

  // Animação de entrada com delay escalonado
  static staggerAnimation(elements, delay = 100) {
    elements.forEach((element, index) => {
      setTimeout(() => {
        this.fadeIn(element);
      }, index * delay);
    });
  }
}

  /**
   * Throttle para controlar frequência de execução
   */
  static throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }

  /**
   * Gera um ID único
   */
  static generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  /**
   * Verifica se está em dispositivo móvel
   */
  static isMobile() {
    return window.innerWidth <= 768;
  }

  /**
   * Copia texto para clipboard
   */
  static async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Fallback para browsers antigos
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        return true;
      } catch (fallbackErr) {
        return false;
      } finally {
        document.body.removeChild(textArea);
      }
    }
  }

  /**
   * Mostra notificação toast
   */
  static showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#48bb78' : type === 'error' ? '#e53e3e' : '#3182ce'};
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      font-weight: 500;
    `;

    document.body.appendChild(toast);

    // Anima entrada
    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
    }, 100);

    // Anima saída
    setTimeout(() => {
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, duration);
  }
}

// ===========================================
// GERENCIADOR DE ARMAZENAMENTO
// ===========================================

class StorageManager {
  constructor() {
    this.prefix = 'alugaAqui_';
  }

  /**
   * Salva dados no localStorage
   */
  set(key, value) {
    try {
      const data = {
        value,
        timestamp: Date.now(),
        version: CONFIG.VERSION
      };
      localStorage.setItem(this.prefix + key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Erro ao salvar no localStorage:', error);
      return false;
    }
  }

  /**
   * Recupera dados do localStorage
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(this.prefix + key);
      if (!item) return defaultValue;

      const data = JSON.parse(item);

      // Verifica se os dados são da versão atual
      if (data.version !== CONFIG.VERSION) {
        this.remove(key);
        return defaultValue;
      }

      return data.value;
    } catch (error) {
      console.error('Erro ao recuperar do localStorage:', error);
      return defaultValue;
    }
  }

  /**
   * Remove dados do localStorage
   */
  remove(key) {
    try {
      localStorage.removeItem(this.prefix + key);
      return true;
    } catch (error) {
      console.error('Erro ao remover do localStorage:', error);
      return false;
    }
  }

  /**
   * Limpa todos os dados da aplicação
   */
  clear() {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(this.prefix)) {
          localStorage.removeItem(key);
        }
      });
      return true;
    } catch (error) {
      console.error('Erro ao limpar localStorage:', error);
      return false;
    }
  }

  /**
   * Incrementa contador
   */
  increment(key, defaultValue = 0) {
    const current = this.get(key, defaultValue);
    const newValue = (typeof current === 'number') ? current + 1 : 1;
    this.set(key, newValue);
    return newValue;
  }
}

// ===========================================
// GERENCIADOR DE PERFORMANCE
// ===========================================

class PerformanceManager {
  constructor() {
    this.metrics = {};
    this.startTime = performance.now();
  }

  /**
   * Marca início de uma operação
   */
  start(operation) {
    this.metrics[operation] = {
      start: performance.now(),
      marks: []
    };
  }

  /**
   * Marca um ponto intermediário
   */
  mark(operation, point) {
    if (this.metrics[operation]) {
      this.metrics[operation].marks.push({
        point,
        time: performance.now()
      });
    }
  }

  /**
   * Finaliza uma operação e calcula métricas
   */
  end(operation) {
    if (!this.metrics[operation]) return null;

    const end = performance.now();
    const start = this.metrics[operation].start;
    const duration = end - start;

    const result = {
      operation,
      duration,
      start,
      end,
      marks: this.metrics[operation].marks
    };

    // Log para desenvolvimento
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Performance] ${operation}: ${duration.toFixed(2)}ms`);
    }

    delete this.metrics[operation];
    return result;
  }

  /**
   * Monitora uso de memória
   */
  getMemoryUsage() {
    if (performance.memory) {
      return {
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit
      };
    }
    return null;
  }

  /**
   * Registra métricas de carregamento da página
   */
  logPageLoadMetrics() {
    if (performance.timing) {
      const timing = performance.timing;
      const loadTime = timing.loadEventEnd - timing.navigationStart;
      const domReady = timing.domContentLoadedEventEnd - timing.navigationStart;

      console.log(`[Page Load] Total: ${loadTime}ms, DOM Ready: ${domReady}ms`);
    }
  }
}

// ===========================================
// GERENCIADOR DE EVENTOS
// ===========================================

class EventManager {
  constructor() {
    this.events = {};
  }

  /**
   * Registra um listener para um evento
   */
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  /**
   * Remove um listener
   */
  off(event, callback) {
    if (!this.events[event]) return;

    const index = this.events[event].indexOf(callback);
    if (index > -1) {
      this.events[event].splice(index, 1);
    }
  }

  /**
   * Dispara um evento
   */
  emit(event, data) {
    if (!this.events[event]) return;

    this.events[event].forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error(`Erro no callback do evento ${event}:`, error);
      }
    });
  }

  /**
   * Remove todos os listeners de um evento
   */
  removeAllListeners(event) {
    if (event) {
      delete this.events[event];
    } else {
      this.events = {};
    }
  }
}

// ===========================================
// SISTEMA DE ANALYTICS
// ===========================================

class AnalyticsManager {
  constructor() {
    this.enabled = CONFIG.ANALYTICS.ENABLED;
    this.events = [];
  }

  /**
   * Registra um evento
   */
  track(event, data = {}) {
    if (!this.enabled) return;

    const eventData = {
      event,
      data,
      timestamp: Date.now(),
      sessionId: this.getSessionId(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    this.events.push(eventData);

    // Em produção, enviaria para um serviço de analytics
    if (process.env.NODE_ENV === 'production') {
      this.sendToAnalytics(eventData);
    } else {
      console.log('[Analytics]', eventData);
    }
  }

  /**
   * Gera ou recupera ID da sessão
   */
  getSessionId() {
    let sessionId = sessionStorage.getItem('analytics_session_id');
    if (!sessionId) {
      sessionId = Utils.generateId();
      sessionStorage.setItem('analytics_session_id', sessionId);
    }
    return sessionId;
  }

  /**
   * Envia dados para serviço de analytics
   */
  sendToAnalytics(data) {
    // Implementação para enviar dados para analytics
    // Por exemplo: Google Analytics, Mixpanel, etc.
    try {
      // fetch(CONFIG.API.BASE_URL + '/analytics', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data)
      // });
    } catch (error) {
      console.error('Erro ao enviar analytics:', error);
    }
  }

  /**
   * Track de visualização de imóvel
   */
  trackPropertyView(propertyId) {
    this.track('property_view', { propertyId });
  }

  /**
   * Track de clique em contato
   */
  trackContactClick(propertyId, contactType) {
    this.track('contact_click', { propertyId, contactType });
  }

  /**
   * Track de uso de filtros
   */
  trackFilterUse(filters) {
    this.track('filter_use', { filters });
  }
}

// ===========================================
// INSTÂNCIAS GLOBAIS
// ===========================================

const storage = new StorageManager();
const performanceManager = new PerformanceManager();
const eventManager = new EventManager();
const analytics = new AnalyticsManager();

// ===========================================
// EXPORTAÇÃO PARA USO GLOBAL
// ===========================================

window.AlugaAqui = {
  CONFIG,
  Utils,
  Storage: storage,
  Performance: performanceManager,
  Events: eventManager,
  Analytics: analytics
};