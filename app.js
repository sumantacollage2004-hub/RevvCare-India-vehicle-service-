// Car Database Grouped by Country of Origin
const GLOBAL_CAR_DATABASE = {
  india: {
    maruti: {
      name: 'Maruti Suzuki',
      models: ['Swift', 'Baleno', 'Brezza', 'Ertiga', 'Grand Vitara', 'Dzire']
    },
    tata: {
      name: 'Tata Motors',
      models: ['Nexon', 'Safari', 'Harrier', 'Punch', 'Altroz', 'Tiago']
    },
    mahindra: {
      name: 'Mahindra',
      models: ['Thar', 'XUV700', 'Scorpio-N', 'Bolero', 'Thar Roxx', 'Scorpio Classic']
    }
  },
  germany: {
    bmw: {
      name: 'BMW',
      models: ['3-Series', '5-Series', '7-Series', 'X1', 'X5', 'M4 Competition']
    },
    mercedes: {
      name: 'Mercedes-Benz',
      models: ['C-Class', 'E-Class', 'S-Class', 'GLA', 'GLC', 'AMG GLE']
    },
    audi: {
      name: 'Audi',
      models: ['A4', 'A6', 'Q3', 'Q5', 'Q7', 'e-tron']
    },
    volkswagen: {
      name: 'Volkswagen',
      models: ['Virtus', 'Taigun', 'Tiguan', 'Polo']
    }
  },
  japan: {
    toyota: {
      name: 'Toyota',
      models: ['Fortuner', 'Innova Hycross', 'Glanza', 'Urban Cruiser', 'Camry', 'Hilux']
    },
    honda: {
      name: 'Honda',
      models: ['City', 'Amaze', 'Elevate', 'Civic', 'Jazz']
    },
    nissan: {
      name: 'Nissan',
      models: ['Magnite', 'Kicks', 'X-Trail', 'GT-R']
    }
  },
  usa: {
    ford: {
      name: 'Ford',
      models: ['Mustang GT', 'Endeavour', 'EcoSport', 'Figo']
    },
    jeep: {
      name: 'Jeep',
      models: ['Compass', 'Meridian', 'Wrangler Rubicon', 'Grand Cherokee']
    },
    tesla: {
      name: 'Tesla',
      models: ['Model 3 Dual Motor', 'Model Y Long Range', 'Model S Plaid', 'Model X']
    }
  },
  korea: {
    hyundai: {
      name: 'Hyundai',
      models: ['Creta', 'i20 N-Line', 'Verna', 'Venue', 'Tucson', 'Exter']
    },
    kia: {
      name: 'Kia',
      models: ['Seltos', 'Sonet', 'Carens', 'Carnival', 'EV6']
    }
  }
};

// Symptom Diagnosis Database mapping
const SYMPTOM_DIAGNOSTICS = {
  brakes: {
    title: 'BRAKING SYSTEM FAULT DEGRADATION',
    severity: 'HIGH WARNING',
    recommendService: 'brakes',
    recommendServiceName: 'Brake Overhaul & Calibration',
    parts: 'Brembo Ceramic Front Brake Pads',
    partCost: 1999,
    details: 'Inspection indicates front rotor micro-grooving and pad wear index > 85%. Urgent caliper guide rod lubes and pad swap advised.'
  },
  engine: {
    title: 'THERMAL REGULATION & ENGINE MISFIRE',
    severity: 'CRITICAL ALERT',
    recommendService: 'general',
    recommendServiceName: 'General Service & Fluid Flush',
    parts: 'NGK Iridium Spark Plugs & Bosch Synthetic Filter',
    partCost: 2999,
    details: 'Cylinder 3 spark gap erosion detected. Radiator coolant viscosity degraded. Recommend immediate synthetic lube swap and block flush.'
  },
  cooling: {
    title: 'AC COMPRESSOR CLIMATE INSUFFICIENCY',
    severity: 'MODERATE WARNING',
    recommendService: 'ac',
    recommendServiceName: 'AC & Heater Servicing',
    parts: '3M HEPA Cabin Filter & R134a AC Gas Top-up',
    partCost: 1499,
    details: 'Cabin blower static pressure low due to heavy dust choking. Condenser refrigerant subcooling is below index limits.'
  },
  steering: {
    title: 'WHEEL GEOMETRY & ALIGNMENT SHIFT',
    severity: 'LOW WARNING',
    recommendService: 'alignment',
    recommendServiceName: 'Wheel Alignment & Balancing',
    parts: 'Gabriel Strut Mounts & Front Tie-Rod Ends',
    partCost: 1299,
    details: 'Front caster angles deviated by 1.8 degrees. Rear tyre dynamic weight balancing requires structural counter-weights.'
  },
  detailing: {
    title: 'STRUCTURAL DENT & PAINT AESTHETIC WEAR',
    severity: 'COSMETIC WARNING',
    recommendService: 'denting',
    recommendServiceName: 'Denting & Painting (Single Panel)',
    parts: 'DuPont Premium Factory Finish Lacquer Paint',
    partCost: 3999,
    details: 'Surface inspections detect minor scratch swirls and shallow door ding dings. High-temp spray booth color-match detailing suggested.'
  }
};

