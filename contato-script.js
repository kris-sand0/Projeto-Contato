const translations_contact = {
    'pt-br': {
        'contact-title': 'Contato',
        'contact-description': 'Entre em contato conosco através do formulário abaixo:',
        'label-name-contact': 'Nome Completo:',
        'name-contact-placeholder': '',
        'label-email-contact': 'E-mail:',
        'email-contact-placeholder': '',
        'label-subject-contact': 'Assunto:',
        'subject-contact-placeholder': '',
        'label-message-contact': 'Mensagem:',
        'message-contact-placeholder': 'Deixe sua mensagem aqui...',
        'label-terms-contact': 'Concordo com os Termos e Condições',
        'submit-button-contact': 'Enviar Mensagem'
    },
    'en': {
        'contact-title': 'Contact',
        'contact-description': 'Contact us using the form below:',
        'label-name-contact': 'Full Name:',
        'name-contact-placeholder': '',
        'label-email-contact': 'E-mail:',
        'email-contact-placeholder': '',
        'label-subject-contact': 'Subject:',
        'subject-contact-placeholder': '',
        'label-message-contact': 'Message:',
        'message-contact-placeholder': 'Leave your message here...',
        'label-terms-contact': 'I agree with the Terms and Conditions',
        'submit-button-contact': 'Send Message'
    },
    'es': {
        'contact-title': 'Contacto',
        'contact-description': 'Contáctenos utilizando el siguiente formulario:',
        'label-name-contact': 'Nombre Completo:',
        'name-contact-placeholder': '',
        'label-email-contact': 'Correo Electrónico:',
        'email-contact-placeholder': '',
        'label-subject-contact': 'Asunto:',
        'subject-contact-placeholder': '',
        'label-message-contact': 'Mensagem:',
        'message-contact-placeholder': 'Deje su mensaje aquí...',
        'label-terms-contact': 'Estoy de acuerdo con los Términos y Condiciones',
        'submit-button-contact': 'Enviar Mensagem'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const langButtons = document.querySelectorAll('.lang-button');
    const currentLang = localStorage.getItem('lang') || 'pt-br'; // Default to pt-br

    function applyTranslations(lang) {
        document.querySelectorAll('[id]').forEach(element => {
            const translationKey = element.id;
            if (translations_contact[lang][translationKey]) {
                element.textContent = translations_contact[lang][translationKey];
            }
        });

        document.querySelectorAll('[data-placeholder-pt]').forEach(element => {
            const placeholderKey = element.id + '-placeholder';
            if (translations_contact[lang][placeholderKey]) {
                element.placeholder = translations_contact[lang][placeholderKey];
            }
        });

        const titleElement = document.querySelector('title');
        if (titleElement) {
            titleElement.textContent = translations_contact[lang]['contact-title'];
        }
    }

    applyTranslations(currentLang);
    langButtons.forEach(button => {
        if (button.dataset.lang === currentLang) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedLang = button.dataset.lang;
            localStorage.setItem('lang', selectedLang);
            applyTranslations(selectedLang);

            langButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
});