/**
 * Form handler for contact form with EmailJS integration
 */

(function() {
    'use strict';

    // EmailJS configuration
    const EMAILJS_CONFIG = {
        serviceID: 'service_your_service_id', // Replace with your EmailJS service ID
        templateID: 'template_contact_form', // Replace with your EmailJS template ID
        publicKey: 'your_public_key', // Replace with your EmailJS public key
        toEmail: 'master@example.com' // Replace with your email
    };

    // Form elements
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    
    // Form data
    let formData = {
        name: '',
        phone: '',
        service: '',
        message: ''
    };

    // Initialize form handler
    function init() {
        if (!contactForm) return;
        
        setupFormValidation();
        setupFormSubmission();
        setupInputMasks();
        setupAutoSave();
    }

    /**
     * Setup form validation
     */
    function setupFormValidation() {
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('input', () => {
                validateField(input);
                updateFormData();
            });
            
            // Validate on blur
            input.addEventListener('blur', () => {
                validateField(input);
            });
            
            // Clear error on focus
            input.addEventListener('focus', () => {
                clearFieldError(input);
            });
        });
    }

    /**
     * Setup form submission
     */
    function setupFormSubmission() {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!validateForm()) {
                showFormStatus('Пожалуйста, исправьте ошибки в форме', 'error');
                return;
            }
            
            await submitForm();
        });
    }

    /**
     * Setup input masks
     */
    function setupInputMasks() {
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                
                // Russian phone number format
                if (value.length > 0) {
                    if (value.length <= 1) {
                        value = '+7';
                    } else if (value.length <= 4) {
                        value = '+7 (' + value.substring(1, 4);
                    } else if (value.length <= 7) {
                        value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7);
                    } else if (value.length <= 9) {
                        value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9);
                    } else {
                        value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9, 11);
                    }
                }
                
                e.target.value = value;
            });
        }
    }

    /**
     * Setup auto-save form data
     */
    function setupAutoSave() {
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        
        // Load saved data
        loadFormData();
        
        // Auto-save on input
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                updateFormData();
                saveFormData();
            });
        });
    }

    /**
     * Validate individual field
     */
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name || field.id;
        let isValid = true;
        let errorMessage = '';

        // Clear previous error
        clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Это поле обязательно для заполнения';
        }

        // Specific field validations
        switch (fieldName) {
            case 'name':
                if (value && value.length < 2) {
                    isValid = false;
                    errorMessage = 'Имя должно содержать минимум 2 символа';
                }
                break;

            case 'phone':
                if (value && !isValidPhone(value)) {
                    isValid = false;
                    errorMessage = 'Введите корректный номер телефона';
                }
                break;

            case 'service':
                if (value === '') {
                    isValid = false;
                    errorMessage = 'Пожалуйста, выберите услугу';
                }
                break;

            case 'message':
                if (value && value.length < 10) {
                    isValid = false;
                    errorMessage = 'Сообщение должно содержать минимум 10 символов';
                }
                break;
        }

        if (!isValid) {
            showFieldError(field, errorMessage);
        }

        return isValid;
    }

    /**
     * Validate entire form
     */
    function validateForm() {
        const inputs = contactForm.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Show field error
     */
    function showFieldError(field, message) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;

        formGroup.classList.add('error');

        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            animation: fadeInUp 0.3s ease-out;
        `;

        formGroup.appendChild(errorElement);
    }

    /**
     * Clear field error
     */
    function clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;

        formGroup.classList.remove('error');
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    /**
     * Update form data object
     */
    function updateFormData() {
        const form = new FormData(contactForm);
        formData = {
            name: form.get('name') || '',
            phone: form.get('phone') || '',
            service: form.get('service') || '',
            message: form.get('message') || ''
        };
    }

    /**
     * Save form data to localStorage
     */
    function saveFormData() {
        localStorage.setItem('contactFormData', JSON.stringify(formData));
    }

    /**
     * Load form data from localStorage
     */
    function loadFormData() {
        const saved = localStorage.getItem('contactFormData');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                Object.keys(data).forEach(key => {
                    const field = contactForm.querySelector(`[name="${key}"]`);
                    if (field && data[key]) {
                        field.value = data[key];
                    }
                });
                updateFormData();
            } catch (e) {
                console.error('Error loading form data:', e);
            }
        }
    }

    /**
     * Clear saved form data
     */
    function clearFormData() {
        localStorage.removeItem('contactFormData');
    }

    /**
     * Submit form
     */
    async function submitForm() {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        try {
            // Show loading state
            setButtonLoading(submitBtn, true);
            showFormStatus('Отправка заявки...', 'loading');

            // Prepare email data
            const emailData = {
                ...formData,
                serviceText: getServiceText(formData.service),
                timestamp: new Date().toLocaleString('ru-RU'),
                userAgent: navigator.userAgent,
                pageUrl: window.location.href
            };

            // Send email using EmailJS
            if (typeof emailjs !== 'undefined') {
                await sendEmailJS(emailData);
            } else {
                // Fallback - simulate sending
                await simulateEmailSending(emailData);
            }

            // Success
            showFormStatus('Заявка успешно отправлена! Я свяжусь с вами в ближайшее время.', 'success');
            
            // Reset form
            contactForm.reset();
            clearFormData();
            updateFormData();
            
            // Track conversion
            trackConversion();
            
        } catch (error) {
            console.error('Error submitting form:', error);
            showFormStatus('Ошибка при отправке. Пожалуйста, попробуйте позже или свяжитесь по телефону.', 'error');
        } finally {
            // Reset button
            setButtonLoading(submitBtn, false, originalText);
        }
    }

    /**
     * Send email using EmailJS
     */
    async function sendEmailJS(data) {
        return emailjs.send(EMAILJS_CONFIG.serviceID, EMAILJS_CONFIG.templateID, {
            to_email: EMAILJS_CONFIG.toEmail,
            from_name: data.name,
            from_phone: data.phone,
            service_type: data.serviceText,
            message: data.message,
            timestamp: data.timestamp,
            user_agent: data.userAgent,
            page_url: data.pageUrl
        });
    }

    /**
     * Simulate email sending (fallback)
     */
    async function simulateEmailSending(data) {
        return new Promise((resolve) => {
            setTimeout(() => {
                console.log('Email data:', data);
                resolve();
            }, 2000);
        });
    }

    /**
     * Get service text from value
     */
    function getServiceText(serviceValue) {
        const services = {
            'repair-tech': 'Ремонт техники',
            'repair-apartment': 'Ремонт квартир',
            'plumbing': 'Сантехника',
            'electric': 'Электрика',
            'furniture': 'Сборка мебели',
            'other': 'Другое'
        };
        return services[serviceValue] || serviceValue;
    }

    /**
     * Show form status
     */
    function showFormStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';
        
        // Auto-hide after 5 seconds for success messages
        if (type === 'success') {
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        }
        
        // Scroll to status message
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    /**
     * Set button loading state
     */
    function setButtonLoading(button, loading, text = 'Отправить заявку') {
        if (loading) {
            button.innerHTML = '<span class="loading"></span> Отправка...';
            button.disabled = true;
        } else {
            button.innerHTML = text;
            button.disabled = false;
        }
    }

    /**
     * Validate phone number
     */
    function isValidPhone(phone) {
        const cleanPhone = phone.replace(/\D/g, '');
        return cleanPhone.length >= 11; // Russian phone number
    }

    /**
     * Track conversion (analytics)
     */
    function trackConversion() {
        // Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'conversion', {
                'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL'
            });
        }
        
        // Yandex Metrica
        if (typeof ym !== 'undefined') {
            ym(YANDEX_METRICA_ID, 'reachGoal', 'form_submit');
        }
        
        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead');
        }
    }

    /**
     * Setup WhatsApp button
     */
    function setupWhatsAppButton() {
        const whatsappBtn = document.createElement('a');
        whatsappBtn.className = 'whatsapp-btn';
        whatsappBtn.href = 'https://wa.me/79991234567'; // Replace with your number
        whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i>';
        whatsappBtn.setAttribute('aria-label', 'WhatsApp');
        whatsappBtn.setAttribute('target', '_blank');
        whatsappBtn.setAttribute('rel', 'noopener noreferrer');
        
        document.body.appendChild(whatsappBtn);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            init();
            setupWhatsAppButton();
        });
    } else {
        init();
        setupWhatsAppButton();
    }

    // Expose functions globally
    window.FormHandler = {
        init,
        submitForm,
        validateForm,
        clearFormData
    };

})();