// Application State
const state = {
  currentStep: 1,
  selectedCountry: 'india', // default tab
  selectedBrand: null,
  selectedModel: null,
  selectedServices: [],
  selectedDate: null,
  selectedTimeSlot: null,
  pickupEnabled: false,
  
  // Pricing rules
  pricing: {
    subtotal: 0,
    gst: 0,
    discount: 0,
    total: 0,
    discountRate: 0.10, // 10% promotional discount
    gstRate: 0.18 // 18% GST
  }
};

// DOM Elements
const elements = {
  header: document.getElementById('main-header'),
  menuBtn: document.getElementById('menu-btn'),
  navMenu: document.getElementById('nav-menu'),
  
  // Wizard Navigation
  wizardSteps: document.querySelectorAll('#booking-wizard .step'),
  stepContents: document.querySelectorAll('.booking-step-content'),
  prevBtn: document.getElementById('wizard-prev-btn'),
  nextBtn: document.getElementById('wizard-next-btn'),
  progressBarLine: document.getElementById('step-progress-line'),
  
  // Step 1: Vehicle selection (expanded)
  countryTabs: document.querySelectorAll('.country-tab'),
  brandContainer: document.getElementById('brand-container'),
  modelWrapper: document.getElementById('model-section-wrapper'),
  modelContainer: document.getElementById('model-container'),
  
  // Step 2: Services
  serviceOptionsList: null, // will fetch dynamically
  packageSelectBtns: document.querySelectorAll('.select-package-btn'),
  
  // Step 3: Date & Time
  prevMonthBtn: document.getElementById('cal-prev-btn'),
  nextMonthBtn: document.getElementById('cal-next-btn'),
  calendarMonthYear: document.getElementById('calendar-month-year'),
  calendarDaysContainer: document.getElementById('calendar-days-container'),
  timeslots: document.querySelectorAll('.timeslot'),
  
  // Step 4: Personal Info
  pickupCheckbox: document.getElementById('pickup-checkbox'),
  addressWrapper: document.getElementById('address-input-wrapper'),
  userNameInput: document.getElementById('user-name'),
  userPhoneInput: document.getElementById('user-phone'),
  userEmailInput: document.getElementById('user-email'),
  userAddressInput: document.getElementById('user-address'),
  bookingForm: document.getElementById('booking-form'),
  
  // Summary Sidebar
  summaryBrand: document.getElementById('summary-car-brand'),
  summaryModel: document.getElementById('summary-car-model'),
  summaryServices: document.getElementById('summary-services-container'),
  summarySchedule: document.getElementById('summary-schedule'),
  
  // Price outputs
  calcSubtotal: document.getElementById('calc-subtotal'),
  calcGst: document.getElementById('calc-gst'),
  calcDiscount: document.getElementById('calc-discount'),
  calcTotal: document.getElementById('calc-total'),
  
  // Modal Elements
  modal: document.getElementById('booking-success-modal'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  receiptId: document.getElementById('receipt-id'),
  receiptVehicle: document.getElementById('receipt-vehicle'),
  receiptDate: document.getElementById('receipt-date'),
  receiptTime: document.getElementById('receipt-time'),
  receiptTotal: document.getElementById('receipt-total'),
  
  // Help Widget
  helpToggle: document.getElementById('help-toggle-btn'),
  helpPanel: document.getElementById('help-panel'),
  chatMessages: document.getElementById('chat-messages'),
  chatInput: document.getElementById('chat-input-text'),
  chatSendBtn: document.getElementById('chat-send-btn'),
  
  // Advanced Diagnostics UI
  symptomItems: document.querySelectorAll('.symptom-item'),
  wireframeBox: document.getElementById('wireframe-car-box'),
  scanStatusText: document.getElementById('scan-status-text'),
  diagResultsBox: document.getElementById('diag-results-box')
};

// ----------------------------------------------------
// Navigation / Layout Actions
// ----------------------------------------------------

// Navbar scroll class switch
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    elements.header.classList.add('scrolled');
  } else {
    elements.header.classList.remove('scrolled');
  }
});

