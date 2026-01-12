/**
 * AlugaAqui - Componentes da Interface
 * Componentes Reutilizáveis da UI
 * Versão: 1.0.0
 */

'use strict';

// ===========================================
// COMPONENTE DE LOADING
// ===========================================

class LoadingScreen {
  constructor(options = {}) {
    this.options = {
      message: 'Carregando AlugaAqui...',
      subtitle: 'Preparando a melhor experiência para você',
      spinner: true,
      ...options
    };
    this.element = null;
  }

  /**
   * Renderiza o componente de loading
   */
  render() {
    const element = document.createElement('div');
    element.id = 'loading-screen';
    element.className = 'loading-screen';
    element.innerHTML = `
      <div class="loading-content">
        ${this.options.spinner ? '<div class="loading-spinner"></div>' : ''}
        <h2>${this.options.message}</h2>
        <p>${this.options.subtitle}</p>
      </div>
    `;

    this.element = element;
    return element;
  }

  /**
   * Mostra o loading screen
   */
  show() {
    if (!this.element) {
      document.body.appendChild(this.render());
    }
    this.element.style.display = 'flex';
    this.element.classList.remove('fade-out');
  }

  /**
   * Esconde o loading screen
   */
  hide() {
    if (this.element) {
      this.element.classList.add('fade-out');
      setTimeout(() => {
        this.element.style.display = 'none';
      }, AlugaAqui.CONFIG.UI.LOADING_FADE_TIME);
    }
  }

  /**
   * Remove completamente o loading screen
   */
  destroy() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
      this.element = null;
    }
  }
}

// ===========================================
// COMPONENTE DE MODAL
// ===========================================

class Modal {
  constructor(options = {}) {
    this.options = {
      size: 'medium', // small, medium, large, fullscreen
      closable: true,
      backdrop: true,
      ...options
    };
    this.element = null;
    this.isOpen = false;
  }

  /**
   * Renderiza o modal
   */
  render() {
    const element = document.createElement('div');
    element.className = `modal modal-${this.options.size}`;
    element.innerHTML = `
      <div class="modal-backdrop" onclick="${this.options.closable ? 'this.parentElement.modal.close()' : ''}"></div>
      <div class="modal-content">
        ${this.options.closable ? '<span class="modal-close" onclick="this.parentElement.parentElement.modal.close()">&times;</span>' : ''}
        <div class="modal-body">
          ${this.options.content || ''}
        </div>
      </div>
    `;

    element.modal = this;
    this.element = element;
    return element;
  }

  /**
   * Abre o modal
   */
  open() {
    if (!this.element) {
      document.body.appendChild(this.render());
    }

    this.element.style.display = 'block';
    this.isOpen = true;

    // Previne scroll do body
    document.body.style.overflow = 'hidden';

    // Animação de entrada
    setTimeout(() => {
      this.element.classList.add('modal-open');
    }, 10);

    AlugaAqui.Events.emit('modalOpened', this);
  }

  /**
   * Fecha o modal
   */
  close() {
    if (!this.element || !this.isOpen) return;

    this.element.classList.remove('modal-open');
    this.isOpen = false;

    // Restaura scroll do body
    document.body.style.overflow = '';

    setTimeout(() => {
      this.element.style.display = 'none';
      AlugaAqui.Events.emit('modalClosed', this);
    }, 300);
  }

  /**
   * Define o conteúdo do modal
   */
  setContent(content) {
    if (this.element) {
      const body = this.element.querySelector('.modal-body');
      if (body) {
        body.innerHTML = content;
      }
    }
    this.options.content = content;
  }

  /**
   * Destrói o modal
   */
  destroy() {
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
      this.element = null;
    }
  }
}

// ===========================================
// COMPONENTE DE TOAST
// ===========================================

class Toast {
  static show(message, type = 'info', duration = 3000) {
    AlugaAqui.Utils.showToast(message, type, duration);
  }

  static success(message, duration) {
    this.show(message, 'success', duration);
  }

  static error(message, duration) {
    this.show(message, 'error', duration);
  }

  static warning(message, duration) {
    this.show(message, 'warning', duration);
  }

  static info(message, duration) {
    this.show(message, 'info', duration);
  }
}

