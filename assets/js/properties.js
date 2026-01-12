/**
 * AlugaAqui - Gerenciador de Propriedades
 * Sistema de Gestão de Imóveis
 * Versão: 1.0.0
 */

'use strict';

// ===========================================
// MODELO DE PROPRIEDADE
// ===========================================

class Property {
  constructor(data) {
    this.id = data.id || AlugaAqui.Utils.generateId();
    this.owner = data.owner || '';
    this.type = data.type || '';
    this.location = data.location || '';
    this.price = data.price || 0;
    this.contact = data.contact || '';
    this.bedrooms = data.bedrooms || 0;
    this.area = data.area || 0;
    this.images = Array.isArray(data.images) ? data.images : [];
    this.description = data.description || '';
    this.features = Array.isArray(data.features) ? data.features : [];
    this.status = data.status || 'available'; // available, rented, reserved
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
    this.views = data.views || 0;
  }

  /**
   * Formata o preço para exibição
   */
  getFormattedPrice() {
    return AlugaAqui.Utils.formatCurrency(this.price);
  }

  /**
   * Retorna tempo relativo da última atualização
   */
  getRelativeUpdateTime() {
    return AlugaAqui.Utils.formatRelativeTime(this.updatedAt);
  }

  /**
   * Incrementa contador de visualizações
   */
  incrementViews() {
    this.views = AlugaAqui.Storage.increment(`views_${this.id}`, 0);
    return this.views;
  }

  /**
   * Verifica se a propriedade está disponível
   */
  isAvailable() {
    return this.status === 'available';
  }

  /**
   * Gera URL do WhatsApp para contato
   */
  getWhatsAppUrl() {
    const message = encodeURIComponent(
      `Olá! Vi seu anúncio no AlugaAqui sobre ${this.type} em ${this.location}. Gostaria de mais informações.`
    );
    return `https://wa.me/258${this.contact}?text=${message}`;
  }

  /**
   * Valida dados da propriedade
   */
  validate() {
    const errors = [];

    if (!this.owner.trim()) errors.push('Proprietário é obrigatório');
    if (!this.type.trim()) errors.push('Tipo é obrigatório');
    if (!this.location.trim()) errors.push('Localização é obrigatória');
    if (this.price <= 0) errors.push('Preço deve ser maior que zero');
    if (!this.contact.trim()) errors.push('Contato é obrigatório');
    if (this.bedrooms < 0) errors.push('Número de quartos inválido');
    if (this.area <= 0) errors.push('Área deve ser maior que zero');
    if (this.images.length === 0) errors.push('Pelo menos uma imagem é obrigatória');

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Converte para objeto simples (para JSON)
   */
  toJSON() {
    return {
      id: this.id,
      owner: this.owner,
      type: this.type,
      location: this.location,
      price: this.price,
      contact: this.contact,
      bedrooms: this.bedrooms,
      area: this.area,
      images: this.images,
      description: this.description,
      features: this.features,
      status: this.status,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      views: this.views
    };
  }
}

// ===========================================
// GERENCIADOR DE PROPRIEDADES
// ===========================================

class PropertyManager {
  constructor() {
    this.properties = [];
    this.filteredProperties = [];
    this.currentFilters = {};
    this.currentPage = 1;
    this.itemsPerPage = 12;
    this.loadProperties();
  }

  /**
   * Carrega propriedades do armazenamento
   */
  loadProperties() {
    AlugaAqui.Performance.start('load_properties');

    // Carrega dados padrão se não houver dados salvos
    const savedProperties = AlugaAqui.Storage.get('properties', null);
    if (savedProperties) {
      this.properties = savedProperties.map(data => new Property(data));
    } else {
      // Dados padrão para demonstração
      this.properties = this.getDefaultProperties().map(data => new Property(data));
      this.saveProperties();
    }

    AlugaAqui.Performance.end('load_properties');
  }