// Mobile navbar menu toggle
elements.menuBtn.addEventListener('click', () => {
  elements.navMenu.classList.toggle('active');
  
  // Toggle burger menu icon
  const spans = elements.menuBtn.querySelectorAll('span');
  spans[0].style.transform = elements.navMenu.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
  spans[1].style.opacity = elements.navMenu.classList.contains('active') ? '0' : '1';
  spans[2].style.transform = elements.navMenu.classList.contains('active') ? 'rotate(-45deg) translate(6px, -6px)' : 'none';
});

// ----------------------------------------------------
// Dynamic Global Brands Selector (Step 1)
// ----------------------------------------------------

function initGlobalBrands() {
  // Country Origin Tabs event mapping
  elements.countryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      elements.countryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const country = tab.dataset.country;
      state.selectedCountry = country;
      
      renderBrands(country);
    });
  });
  
  // Render default brands on load (India)
  renderBrands('india');
}

function renderBrands(country) {
  elements.brandContainer.innerHTML = '';
  elements.modelWrapper.classList.remove('active');
  elements.modelContainer.innerHTML = '';
  
  state.selectedBrand = null;
  state.selectedModel = null;
  elements.summaryBrand.textContent = 'No Car Selected';
  elements.summaryModel.textContent = 'Select brand & model';
  
  const brands = GLOBAL_CAR_DATABASE[country];
  
  Object.keys(brands).forEach(brandKey => {
    const brandData = brands[brandKey];
    
    const brandCard = document.createElement('div');
    brandCard.className = 'brand-select-card';
    brandCard.innerHTML = `<h4>${brandData.name}</h4>`;
    
    brandCard.addEventListener('click', () => {
      document.querySelectorAll('.brand-select-card').forEach(bc => bc.classList.remove('selected'));
      brandCard.classList.add('selected');
      
      state.selectedBrand = brandKey;
      state.selectedModel = null;
      elements.summaryBrand.textContent = brandData.name;
      elements.summaryModel.textContent = 'Choose Model';
      
      renderModels(country, brandKey);
    });
    
    elements.brandContainer.appendChild(brandCard);
  });
}

function renderModels(country, brand) {
  elements.modelContainer.innerHTML = '';
  const models = GLOBAL_CAR_DATABASE[country][brand].models;
  
  models.forEach(model => {
    const modelCard = document.createElement('div');
    modelCard.className = 'model-select-card';
    modelCard.innerHTML = `<h4>${model}</h4>`;
    
    modelCard.addEventListener('click', () => {
      document.querySelectorAll('.model-select-card').forEach(mc => mc.classList.remove('selected'));
      modelCard.classList.add('selected');
      
      state.selectedModel = model;
      elements.summaryModel.textContent = model;
    });
    
    elements.modelContainer.appendChild(modelCard);
  });
  
  elements.modelWrapper.classList.add('active');
}

// Initialize brands tabs
initGlobalBrands();

// ----------------------------------------------------
// STEP 2: Service Checklist & Pricing Engine
// ----------------------------------------------------

