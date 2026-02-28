// Funzioni principali del sito
document.addEventListener('DOMContentLoaded', function() {
    // Toggle menu mobile
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Toggle tema
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    
    if (themeToggleBtn) {
        // Controlla il tema salvato nel localStorage
        const savedTheme = localStorage.getItem('theme');
        
        if (savedTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
        }
        
        themeToggleBtn.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            
            if (currentTheme === 'light') {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
            }
        });
    }
    
    // Funzione per copiare il codice
    function copyCode(element) {
        const codeBlock = element.parentElement.querySelector('code');
        if (codeBlock) {
            navigator.clipboard.writeText(codeBlock.textContent)
                .then(() => {
                    // Mostra feedback temporaneo
                    const originalText = element.innerHTML;
                    element.innerHTML = '<i class="fas fa-check"></i> Copiato!';
                    setTimeout(() => {
                        element.innerHTML = originalText;
                    }, 2000);
                })
                .catch(err => {
                    console.error('Errore durante la copia del testo: ', err);
                });
        }
    }
    
    // Aggiungi pulsanti di copia ai blocchi di codice
    document.querySelectorAll('pre').forEach(pre => {
        // Controlla se il pulsante di copia è già stato aggiunto
        if (!pre.querySelector('.copy-btn')) {
            const copyBtn = document.createElement('button');
            copyBtn.className = 'copy-btn';
            copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copia';
            copyBtn.onclick = () => copyCode(copyBtn);
            pre.classList.add('code-container');
            pre.appendChild(copyBtn);
        }
    });
    
    // Funzione per filtrare elementi
    function filterElements(filterValue, containerSelector, itemSelector) {
        const container = document.querySelector(containerSelector);
        if (!container) return;
        
        const items = container.querySelectorAll(itemSelector);
        
        items.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }
    
    // Gestisci i filtri se presenti
    const filterButtons = document.querySelectorAll('[data-filter]');
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filterValue = this.getAttribute('data-filter');
                
                // Rimuovi classe active da tutti i pulsanti
                filterButtons.forEach(btn => btn.classList.remove('active'));
                
                // Aggiungi classe active al pulsante selezionato
                this.classList.add('active');
                
                // Applica filtro
                const containerSelector = this.getAttribute('data-container');
                const itemSelector = this.getAttribute('data-items');
                
                filterElements(filterValue, containerSelector, itemSelector);
            });
        });
    }
    
    // Chiudi menu mobile quando si clicca su un link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Gestisci la chiusura del menu quando si ridimensiona la finestra
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });
});