  /**
   * Salva propriedades no armazenamento
   */
  saveProperties() {
    const data = this.properties.map(property => property.toJSON());
    AlugaAqui.Storage.set('properties', data);
  }

  /**
   * Retorna propriedades padrão para demonstração
   */
  getDefaultProperties() {
    return [
      {
        owner: "Sr. Delio Nhantumbo",
        type: "Quarto",
        location: "Maputo",
        price: 3000,
        contact: "840000000",
        bedrooms: 1,
        area: 25,
        images: [
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400",
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400"
        ],
        description: "Quarto confortável em prédio residencial",
        features: ["WiFi", "Cozinha compartilhada"],
        status: "available",
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        owner: "Dona Ferdinanda",
        type: "Casa T2",
        location: "Inhambane",
        price: 8500,
        contact: "870000000",
        bedrooms: 2,
        area: 80,
        images: [
          "https://images.unsplash.com/photo-1572120360610-d971b9b78825?w=400",
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400"
        ],
        description: "Casa familiar com jardim",
        features: ["Jardim", "Garagem", "Cozinha americana"],
        status: "available",
        updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        owner: "Sr. Carmon da Nanda",
        type: "Apartamento",
        location: "Maputo",
        price: 15000,
        contact: "860000000",
        bedrooms: 3,
        area: 120,
        images: [
          "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=400"
        ],
        description: "Apartamento moderno no centro",
        features: ["Vista para o mar", "Elevador", "Segurança 24h"],
        status: "available",
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
  }

  /**
   * Adiciona uma nova propriedade
   */
  addProperty(propertyData) {
    const property = new Property(propertyData);
    const validation = property.validate();

    if (!validation.isValid) {
      throw new Error(`Dados inválidos: ${validation.errors.join(', ')}`);
    }

    this.properties.push(property);
    this.saveProperties();

    AlugaAqui.Analytics.track('property_added', { propertyId: property.id });
    AlugaAqui.Events.emit('propertyAdded', property);

    return property;
  }

  /**
   * Atualiza uma propriedade existente
   */
  updateProperty(id, updates) {
    const index = this.properties.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Propriedade não encontrada');
    }

    const property = this.properties[index];
    Object.assign(property, updates, { updatedAt: new Date().toISOString() });

    const validation = property.validate();
    if (!validation.isValid) {
      throw new Error(`Dados inválidos: ${validation.errors.join(', ')}`);
    }

    this.saveProperties();

    AlugaAqui.Analytics.track('property_updated', { propertyId: id });
    AlugaAqui.Events.emit('propertyUpdated', property);

    return property;
  }

  /**
   * Remove uma propriedade
   */
  removeProperty(id) {
    const index = this.properties.findIndex(p => p.id === id);
    if (index === -1) {
      return false;
    }

    const property = this.properties[index];
    this.properties.splice(index, 1);
    this.saveProperties();

    // Remove dados relacionados
    AlugaAqui.Storage.remove(`views_${id}`);

    AlugaAqui.Analytics.track('property_removed', { propertyId: id });
    AlugaAqui.Events.emit('propertyRemoved', property);

    return true;
  }

  /**
   * Busca propriedade por ID
   */
  getProperty(id) {
    return this.properties.find(p => p.id === id) || null;
  }

  /**
   * Retorna todas as propriedades
   */
  getAllProperties() {
    return [...this.properties];
  }

  /**
   * Aplica filtros às propriedades
   */
  filterProperties(filters = {}) {
    AlugaAqui.Performance.start('filter_properties');

    this.currentFilters = filters;
    let filtered = [...this.properties];

    // Filtro por localização
    if (filters.location) {
      const locationFilter = filters.location.toLowerCase();
      filtered = filtered.filter(p =>
        p.location.toLowerCase().includes(locationFilter)
      );
    }

    // Filtro por tipo
    if (filters.type) {
      filtered = filtered.filter(p => p.type === filters.type);
    }

    // Filtro por preço mínimo
    if (filters.minPrice > 0) {
      filtered = filtered.filter(p => p.price >= filters.minPrice);
    }

    // Filtro por preço máximo
    if (filters.maxPrice > 0) {
      filtered = filtered.filter(p => p.price <= filters.maxPrice);
    }

    // Filtro por número de quartos
    if (filters.bedrooms > 0) {
      filtered = filtered.filter(p => p.bedrooms >= filters.bedrooms);
    }

    // Filtro por status
    if (filters.status) {
      filtered = filtered.filter(p => p.status === filters.status);
    }

    this.filteredProperties = filtered;

    AlugaAqui.Analytics.trackFilterUse(filters);
    AlugaAqui.Performance.end('filter_properties');

    return filtered;
  }

  /**
   * Retorna propriedades paginadas
   */
  getPaginatedProperties(page = 1, perPage = this.itemsPerPage) {
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const properties = this.filteredProperties.length > 0
      ? this.filteredProperties
      : this.properties;

    return {
      items: properties.slice(start, end),
      total: properties.length,
      page,
      perPage,
      totalPages: Math.ceil(properties.length / perPage)
    };
  }

  /**
   * Registra visualização de propriedade
   */
  trackPropertyView(propertyId) {
    const property = this.getProperty(propertyId);
    if (property) {
      property.incrementViews();
      AlugaAqui.Analytics.trackPropertyView(propertyId);
    }
  }

  /**
   * Registra clique em contato
   */
  trackContactClick(propertyId, contactType = 'whatsapp') {
    AlugaAqui.Analytics.trackContactClick(propertyId, contactType);
  }

  /**
   * Estatísticas das propriedades
   */
  getStatistics() {
    const stats = {
      total: this.properties.length,
      available: this.properties.filter(p => p.isAvailable()).length,
      rented: this.properties.filter(p => p.status === 'rented').length,
      reserved: this.properties.filter(p => p.status === 'reserved').length,
      totalViews: this.properties.reduce((sum, p) => sum + p.views, 0),
      averagePrice: 0,
      priceRange: { min: 0, max: 0 }
    };

    if (this.properties.length > 0) {
      const prices = this.properties.map(p => p.price);
      stats.averagePrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;
      stats.priceRange.min = Math.min(...prices);
      stats.priceRange.max = Math.max(...prices);
    }

    return stats;
  }
}

// ===========================================
// COMPONENTE DE CARD DE PROPRIEDADE
// ===========================================

class PropertyCard {
  constructor(property, options = {}) {
    this.property = property;
    this.options = {
      showViews: true,
      showContact: true,
      lazyLoad: true,
      ...options
    };
  }