function initServiceCheckboxHandling() {
  const serviceOptions = document.querySelectorAll('.service-option-item');
  
  serviceOptions.forEach(option => {
    // Prevent duplicate handlers if refreshed
    const optionClone = option.cloneNode(true);
    option.parentNode.replaceChild(optionClone, option);
    
    optionClone.addEventListener('click', () => {
      const serviceId = optionClone.dataset.service;
      const price = parseInt(optionClone.dataset.price);
      const serviceName = optionClone.querySelector('.option-details h4').textContent;
      
      const existingIndex = state.selectedServices.findIndex(s => s.id === serviceId);
      
      if (existingIndex > -1) {
        // Remove service
        state.selectedServices.splice(existingIndex, 1);
        optionClone.classList.remove('selected');
      } else {
        // Add service
        state.selectedServices.push({ id: serviceId, name: serviceName, price: price });
        optionClone.classList.add('selected');
      }
      
      updateSummaryServices();
      calculateCosts();
    });
  });
}

function updateSummaryServices() {
  elements.summaryServices.innerHTML = '';
  
  if (state.selectedServices.length === 0) {
    elements.summaryServices.innerHTML = '<div style="color: var(--text-muted); font-size: 14px;">No services selected</div>';
    return;
  }
  
  state.selectedServices.forEach(service => {
    const row = document.createElement('div');
    row.className = 'summary-service-row';
    row.innerHTML = `
      <span>${service.name}</span>
      <span class="summary-service-price">₹${service.price.toLocaleString('en-IN')}</span>
    `;
    elements.summaryServices.appendChild(row);
  });
}

function calculateCosts() {
  const subtotal = state.selectedServices.reduce((sum, service) => sum + service.price, 0);
  const discount = Math.round(subtotal * state.pricing.discountRate);
  const taxableAmount = subtotal - discount;
  const gst = Math.round(taxableAmount * state.pricing.gstRate);
  const total = taxableAmount + gst;
  
  state.pricing.subtotal = subtotal;
  state.pricing.discount = discount;
  state.pricing.gst = gst;
  state.pricing.total = total;
  
  // Render outputs
  elements.calcSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  elements.calcDiscount.textContent = `-₹${discount.toLocaleString('en-IN')}`;
  elements.calcGst.textContent = `₹${gst.toLocaleString('en-IN')}`;
  elements.calcTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
}

// Initial binding of services checks
initServiceCheckboxHandling();

// Curated Service package shortcut click handlers
elements.packageSelectBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const packageType = btn.dataset.package;
    
    // Clear previous services
    state.selectedServices = [];
    document.querySelectorAll('.service-option-item').forEach(opt => opt.classList.remove('selected'));
    
    // Pre-select matching service
    const targetOption = document.querySelector(`.service-option-item[data-service="${packageType}"]`);
    if (targetOption) {
      const price = parseInt(targetOption.dataset.price);
      const serviceName = targetOption.querySelector('.option-details h4').textContent;
      
      state.selectedServices.push({ id: packageType, name: serviceName, price: price });
      targetOption.classList.add('selected');
    }
    
    updateSummaryServices();
    calculateCosts();
    
    // Scroll directly to booking section
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    
    // Step direct routing
    if (state.selectedModel) {
      goToStep(2);
    } else {
      goToStep(1);
    }
  });
});

// ----------------------------------------------------
// Advanced Tech: Symptom Scanner Engine
// ----------------------------------------------------

elements.symptomItems.forEach(item => {
  item.addEventListener('click', () => {
    elements.symptomItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    
    const symptomId = item.dataset.symptom;
    triggerConsoleScan(symptomId);
  });
});