// ===========================================
// COMPONENTE DE NAVEGAÇÃO
// ===========================================

class Navigation {
  constructor() {
    this.isOpen = false;
    this.init();
  }

  /**
   * Inicializa a navegação
   */
  init() {
    this.bindEvents();
  }

  /**
   * Vincula eventos da navegação
   */
  bindEvents() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    const overlay = document.getElementById('nav-overlay');

    if (toggle) {
      toggle.addEventListener('click', () => this.toggle());
    }

    if (overlay) {
      overlay.addEventListener('click', () => this.close());
    }

    // Fecha menu ao clicar em link
    if (menu) {
      menu.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav-link')) {
          this.close();
        }
      });
    }

    // Fecha menu ao redimensionar para desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && this.isOpen) {
        this.close();
      }
    });
  }

  /**
   * Alterna estado do menu
   */
  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  /**
   * Abre o menu
   */
  open() {
    const menu = document.getElementById('nav-menu');
    const overlay = document.getElementById('nav-overlay');
    const toggle = document.getElementById('nav-toggle');

    if (menu) menu.classList.add('open');
    if (overlay) overlay.classList.add('show');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');

    this.isOpen = true;
    document.body.style.overflow = 'hidden';

    AlugaAqui.Events.emit('navigationOpened');
  }

  /**
   * Fecha o menu
   */
  close() {
    const menu = document.getElementById('nav-menu');
    const overlay = document.getElementById('nav-overlay');
    const toggle = document.getElementById('nav-toggle');

    if (menu) menu.classList.remove('open');
    if (overlay) overlay.classList.remove('show');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');

    this.isOpen = false;
    document.body.style.overflow = '';

    AlugaAqui.Events.emit('navigationClosed');
  }

  /**
   * Navega para uma seção
   */
  navigateTo(sectionId, offset = 80) {
    const element = document.getElementById(sectionId);
    if (element) {
      const top = element.offsetTop - offset;
      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    }
    this.close();
  }
}

// ===========================================
// COMPONENTE DE FORMULÁRIO
// ===========================================

class Form {
  constructor(formElement, options = {}) {
    this.element = formElement;
    this.options = {
      validate: true,
      showErrors: true,
      ...options
    };
    this.fields = {};
    this.errors = {};
    this.init();
  }

  /**
   * Inicializa o formulário
   */
  init() {
    this.findFields();
    this.bindEvents();
  }