  /**
   * Renderiza o card da propriedade
   */
  render() {
    const element = document.createElement('div');
    element.className = 'property-card';
    element.dataset.propertyId = this.property.id;

    element.innerHTML = `
      <div class="property-images">
        ${this.renderImages()}
        ${this.renderStatusBadge()}
      </div>
      <div class="property-content">
        <div class="property-header">
          <span class="badge badge-primary">${this.property.type}</span>
          ${this.options.showViews ? this.renderViews() : ''}
        </div>
        <div class="property-info">
          <div class="property-owner">👤 ${this.property.owner}</div>
          <div class="property-location">📍 ${this.property.location}</div>
          <div class="property-details">🏠 ${this.property.bedrooms} quartos | ${this.property.area}m²</div>
          <div class="property-price">${this.property.getFormattedPrice()}</div>
          <div class="property-contact">📞 ${this.property.contact}</div>
          <div class="property-updated">${this.property.getRelativeUpdateTime()}</div>
        </div>
        ${this.options.showContact ? this.renderActions() : ''}
      </div>
    `;

    this.attachEventListeners(element);
    return element;
  }

  /**
   * Renderiza imagens da propriedade
   */
  renderImages() {
    if (this.property.images.length === 0) {
      return '<div class="property-image-placeholder">🏠</div>';
    }

    return this.property.images.map((image, index) =>
      `<img src="${image}"
           alt="Propriedade em ${this.property.location}"
           class="property-image"
           ${this.options.lazyLoad && index > 0 ? 'loading="lazy"' : ''}
           onclick="PropertyUI.openImageModal('${image}', '${this.property.location}')">`
    ).join('');
  }