function triggerConsoleScan(symptomId) {
  // Start scanning animations
  elements.wireframeBox.classList.add('scanning');
  elements.scanStatusText.innerHTML = `<span style="color: var(--accent-secondary); animation: blink 1s infinite;">DIAGNOSING OBD TELEMETRIES...</span>`;
  elements.diagResultsBox.innerHTML = `
    <div class="results-placeholder">
      <i class="fa-solid fa-spinner fa-spin" style="color: var(--accent-secondary); font-size: 32px; opacity: 1;"></i>
      <p>Initializing active system sweep... reading ECU error logs.</p>
    </div>
  `;
  
  setTimeout(() => {
    elements.wireframeBox.classList.remove('scanning');
    elements.scanStatusText.textContent = 'SCAN COMPLETE: 1 FAULT LOGGED';
    
    // Load diagnostic results from database
    const report = SYMPTOM_DIAGNOSTICS[symptomId];
    renderDiagnosticReport(report);
  }, 1800);
}

function renderDiagnosticReport(report) {
  elements.diagResultsBox.innerHTML = `
    <div class="diagnostic-results">
      <div class="diag-title">${report.title}</div>
      <div class="diag-item-row">
        <span>SEVERITY INDEX:</span>
        <span style="color: ${report.severity === 'CRITICAL ALERT' ? '#ff4757' : '#ffb800'}; font-weight: 700;">${report.severity}</span>
      </div>
      <div class="diag-item-row">
        <span>EST. FAULT CODE:</span>
        <span>DTC-${Math.floor(1000 + Math.random() * 9000)}-REVV</span>
      </div>
      <div class="diag-item-row">
        <span>RECOMMENDED PART:</span>
        <span style="color: var(--text-main); font-weight: 500;">${report.parts}</span>
      </div>
      <p style="color: var(--text-muted); font-size: 11px; margin-top: 6px; line-height: 1.4;">
        ${report.details}
      </p>
      <div class="diag-item-row" style="margin-top: auto; border-top: 1px solid rgba(0, 242, 254, 0.1); padding-top: 8px; font-weight: 700;">
        <span>EST. REPAIR:</span>
        <span style="color: var(--accent-secondary);">₹${report.partCost.toLocaleString('en-IN')}</span>
      </div>
    </div>
    <button type="button" class="diag-action-btn" id="apply-diag-btn" data-service="${report.recommendService}">
      Apply Recommended Service & Auto-Book <i class="fa-solid fa-bolt"></i>
    </button>
  `;
  
  // Add handler to Auto-Booking CTA button inside scanner
  document.getElementById('apply-diag-btn').addEventListener('click', (e) => {
    const recommendedService = e.currentTarget.dataset.service;
    
    // Auto-select standard car details if none chosen
    if (!state.selectedModel) {
      // Default to Maruti Swift for easy demonstration
      elements.countryTabs[0].click(); // India
      
      setTimeout(() => {
        const defaultBrandCard = document.querySelector('.brand-select-card[data-brand="maruti"]');
        if (defaultBrandCard) defaultBrandCard.click();
        
        setTimeout(() => {
          const defaultModelCard = document.querySelector('.model-select-card');
          if (defaultModelCard) defaultModelCard.click();
        }, 150);
      }, 150);
    }
    
    // Auto check the recommended service
    state.selectedServices = [];
    document.querySelectorAll('.service-option-item').forEach(opt => {
      opt.classList.remove('selected');
      if (opt.dataset.service === recommendedService) {
        opt.click();
      }
    });
    
    // Scroll down to booking engine and jump wizard directly to step 2
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    goToStep(2);
  });
}

// ----------------------------------------------------
// STEP 3: Custom Date Picker and Calendar Logic
// ----------------------------------------------------

let currentCalendarDate = new Date(); 

function generateCalendar(year, month) {
  elements.calendarDaysContainer.innerHTML = '';
  
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  elements.calendarMonthYear.textContent = `${monthNames[month]} ${year}`;
  
  let firstDayIndex = new Date(year, month, 1).getDay();
  firstDayIndex = firstDayIndex === 0 ? 6 : firstDayIndex - 1; // Mon is 0, Sun is 6
  
  const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
  
  for (let i = 0; i < firstDayIndex; i++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'calendar-day empty';
    elements.calendarDaysContainer.appendChild(emptyCell);
  }
  
  for (let day = 1; day <= totalDaysInMonth; day++) {
    const dayCell = document.createElement('div');
    dayCell.className = 'calendar-day';
    dayCell.textContent = day;
    
    const cellDate = new Date(year, month, day);
    
    if (cellDate < today) {
      dayCell.classList.add('disabled');
    } else {
      if (cellDate.getTime() === today.getTime()) {
        dayCell.classList.add('today');
      }
      if (state.selectedDate && cellDate.getTime() === state.selectedDate.getTime()) {
        dayCell.classList.add('selected');
      }
      
      dayCell.addEventListener('click', () => {
        document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
        dayCell.classList.add('selected');
        
        state.selectedDate = cellDate;
        updateScheduleSummary();
      });
    }
    
    elements.calendarDaysContainer.appendChild(dayCell);
  }
}

