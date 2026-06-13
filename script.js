// Configuração do Tailwind (cores, tipografia, espaçamentos)
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            "colors": {
                "surface-tint": "#0061a5",
                "on-primary": "#ffffff",
                "primary": "#005ea1",
                "surface-variant": "#dde2f3",
                "surface-container-lowest": "#ffffff",
                "on-secondary-fixed-variant": "#3c494e",
                "surface-container-low": "#f1f3ff",
                "surface-dim": "#d4daea",
                "tertiary-fixed-dim": "#ffb86e",
                "background": "#f9f9ff",
                "on-error-container": "#93000a",
                "surface-bright": "#f9f9ff",
                "tertiary-container": "#a96400",
                "error": "#ba1a1a",
                "surface": "#f9f9ff",
                "on-surface-variant": "#414751",
                "on-secondary-container": "#58646a",
                "secondary-fixed-dim": "#bcc8cf",
                "inverse-primary": "#9fcaff",
                "on-background": "#161c27",
                "error-container": "#ffdad6",
                "on-surface": "#161c27",
                "primary-fixed": "#d2e4ff",
                "inverse-on-surface": "#ecf0ff",
                "outline-variant": "#c0c7d3",
                "primary-container": "#2178c3",
                "secondary-container": "#d5e2e9",
                "surface-container-highest": "#dde2f3",
                "on-secondary": "#ffffff",
                "on-tertiary-fixed": "#2c1600",
                "on-primary-fixed": "#001d37",
                "surface-container-high": "#e3e8f9",
                "inverse-surface": "#2a303d",
                "primary-fixed-dim": "#9fcaff",
                "on-secondary-fixed": "#111d22",
                "on-error": "#ffffff",
                "tertiary": "#864f00",
                "on-primary-fixed-variant": "#00497e",
                "tertiary-fixed": "#ffdcbd",
                "on-primary-container": "#fdfcff",
                "on-tertiary-container": "#fffbff",
                "secondary": "#546066",
                "surface-container": "#e8eeff",
                "on-tertiary": "#ffffff",
                "secondary-fixed": "#d8e4eb",
                "on-tertiary-fixed-variant": "#693c00",
                "outline": "#717782"
            },
            "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1.5rem",
                "3xl": "2.5rem",
                "full": "9999px"
            },
            "spacing": {
                "gutter": "24px",
                "section-padding": "80px",
                "margin-mobile": "16px",
                "container-max": "1280px",
                "base": "8px"
            },
            "fontFamily": {
                "headline-md": ["Plus Jakarta Sans"],
                "label-md": ["Inter"],
                "display-lg-mobile": ["Plus Jakarta Sans"],
                "display-lg": ["Plus Jakarta Sans"],
                "body-lg": ["Inter"],
                "label-sm": ["Inter"],
                "body-md": ["Inter"],
                "headline-sm": ["Plus Jakarta Sans"]
            },
            "fontSize": {
                "headline-md": ["32px", {"lineHeight": "1.3", "fontWeight": "600"}],
                "label-md": ["14px", {"lineHeight": "1.2", "letterSpacing": "0.01em", "fontWeight": "500"}],
                "display-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "700"}],
                "display-lg": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
                "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
                "label-sm": ["12px", {"lineHeight": "1.2", "fontWeight": "600"}],
                "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
                "headline-sm": ["24px", {"lineHeight": "1.4", "fontWeight": "600"}]
            }
        }
    }
};

// Funções e Lógica da Aplicação
function toggleDarkMode() {
    const html = document.documentElement;
    const themeIcon = document.getElementById('theme-icon');
    
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        themeIcon.innerText = 'light_mode';
    } else {
        html.classList.add('dark');
        themeIcon.innerText = 'dark_mode';
    }
}

// Simple Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
    observer.observe(section);
});