  /**
   * Encontra campos do formulário
   */
  findFields() {
    const inputs = this.element.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      if (input.name) {
        this.fields[input.name] = input;
      }
    });
  }

  /**
   * Vincula eventos do formulário
   */
  bindEvents() {
    // Validação em tempo real
    Object.values(this.fields).forEach(field => {
      field.addEventListener('blur', () => this.validateField(field.name));
      field.addEventListener('input', () => {
        if (this.errors[field.name]) {
          this.clearFieldError(field.name);
        }
      });
    });

    // Submissão
    this.element.addEventListener('submit', (e) => {
      e.preventDefault();
      this.submit();
    });
  }

  /**
   * Valida um campo específico
   */
  validateField(fieldName) {
    const field = this.fields[fieldName];
    if (!field) return true;

    const value = field.value.trim();
    let isValid = true;
    let error = '';

    // Validações básicas
    switch (field.type) {
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value && !emailRegex.test(value)) {
          isValid = false;
          error = 'Email inválido';
        }
        break;

      case 'tel':
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (value && !phoneRegex.test(value)) {
          isValid = false;
          error = 'Telefone inválido';
        }
        break;

      case 'number':
        if (field.min && value < field.min) {
          isValid = false;
          error = `Valor mínimo: ${field.min}`;
        }
        if (field.max && value > field.max) {
          isValid = false;
          error = `Valor máximo: ${field.max}`;
        }
        break;
    }

    // Required
    if (field.required && !value) {
      isValid = false;
      error = 'Campo obrigatório';
    }

    // Validações customizadas
    if (field.dataset.validate) {
      const customValidation = this.customValidation(field.dataset.validate, value);
      if (!customValidation.valid) {
        isValid = false;
        error = customValidation.error;
      }
    }

    if (!isValid) {
      this.errors[fieldName] = error;
      this.showFieldError(fieldName, error);
    } else {
      delete this.errors[fieldName];
      this.clearFieldError(fieldName);
    }

    return isValid;
  }

  /**
   * Validações customizadas
   */
  customValidation(type, value) {
    switch (type) {
      case 'moz-phone':
        const mozPhoneRegex = /^(\+258|258|0)?[8-9][0-9]{7}$/;
        return {
          valid: !value || mozPhoneRegex.test(value.replace(/\s/g, '')),
          error: 'Número de telefone moçambicano inválido'
        };

      case 'price':
        return {
          valid: !value || (parseFloat(value) > 0),
          error: 'Preço deve ser maior que zero'
        };

      default:
        return { valid: true };
    }
  }

  /**
   * Mostra erro de campo
   */
  showFieldError(fieldName, error) {
    if (!this.options.showErrors) return;

    const field = this.fields[fieldName];
    if (!field) return;

    field.classList.add('error');

    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'field-error';
      field.parentNode.appendChild(errorElement);
    }
    errorElement.textContent = error;
  }

  /**
   * Limpa erro de campo
   */
  clearFieldError(fieldName) {
    const field = this.fields[fieldName];
    if (!field) return;

    field.classList.remove('error');

    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
      errorElement.parentNode.removeChild(errorElement);
    }
  }

  /**
   * Valida todo o formulário
   */
  validate() {
    let isValid = true;
    Object.keys(this.fields).forEach(fieldName => {
      if (!this.validateField(fieldName)) {
        isValid = false;
      }
    });
    return isValid;
  }

  /**
   * Obtém dados do formulário
   */
  getData() {
    const data = {};
    Object.keys(this.fields).forEach(fieldName => {
      const field = this.fields[fieldName];
      if (field.type === 'checkbox') {
        data[fieldName] = field.checked;
      } else if (field.type === 'number') {
        data[fieldName] = field.value ? parseFloat(field.value) : 0;
      } else {
        data[fieldName] = field.value.trim();
      }
    });
    return data;
  }

  /**
   * Define dados do formulário
   */
  setData(data) {
    Object.keys(data).forEach(fieldName => {
      const field = this.fields[fieldName];
      if (field) {
        if (field.type === 'checkbox') {
          field.checked = data[fieldName];
        } else {
          field.value = data[fieldName];
        }
      }
    });
  }

  /**
   * Submete o formulário
   */
  async submit() {
    if (!this.validate()) {
      Toast.error('Por favor, corrija os erros no formulário');
      return;
    }

    const data = this.getData();

    try {
      this.element.classList.add('loading');

      // Simula envio (substitua por chamada real da API)
      await this.submitData(data);

      Toast.success('Dados enviados com sucesso!');
      this.reset();

      if (this.options.onSuccess) {
        this.options.onSuccess(data);
      }

    } catch (error) {
      Toast.error(error.message || 'Erro ao enviar dados');
      console.error('Erro no formulário:', error);

      if (this.options.onError) {
        this.options.onError(error);
      }
    } finally {
      this.element.classList.remove('loading');
    }
  }

  /**
   * Envia dados (método a ser sobrescrito)
   */
  async submitData(data) {
    // Simula delay de rede
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simula validação no servidor
    if (Math.random() < 0.1) { // 10% de chance de erro
      throw new Error('Erro simulado no servidor');
    }

    console.log('Dados enviados:', data);
  }

  /**
   * Reseta o formulário
   */
  reset() {
    this.element.reset();
    this.errors = {};
    this.element.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    this.element.querySelectorAll('.field-error').forEach(el => el.parentNode.removeChild(el));
  }

  /**
   * Destrói o formulário
   */
  destroy() {
    // Remove event listeners se necessário
    this.fields = {};
    this.errors = {};
  }
}

// ===========================================
// COMPONENTE DE CAROUSEL
// ===========================================