elements.prevMonthBtn.addEventListener('click', () => {
  currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
  generateCalendar(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth());
});

elements.nextMonthBtn.addEventListener('click', () => {
  currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
  generateCalendar(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth());
});

elements.timeslots.forEach(slot => {
  slot.addEventListener('click', () => {
    elements.timeslots.forEach(s => s.classList.remove('selected'));
    slot.classList.add('selected');
    
    state.selectedTimeSlot = slot.dataset.time;
    updateScheduleSummary();
  });
});

function updateScheduleSummary() {
  if (state.selectedDate && state.selectedTimeSlot) {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    const dateStr = state.selectedDate.toLocaleDateString('en-IN', options);
    elements.summarySchedule.innerHTML = `
      <div style="font-weight: 600;">${dateStr}</div>
      <div style="color: var(--accent-secondary); font-size: 13px;"><i class="fa-regular fa-clock"></i> ${state.selectedTimeSlot}</div>
    `;
  } else if (state.selectedDate) {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    const dateStr = state.selectedDate.toLocaleDateString('en-IN', options);
    elements.summarySchedule.innerHTML = `
      <div style="font-weight: 600;">${dateStr}</div>
      <div style="color: var(--text-muted); font-size: 12px;">Choose timeslot</div>
    `;
  } else {
    elements.summarySchedule.innerHTML = `<span style="color: var(--text-muted);">Please pick date & time</span>`;
  }
}

generateCalendar(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth());

// ----------------------------------------------------
// STEP 4: Personal Info & Pickup toggle
// ----------------------------------------------------

elements.pickupCheckbox.addEventListener('change', (e) => {
  state.pickupEnabled = e.target.checked;
  if (state.pickupEnabled) {
    elements.addressWrapper.classList.add('active');
    elements.userAddressInput.setAttribute('required', 'required');
  } else {
    elements.addressWrapper.classList.remove('active');
    elements.userAddressInput.removeAttribute('required');
    elements.userAddressInput.value = '';
  }
});

// ----------------------------------------------------
// Booking Wizard Navigation Engines
// ----------------------------------------------------

elements.nextBtn.addEventListener('click', () => {
  if (validateStep(state.currentStep)) {
    if (state.currentStep < 4) {
      goToStep(state.currentStep + 1);
    } else {
      handleBookingSubmission();
    }
  }
});

elements.prevBtn.addEventListener('click', () => {
  if (state.currentStep > 1) {
    goToStep(state.currentStep - 1);
  }
});

