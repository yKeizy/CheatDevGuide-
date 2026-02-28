// Sistema di tracciamento dei progressi
document.addEventListener('DOMContentLoaded', function() {
    // Costanti
    const COMPLETED_LEVELS_KEY = 'completedLevels';
    const COMPLETED_LABS_KEY = 'completedLabs';
    const BADGES_KEY = 'badges';
    
    // Carica i dati dal localStorage
    function loadProgress() {
        try {
            const completedLevels = JSON.parse(localStorage.getItem(COMPLETED_LEVELS_KEY)) || [];
            const completedLabs = JSON.parse(localStorage.getItem(COMPLETED_LABS_KEY)) || [];
            const badges = JSON.parse(localStorage.getItem(BADGES_KEY)) || [];
            
            return {
                completedLevels: Array.isArray(completedLevels) ? completedLevels : [],
                completedLabs: Array.isArray(completedLabs) ? completedLabs : [],
                badges: Array.isArray(badges) ? badges : []
            };
        } catch (error) {
            console.error('Errore nel caricamento dei progressi:', error);
            return {
                completedLevels: [],
                completedLabs: [],
                badges: []
            };
        }
    }
    
    // Salva i dati nel localStorage
    function saveProgress(progress) {
        try {
            localStorage.setItem(COMPLETED_LEVELS_KEY, JSON.stringify(progress.completedLevels));
            localStorage.setItem(COMPLETED_LABS_KEY, JSON.stringify(progress.completedLabs));
            localStorage.setItem(BADGES_KEY, JSON.stringify(progress.badges));
        } catch (error) {
            console.error('Errore nel salvataggio dei progressi:', error);
        }
    }
    
    // Inizializza i progressi
    let progress = loadProgress();
    
    // Aggiorna la visualizzazione dei progressi
    function updateProgressDisplay() {
        // Aggiorna conteggio livelli completati
        const completedCountElement = document.getElementById('completed-count');
        if (completedCountElement) {
            completedCountElement.textContent = progress.completedLevels.length;
        }
        
        // Aggiorna barra di avanzamento
        const totalLevels = 7;
        const percentage = Math.round((progress.completedLevels.length / totalLevels) * 100);
        
        const progressFillElement = document.getElementById('progress-fill');
        const progressTextElement = document.getElementById('progress-text');
        
        if (progressFillElement) {
            progressFillElement.style.width = `${percentage}%`;
        }
        
        if (progressTextElement) {
            progressTextElement.textContent = `${percentage}%`;
        }
        
        // Aggiorna stato dei livelli
        for (let level = 1; level <= totalLevels; level++) {
            updateLevelStatus(level);
        }
        
        // Verifica e assegna badge
        checkAndAssignBadges();
    }
    
    // Aggiorna lo stato di un singolo livello
    function updateLevelStatus(level) {
        const isCompleted = progress.completedLevels.includes(level);
        const isPreviousCompleted = level === 1 || progress.completedLevels.includes(level - 1);
        
        const badgeElement = document.getElementById(`badge-${level}`);
        const buttonElement = document.getElementById(`btn-${level}`);
        const levelCard = document.querySelector(`.level-card[data-level="${level}"]`);
        
        if (badgeElement) {
            badgeElement.classList.toggle('show', isCompleted);
        }
        
        if (buttonElement) {
            if (isCompleted) {
                buttonElement.innerHTML = '<i class="fas fa-check"></i> Completato';
                buttonElement.classList.remove('unlocked', 'locked');
                buttonElement.classList.add('completed');
            } else if (isPreviousCompleted) {
                buttonElement.innerHTML = '<i class="fas fa-play"></i> Inizia';
                buttonElement.classList.remove('locked', 'completed');
                buttonElement.classList.add('unlocked');
            } else {
                buttonElement.innerHTML = '<i class="fas fa-lock"></i> Bloccato';
                buttonElement.classList.remove('unlocked', 'completed');
                buttonElement.classList.add('locked');
            }
        }
        
        if (levelCard) {
            levelCard.classList.toggle('completed', isCompleted);
        }
    }
    
    // Contrassegna un livello come completato
    function markLevelAsComplete(level) {
        if (!progress.completedLevels.includes(level)) {
            progress.completedLevels.push(level);
            progress.completedLevels.sort((a, b) => a - b);
            saveProgress(progress);
            updateProgressDisplay();
            
            // Mostra messaggio di conferma
            showMessage(`Livello ${level} completato! Congratulazioni!`, 'success');
        }
    }
    
    // Funzione per mostrare messaggi
    function showMessage(text, type) {
        // Crea un elemento per il messaggio se non esiste
        let messageElement = document.getElementById('message-toast');
        if (!messageElement) {
            messageElement = document.createElement('div');
            messageElement.id = 'message-toast';
            messageElement.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 5px;
                color: white;
                font-weight: bold;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            document.body.appendChild(messageElement);
        }
        
        // Imposta lo stile in base al tipo
        switch(type) {
            case 'success':
                messageElement.style.backgroundColor = '#00ff99';
                break;
            case 'error':
                messageElement.style.backgroundColor = '#ff6b35';
                break;
            default:
                messageElement.style.backgroundColor = '#00b3ff';
        }
        
        messageElement.textContent = text;
        messageElement.style.opacity = '1';
        
        // Nascondi il messaggio dopo 3 secondi
        setTimeout(() => {
            messageElement.style.opacity = '0';
        }, 3000);
    }
    
    // Verifica e assegna badge
    function checkAndAssignBadges() {
        // Badge: Memory Master (primi 3 livelli completati)
        if (progress.completedLevels.includes(1) && 
            progress.completedLevels.includes(2) && 
            progress.completedLevels.includes(3) && 
            !progress.badges.includes('memory-master')) {
            progress.badges.push('memory-master');
            saveProgress(progress);
            showMessage('Hai ottenuto il badge: Memory Master!', 'success');
        }
        
        // Badge: Reverse Engineer (5 livelli completati)
        if (progress.completedLevels.length >= 5 && !progress.badges.includes('reverse-engineer')) {
            progress.badges.push('reverse-engineer');
            saveProgress(progress);
            showMessage('Hai ottenuto il badge: Reverse Engineer!', 'success');
        }
        
        // Badge: Game Hacker (tutti i livelli completati)
        if (progress.completedLevels.length === 7 && !progress.badges.includes('game-hacker')) {
            progress.badges.push('game-hacker');
            saveProgress(progress);
            showMessage('Hai ottenuto il badge: Game Hacker! Complimenti per aver completato tutto il percorso!', 'success');
        }
    }
    
    // Gestisci il pulsante "Segna come completato" nelle pagine dei livelli
    const completeLevelBtn = document.getElementById('complete-level-btn');
    if (completeLevelBtn) {
        const levelNumber = parseInt(completeLevelBtn.getAttribute('data-level'));
        if (levelNumber) {
            completeLevelBtn.addEventListener('click', function() {
                markLevelAsComplete(levelNumber);
                
                // Se esiste un pulsante per il prossimo livello, rendilo cliccabile
                const nextLevel = levelNumber + 1;
                if (nextLevel <= 7) {
                    const nextLevelBtn = document.getElementById(`btn-${nextLevel}`);
                    if (nextLevelBtn) {
                        nextLevelBtn.classList.remove('locked');
                        nextLevelBtn.classList.add('unlocked');
                        nextLevelBtn.innerHTML = '<i class="fas fa-play"></i> Prossimo Livello';
                        
                        // Aggiungi evento di navigazione
                        nextLevelBtn.addEventListener('click', function(e) {
                            e.preventDefault();
                            window.location.href = `livello-${nextLevel}.html`;
                        });
                    }
                }
            });
        }
    }
    
    // Gestisci il pulsante di reset dei progressi
    const resetProgressBtn = document.getElementById('reset-progress');
    if (resetProgressBtn) {
        resetProgressBtn.addEventListener('click', function() {
            if (confirm('Sei sicuro di voler resettare tutti i tuoi progressi? Questa azione non può essere annullata.')) {
                progress = {
                    completedLevels: [],
                    completedLabs: [],
                    badges: []
                };
                saveProgress(progress);
                updateProgressDisplay();
                showMessage('Progressi resettati con successo.', 'success');
            }
        });
    }
    
    // Gestisci i pulsanti di completamento dei laboratori
    const completeLabBtns = document.querySelectorAll('.complete-lab-btn');
    completeLabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const labId = this.getAttribute('data-lab');
            if (labId && !progress.completedLabs.includes(labId)) {
                progress.completedLabs.push(labId);
                saveProgress(progress);
                showMessage(`Laboratorio "${labId}" completato!`, 'success');
                
                // Aggiorna visualizzazione
                this.innerHTML = '<i class="fas fa-check"></i> Completato';
                this.disabled = true;
            }
        });
    });
    
    // Inizializza la visualizzazione
    updateProgressDisplay();
    
    // Espone alcune funzioni globali per uso in altre pagine
    window.CheatDevProgress = {
        markLevelAsComplete: markLevelAsComplete,
        loadProgress: loadProgress,
        saveProgress: saveProgress,
        getProgress: () => progress
    };
});