class Carousel {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      autoplay: false,
      interval: 5000,
      showDots: true,
      showArrows: true,
      ...options
    };
    this.currentIndex = 0;
    this.slides = [];
    this.dots = [];
    this.interval = null;
    this.init();
  }

  /**
   * Inicializa o carousel
   */
  init() {
    this.findSlides();
    this.createNavigation();
    this.bindEvents();
    this.showSlide(0);

    if (this.options.autoplay) {
      this.startAutoplay();
    }
  }

  /**
   * Encontra slides no elemento
   */
  findSlides() {
    this.slides = Array.from(this.element.children);
    this.slides.forEach((slide, index) => {
      slide.classList.add('carousel-slide');
      slide.style.display = index === 0 ? 'block' : 'none';
    });
  }

  /**
   * Cria navegação (dots e arrows)
   */
  createNavigation() {
    // Container de navegação
    const nav = document.createElement('div');
    nav.className = 'carousel-nav';

    // Dots
    if (this.options.showDots) {
      const dotsContainer = document.createElement('div');
      dotsContainer.className = 'carousel-dots';

      this.slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => this.showSlide(index);
        dotsContainer.appendChild(dot);
        this.dots.push(dot);
      });

      nav.appendChild(dotsContainer);
    }

    // Arrows
    if (this.options.showArrows) {
      const prevBtn = document.createElement('button');
      prevBtn.className = 'carousel-arrow carousel-prev';
      prevBtn.innerHTML = '‹';
      prevBtn.onclick = () => this.prev();

      const nextBtn = document.createElement('button');
      nextBtn.className = 'carousel-arrow carousel-next';
      nextBtn.innerHTML = '›';
      nextBtn.onclick = () => this.next();

      nav.appendChild(prevBtn);
      nav.appendChild(nextBtn);
    }

    this.element.appendChild(nav);
  }

  /**
   * Vincula eventos
   */
  bindEvents() {
    // Pause autoplay on hover
    if (this.options.autoplay) {
      this.element.addEventListener('mouseenter', () => this.stopAutoplay());
      this.element.addEventListener('mouseleave', () => this.startAutoplay());
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });
  }

  /**
   * Mostra slide específico
   */
  showSlide(index) {
    // Valida índice
    if (index < 0) index = this.slides.length - 1;
    if (index >= this.slides.length) index = 0;

    // Esconde slide atual
    this.slides[this.currentIndex].style.display = 'none';

    // Mostra novo slide
    this.slides[index].style.display = 'block';

    // Atualiza dots
    if (this.options.showDots) {
      this.dots[this.currentIndex].classList.remove('active');
      this.dots[index].classList.add('active');
    }

    this.currentIndex = index;
    AlugaAqui.Events.emit('carouselSlideChanged', { index, total: this.slides.length });
  }

  /**
   * Vai para slide anterior
   */
  prev() {
    this.showSlide(this.currentIndex - 1);
  }

  /**
   * Vai para próximo slide
   */
  next() {
    this.showSlide(this.currentIndex + 1);
  }

  /**
   * Inicia autoplay
   */
  startAutoplay() {
    this.stopAutoplay();
    this.interval = setInterval(() => this.next(), this.options.interval);
  }

  /**
   * Para autoplay
   */
  stopAutoplay() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  /**
   * Destrói o carousel
   */
  destroy() {
    this.stopAutoplay();
    // Remove event listeners se necessário
  }
}

// ===========================================
// INICIALIZAÇÃO DOS COMPONENTES
// ===========================================

document.addEventListener('DOMContentLoaded', () => {
  // Inicializa navegação
  const navigation = new Navigation();
  window.navigation = navigation;

  // Inicializa modais se existirem
  const modalTriggers = document.querySelectorAll('[data-modal]');
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modalId = trigger.dataset.modal;
      const modalElement = document.getElementById(modalId);
      if (modalElement) {
        const modal = new Modal();
        modal.element = modalElement;
        modal.open();
      }
    });
  });

  // Inicializa formulários
  const forms = document.querySelectorAll('form[data-validate]');
  forms.forEach(formElement => {
    const form = new Form(formElement, {
      onSuccess: (data) => {
        console.log('Formulário enviado:', data);
        // Lógica adicional de sucesso
      },
      onError: (error) => {
        console.error('Erro no formulário:', error);
      }
    });
  });

  // Inicializa carousels
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(element => {
    new Carousel(element);
  });
});

// ===========================================
// EXPORTAÇÃO PARA USO GLOBAL
// ===========================================

window.Modal = Modal;
window.Toast = Toast;
window.Navigation = Navigation;
window.Form = Form;
window.Carousel = Carousel;