function goToStep(stepNum) {
  state.currentStep = stepNum;
  
  elements.stepContents.forEach(content => {
    content.classList.remove('active');
    if (parseInt(content.dataset.step) === stepNum) {
      content.classList.add('active');
    }
  });
  
  elements.wizardSteps.forEach(step => {
    const stepVal = parseInt(step.dataset.step);
    step.classList.remove('active', 'completed');
    if (stepVal === stepNum) {
      step.classList.add('active');
    } else if (stepVal < stepNum) {
      step.classList.add('completed');
    }
  });
  
  const progressPercent = ((stepNum - 1) / 3) * 100;
  elements.progressBarLine.style.width = `${progressPercent}%`;
  
  elements.prevBtn.style.visibility = stepNum === 1 ? 'hidden' : 'visible';
  
  if (stepNum === 4) {
    elements.nextBtn.innerHTML = 'Confirm Booking <i class="fa-solid fa-circle-check"></i>';
    elements.nextBtn.style.background = 'linear-gradient(135deg, #2ed573 0%, #20bf6b 100%)';
    elements.nextBtn.style.boxShadow = '0 0 20px rgba(46, 213, 115, 0.3)';
  } else {
    elements.nextBtn.innerHTML = 'Next <i class="fa-solid fa-arrow-right"></i>';
    elements.nextBtn.style.background = '';
    elements.nextBtn.style.boxShadow = '';
  }
  
  document.getElementById('booking-wizard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function validateStep(step) {
  if (step === 1) {
    if (!state.selectedBrand || !state.selectedModel) {
      alert('Please select both a vehicle brand and specific model.');
      return false;
    }
  } else if (step === 2) {
    if (state.selectedServices.length === 0) {
      alert('Please select at least one service package.');
      return false;
    }
  } else if (step === 3) {
    if (!state.selectedDate) {
      alert('Please choose a service appointment date.');
      return false;
    }
    if (!state.selectedTimeSlot) {
      alert('Please choose a preferred timeslot.');
      return false;
    }
  } else if (step === 4) {
    if (!elements.userNameInput.value.trim()) {
      alert('Please enter your full name.');
      return false;
    }
    if (!elements.userPhoneInput.value.trim() || !elements.userPhoneInput.checkValidity()) {
      alert('Please enter a valid 10-digit mobile number.');
      return false;
    }
    if (!elements.userEmailInput.value.trim() || !elements.userEmailInput.checkValidity()) {
      alert('Please enter a valid email address.');
      return false;
    }
    if (state.pickupEnabled && !elements.userAddressInput.value.trim()) {
      alert('Please specify your pickup address.');
      return false;
    }
  }
  return true;
}

// ----------------------------------------------------
// Booking Successful Submission & Modal Handler
// ----------------------------------------------------

function handleBookingSubmission() {
  const randNum = Math.floor(1000 + Math.random() * 9000);
  const code = `RC-${randNum}-${state.selectedModel.substring(0, 3).toUpperCase()}`;
  
  const dateOptions = { day: 'numeric', month: 'short', year: 'numeric' };
  const formattedDate = state.selectedDate.toLocaleDateString('en-IN', dateOptions);
  
  // Find brand name from database
  let brandNameObj = '';
  Object.keys(GLOBAL_CAR_DATABASE).forEach(cKey => {
    if (GLOBAL_CAR_DATABASE[cKey][state.selectedBrand]) {
      brandNameObj = GLOBAL_CAR_DATABASE[cKey][state.selectedBrand].name;
    }
  });
  
  elements.receiptId.textContent = code;
  elements.receiptVehicle.textContent = `${brandNameObj} ${state.selectedModel}`;
  elements.receiptDate.textContent = formattedDate;
  elements.receiptTime.textContent = state.selectedTimeSlot;
  elements.receiptTotal.textContent = `₹${state.pricing.total.toLocaleString('en-IN')}`;
  
  elements.modal.classList.add('active');
}

elements.modalCloseBtn.addEventListener('click', () => {
  elements.modal.classList.remove('active');
  resetBookingWizard();
});

function resetBookingWizard() {
  state.currentStep = 1;
  state.selectedBrand = null;
  state.selectedModel = null;
  state.selectedServices = [];
  state.selectedDate = null;
  state.selectedTimeSlot = null;
  state.pickupEnabled = false;
  
  // Reset Tab to India
  elements.countryTabs[0].click();
  
  state.selectedDate = null;
  currentCalendarDate = new Date();
  generateCalendar(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth());
  elements.timeslots.forEach(s => s.classList.remove('selected'));
  
  elements.bookingForm.reset();
  elements.addressWrapper.classList.remove('active');
  elements.userAddressInput.removeAttribute('required');
  
  updateSummaryServices();
  calculateCosts();
  updateScheduleSummary();
  elements.summaryBrand.textContent = 'No Car Selected';
  elements.summaryModel.textContent = 'Select brand & model';
  
  goToStep(1);
}

// ----------------------------------------------------
// FAQ Accordion Toggle Interaction
// ----------------------------------------------------
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.parentElement;
    const answer = item.querySelector('.faq-answer');
    const isActive = item.classList.contains('active');
    
    document.querySelectorAll('.faq-item').forEach(el => {
      el.classList.remove('active');
      el.querySelector('.faq-answer').style.maxHeight = null;
    });
    
    if (!isActive) {
      item.classList.add('active');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// ----------------------------------------------------
// Live Help Widget Mockup
// ----------------------------------------------------

elements.helpToggle.addEventListener('click', () => {
  elements.helpPanel.classList.toggle('active');
});

elements.chatSendBtn.addEventListener('click', () => {
  sendUserChatMessage();
});

elements.chatInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') {
    sendUserChatMessage();
  }
});