  /**
   * Renderiza badge de status
   */
  renderStatusBadge() {
    const statusText = {
      available: 'Disponível',
      rented: 'Alugado',
      reserved: 'Reservado'
    };

    return `<div class="property-status ${this.property.status}">
      ${statusText[this.property.status] || 'Indisponível'}
    </div>`;
  }

  /**
   * Renderiza contador de visualizações
   */
  renderViews() {
    return `<div class="property-views">
      <span class="view-count">${this.property.views}</span> visualizações
    </div>`;
  }

  /**
   * Renderiza ações do card
   */
  renderActions() {
    return `
      <div class="property-actions">
        <a href="${this.property.getWhatsAppUrl()}"
           class="btn btn-primary"
           target="_blank"
           onclick="propertyManager.trackContactClick('${this.property.id}', 'whatsapp')">
          <span>📱</span> Falar no WhatsApp
        </a>
      </div>
    `;
  }

  /**
   * Anexa event listeners ao card
   */
  attachEventListeners(element) {
    // Track de visualização quando o card entra na viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          propertyManager.trackPropertyView(this.property.id);
          observer.disconnect();
        }
      });
    });

    observer.observe(element);
  }
}

// ===========================================
// INTERFACE DO USUÁRIO PARA PROPRIEDADES
// ===========================================

class PropertyUI {
  constructor() {
    this.propertyManager = new PropertyManager();
    this.currentFilters = {};
    this.currentPage = 1;
    this.init();
  }

  /**
   * Inicializa a interface
   */
  init() {
    this.bindEvents();
    this.renderProperties();
    this.updateStatistics();
  }