function sendUserChatMessage() {
  const text = elements.chatInput.value.trim();
  if (!text) return;
  
  appendChatBubble(text, 'user');
  elements.chatInput.value = '';
  
  // Show bot typing indicator dots
  showBotTypingIndicator();
  
  setTimeout(() => {
    removeBotTypingIndicator();
    const reply = generateBotResponse(text.toLowerCase());
    appendChatBubble(reply, 'bot');
  }, 1200);
}

function appendChatBubble(text, sender) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  bubble.textContent = text;
  
  elements.chatMessages.appendChild(bubble);
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function showBotTypingIndicator() {
  const indicator = document.createElement('div');
  indicator.className = 'chat-bubble bot typing-indicator-dots';
  indicator.id = 'bot-typing-dots';
  indicator.innerHTML = '<span class="dot-bounce"></span><span class="dot-bounce"></span><span class="dot-bounce"></span>';
  
  // Add CSS rules for dots dynamically if not present
  if (!document.getElementById('typing-dots-styles')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'typing-dots-styles';
    styleEl.textContent = `
      .typing-indicator-dots { display: flex; gap: 4px; padding: 12px 16px; align-items: center; }
      .dot-bounce { width: 6px; height: 6px; background-color: var(--text-muted); border-radius: 50%; animation: bounceDots 1.4s infinite ease-in-out both; }
      .dot-bounce:nth-child(1) { animation-delay: -0.32s; }
      .dot-bounce:nth-child(2) { animation-delay: -0.16s; }
      @keyframes bounceDots { 0%, 80%, 100% { transform: scale(0); } 40% { transform: scale(1.0); } }
    `;
    document.head.appendChild(styleEl);
  }
  
  elements.chatMessages.appendChild(indicator);
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

function removeBotTypingIndicator() {
  const el = document.getElementById('bot-typing-dots');
  if (el) el.remove();
}

function generateBotResponse(msg) {
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return "Hi there! How can I assist you with your premium car service or OBD diagnostic scans today?";
  }
  if (msg.includes('price') || msg.includes('cost') || msg.includes('pricing') || msg.includes('charge')) {
    return "Services start at ₹999 for Spa cleaning, ₹2,999 for General lubrication service, and ₹1,999 for Brake overhaul. Custom OES parts replacements can add varying costs. Select a symptom or brand to get exact totals!";
  }
  if (msg.includes('diagnose') || msg.includes('scan') || msg.includes('symptom') || msg.includes('error')) {
    return "You can use our automated AI Symptom Scanner widget in the section above! Simply check a symptom like brakes or engine rattle to view diagnostics and auto-apply recommended repairs.";
  }
  if (msg.includes('brand') || msg.includes('bmw') || msg.includes('ford') || msg.includes('tesla') || msg.includes('toyota')) {
    return "We service vehicles from all major countries, including Tata (India), BMW/Mercedes (Germany), Toyota/Honda (Japan), and Ford/Tesla (USA). Select origin tabs inside our Booking Engine.";
  }
  if (msg.includes('pickup') || msg.includes('drop') || msg.includes('home')) {
    return "Yes! Doorstep Pick & Drop valets operate free-of-charge for bookings inside regional hub coverage areas. Select pickup in Step 4 of booking.";
  }
  return "I'm not sure I understand. You can check diagnostics via our Scanner above, complete your booking in the wizard, or call us at +91 1800 200 7388!";
}