  /**
   * Vincula eventos da interface
   */
  bindEvents() {
    // Filtros
    const filterBtn = document.getElementById('filter-btn');
    if (filterBtn) {
      filterBtn.addEventListener('click', () => this.applyFilters());
    }

    // Busca em tempo real
    const searchInputs = ['filter-location', 'filter-type', 'filter-min-price', 'filter-max-price'];
    searchInputs.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        element.addEventListener('input', AlugaAqui.Utils.debounce(() => this.applyFilters(), 300));
      }
    });

    // Eventos do gerenciador de propriedades
    AlugaAqui.Events.on('propertyAdded', () => this.renderProperties());
    AlugaAqui.Events.on('propertyUpdated', () => this.renderProperties());
    AlugaAqui.Events.on('propertyRemoved', () => this.renderProperties());
  }

  /**
   * Aplica filtros e re-renderiza propriedades
   */
  applyFilters() {
    const filters = {
      location: document.getElementById('filter-location')?.value || '',
      type: document.getElementById('filter-type')?.value || '',
      minPrice: parseInt(document.getElementById('filter-min-price')?.value) || 0,
      maxPrice: parseInt(document.getElementById('filter-max-price')?.value) || 0,
      bedrooms: parseInt(document.getElementById('filter-bedrooms')?.value) || 0,
      status: document.getElementById('filter-status')?.value || ''
    };

    this.currentFilters = filters;
    this.propertyManager.filterProperties(filters);
    this.currentPage = 1;
    this.renderProperties();
  }

  /**
   * Renderiza propriedades na interface
   */
  renderProperties() {
    const container = document.getElementById('properties-container');
    if (!container) return;

    AlugaAqui.Performance.start('render_properties');

    const { items, total, totalPages } = this.propertyManager.getPaginatedProperties(this.currentPage);

    if (items.length === 0) {
      container.innerHTML = this.renderEmptyState();
      return;
    }

    const cards = items.map(property => {
      const card = new PropertyCard(property);
      return card.render().outerHTML;
    }).join('');

    container.innerHTML = `
      <div class="properties-grid">
        ${cards}
      </div>
      ${totalPages > 1 ? this.renderPagination(totalPages) : ''}
    `;

    AlugaAqui.Performance.end('render_properties');
  }

  /**
   * Renderiza estado vazio
   */
  renderEmptyState() {
    return `
      <div class="properties-empty">
        <div class="properties-empty-icon">🏠</div>
        <h3 class="properties-empty-title">Nenhum imóvel encontrado</h3>
        <p class="properties-empty-text">
          Tente ajustar os filtros ou volte mais tarde para ver novos anúncios.
        </p>
        <button class="btn btn-secondary" onclick="propertyUI.clearFilters()">
          Limpar Filtros
        </button>
      </div>
    `;
  }

  /**
   * Renderiza paginação
   */
  renderPagination(totalPages) {
    let pagination = '<div class="pagination">';

    // Anterior
    if (this.currentPage > 1) {
      pagination += `<a href="#" class="pagination-item" onclick="propertyUI.goToPage(${this.currentPage - 1})">‹</a>`;
    }

    // Páginas
    for (let i = 1; i <= totalPages; i++) {
      if (i === this.currentPage) {
        pagination += `<span class="pagination-item active">${i}</span>`;
      } else if (i === 1 || i === totalPages || Math.abs(i - this.currentPage) <= 2) {
        pagination += `<a href="#" class="pagination-item" onclick="propertyUI.goToPage(${i})">${i}</a>`;
      } else if (i === this.currentPage - 3 || i === this.currentPage + 3) {
        pagination += '<span class="pagination-item">...</span>';
      }
    }

    // Próximo
    if (this.currentPage < totalPages) {
      pagination += `<a href="#" class="pagination-item" onclick="propertyUI.goToPage(${this.currentPage + 1})">›</a>`;
    }

    pagination += '</div>';
    return pagination;
  }

  /**
   * Vai para uma página específica
   */
  goToPage(page) {
    this.currentPage = page;
    this.renderProperties();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Limpa todos os filtros
   */
  clearFilters() {
    const filterInputs = document.querySelectorAll('#filters input, #filters select');
    filterInputs.forEach(input => {
      if (input.type === 'number') {
        input.value = '';
      } else {
        input.value = '';
      }
    });

    this.currentFilters = {};
    this.propertyManager.filterProperties({});
    this.renderProperties();
  }

  /**
   * Atualiza estatísticas na interface
   */
  updateStatistics() {
    const stats = this.propertyManager.getStatistics();

    // Atualiza elementos de estatísticas se existirem
    const statsElements = {
      'stats-total': stats.total,
      'stats-available': stats.available,
      'stats-views': stats.totalViews
    };

    Object.entries(statsElements).forEach(([id, value]) => {
      const element = document.getElementById(id);
      if (element) {
        element.textContent = value.toLocaleString();
      }
    });
  }

  /**
   * Abre modal de imagem
   */
  static openImageModal(imageSrc, alt) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-image');

    if (modal && modalImg) {
      modalImg.src = imageSrc;
      modalImg.alt = alt;
      modal.style.display = 'block';
    }
  }

  /**
   * Fecha modal de imagem
   */
  static closeImageModal() {
    const modal = document.getElementById('image-modal');
    if (modal) {
      modal.style.display = 'none';
    }
  }
}

// ===========================================
// INSTÂNCIAS GLOBAIS
// ===========================================

let propertyManager;
let propertyUI;

// Inicialização quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  propertyManager = new PropertyManager();
  propertyUI = new PropertyUI();

  // Torna disponível globalmente
  window.propertyManager = propertyManager;
  window.propertyUI = propertyUI;
});

// ===========================================
// EXPORTAÇÃO PARA USO GLOBAL
// ===========================================

window.PropertyManager = PropertyManager;
window.PropertyCard = PropertyCard;
window.PropertyUI = PropertyUI;