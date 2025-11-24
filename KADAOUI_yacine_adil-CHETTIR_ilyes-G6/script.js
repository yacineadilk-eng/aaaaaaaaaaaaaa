/* ========================================
   DOCUMENTATION GAMESTORE - SCRIPT JS
   ======================================== */

$(document).ready(function() {
    console.log('Documentation jQuery chargée!');
    
    // Initialisation
    initSmoothScroll();
    initActiveNavigation();
    initCopyCode();
    initScrollAnimations();
    initBackToTop();
});

/* ========================================
   SMOOTH SCROLL
   ======================================== */
function initSmoothScroll() {
    $('.nav-link').on('click', function(e) {
        e.preventDefault();
        
        const targetId = $(this).attr('href');
        const $target = $(targetId);
        
        if ($target.length) {
            // Mise à jour de la navigation active
            $('.nav-link').removeClass('active');
            $(this).addClass('active');
            
            // Scroll animé
            $('html, body').animate({
                scrollTop: $target.offset().top - 100
            }, 800, 'swing');
        }
    });
}

/* ========================================
   ACTIVE NAVIGATION DETECTION
   ======================================== */
function initActiveNavigation() {
    const sections = $('.content-section');
    const navLinks = $('.nav-link');
    
    $(window).on('scroll', function() {
        let currentSection = '';
        const scrollPos = $(window).scrollTop() + 150;
        
        sections.each(function() {
            const sectionTop = $(this).offset().top;
            const sectionId = $(this).attr('id');
            
            if (scrollPos >= sectionTop) {
                currentSection = sectionId;
            }
        });
        
        if (currentSection) {
            navLinks.removeClass('active');
            $(`.nav-link[href="#${currentSection}"]`).addClass('active');
        }
    });
}

/* ========================================
   COPY CODE FUNCTIONALITY
   ======================================== */
function initCopyCode() {
    $('.copy-btn').on('click', function() {
        const $btn = $(this);
        const $codeBlock = $btn.closest('.code-block');
        const code = $codeBlock.find('code').text();
        
        // Copier dans le presse-papiers
        copyToClipboard(code);
        
        // Animation de confirmation
        const originalHTML = $btn.html();
        $btn.html('<i class="fas fa-check"></i> Copié!')
            .css('background', '#28a745');
        
        setTimeout(function() {
            $btn.html(originalHTML)
                .css('background', '');
        }, 2000);
    });
}

function copyToClipboard(text) {
    // Méthode moderne (Clipboard API)
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function() {
            console.log('Code copié avec succès!');
        }).catch(function(err) {
            console.error('Erreur de copie:', err);
            fallbackCopy(text);
        });
    } else {
        // Fallback pour les anciens navigateurs
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const $temp = $('<textarea>');
    $('body').append($temp);
    $temp.val(text).select();
    
    try {
        document.execCommand('copy');
        console.log('Code copié (fallback)!');
    } catch (err) {
        console.error('Erreur de copie:', err);
    }
    
    $temp.remove();
}

/* ========================================
   SCROLL ANIMATIONS
   ======================================== */
function initScrollAnimations() {
    const animatedElements = $('.content-card, .feature-card, .stat-card, .usage-card');
    
    function checkVisibility() {
        const windowHeight = $(window).height();
        const scrollTop = $(window).scrollTop();
        
        animatedElements.each(function() {
            const $element = $(this);
            const elementTop = $element.offset().top;
            
            if (scrollTop + windowHeight > elementTop + 100) {
                $element.addClass('visible');
            }
        });
    }
    
    // Vérifier au chargement
    checkVisibility();
    
    // Vérifier au scroll
    $(window).on('scroll', function() {
        checkVisibility();
    });
}

/* ========================================
   BACK TO TOP BUTTON
   ======================================== */
function initBackToTop() {
    const $backToTop = $('.back-to-top');
    
    // Afficher/masquer selon la position du scroll
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 300) {
            $backToTop.fadeIn(300);
        } else {
            $backToTop.fadeOut(300);
        }
    });
    
    // Scroll vers le haut au clic
    $('.btn-top').on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 800, 'swing');
    });
}

/* ========================================
   GLOBAL FUNCTION: SCROLL TO TOP
   ======================================== */
function scrollToTop() {
    $('html, body').animate({
        scrollTop: 0
    }, 800, 'swing');
}

/* ========================================
   SEARCH FUNCTIONALITY (Bonus)
   ======================================== */
function initSearch() {
    const $searchInput = $('#search-input');
    const $searchResults = $('#search-results');
    
    if ($searchInput.length === 0) return;
    
    $searchInput.on('keyup', function() {
        const searchTerm = $(this).val().toLowerCase().trim();
        
        if (searchTerm === '') {
            $searchResults.html('').hide();
            return;
        }
        
        // Rechercher dans les sections
        let results = [];
        $('.content-section').each(function() {
            const $section = $(this);
            const sectionId = $section.attr('id');
            const sectionTitle = $section.find('h2').text();
            const sectionContent = $section.text().toLowerCase();
            
            if (sectionContent.includes(searchTerm)) {
                results.push({
                    id: sectionId,
                    title: sectionTitle,
                    preview: extractPreview(sectionContent, searchTerm)
                });
            }
        });
        
        // Afficher les résultats
        if (results.length > 0) {
            let html = '<ul class="search-results-list">';
            results.forEach(function(result) {
                html += `
                    <li>
                        <a href="#${result.id}">
                            <strong>${result.title}</strong>
                            <p>${result.preview}</p>
                        </a>
                    </li>
                `;
            });
            html += '</ul>';
            $searchResults.html(html).show();
        } else {
            $searchResults.html('<p class="no-results">Aucun résultat trouvé</p>').show();
        }
    });
}

function extractPreview(content, searchTerm) {
    const index = content.indexOf(searchTerm);
    const start = Math.max(0, index - 50);
    const end = Math.min(content.length, index + searchTerm.length + 50);
    return '...' + content.substring(start, end) + '...';
}

/* ========================================
   SIDEBAR TOGGLE (Mobile)
   ======================================== */
function initSidebarToggle() {
    // Créer le bouton de menu (pour mobile)
    if ($(window).width() <= 768) {
        const $menuBtn = $('<button class="mobile-menu-btn"><i class="fas fa-bars"></i></button>');
        $('.navbar').append($menuBtn);
        
        $menuBtn.on('click', function() {
            $('.sidebar').toggleClass('active');
        });
        
        // Fermer la sidebar au clic sur un lien
        $('.nav-link').on('click', function() {
            if ($(window).width() <= 768) {
                $('.sidebar').removeClass('active');
            }
        });
    }
}

/* ========================================
   PRINT FUNCTIONALITY
   ======================================== */
function printDocumentation() {
    window.print();
}

/* ========================================
   HOVER EFFECTS ENHANCEMENTS
   ======================================== */
$(document).on('mouseenter', '.feature-card', function() {
    $(this).find('.feature-icon').css('transform', 'scale(1.1) rotate(5deg)');
});

$(document).on('mouseleave', '.feature-card', function() {
    $(this).find('.feature-icon').css('transform', 'scale(1) rotate(0deg)');
});

/* ========================================
   CODE SYNTAX HIGHLIGHTING (Simple)
   ======================================== */
function enhanceCodeSyntax() {
    $('code').each(function() {
        let code = $(this).html();
        
        // Coloration basique (mots-clés)
        const keywords = ['function', 'var', 'let', 'const', 'if', 'else', 'for', 'while', 
                         'return', 'class', 'extends', 'new', 'this', 'public', 'private',
                         '<?php', '?>', 'echo', 'SELECT', 'FROM', 'WHERE', 'INSERT', 'UPDATE'];
        
        keywords.forEach(function(keyword) {
            const regex = new RegExp(`\\b${keyword}\\b`, 'g');
            code = code.replace(regex, `<span class="keyword">${keyword}</span>`);
        });
        
        // Strings
        code = code.replace(/(['"`])(.*?)\1/g, '<span class="string">$1$2$1</span>');
        
        // Comments
        code = code.replace(/(\/\/.*)/g, '<span class="comment">$1</span>');
        code = code.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>');
        
        $(this).html(code);
    });
}

/* ========================================
   NOTIFICATIONS (Bonus)
   ======================================== */
function showNotification(message, type = 'info') {
    const $notification = $(`
        <div class="notification notification-${type}">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `);
    
    $('body').append($notification);
    
    setTimeout(function() {
        $notification.addClass('show');
    }, 100);
    
    setTimeout(function() {
        $notification.removeClass('show');
        setTimeout(function() {
            $notification.remove();
        }, 300);
    }, 3000);
}

/* ========================================
   STATISTICS COUNTER ANIMATION
   ======================================== */
function animateCounters() {
    $('.stat-card h4').each(function() {
        const $counter = $(this);
        const target = parseInt($counter.text().replace(/\D/g, ''));
        
        if (isNaN(target)) return;
        
        let current = 0;
        const increment = target / 50;
        const suffix = $counter.text().replace(/[0-9]/g, '');
        
        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                $counter.text(target + suffix);
                clearInterval(timer);
            } else {
                $counter.text(Math.floor(current) + suffix);
            }
        }, 30);
    });
}

/* ========================================
   PROGRESS BARS (Si nécessaire)
   ======================================== */
function initProgressBars() {
    $('.progress-bar').each(function() {
        const $bar = $(this);
        const percentage = $bar.data('percentage');
        
        $bar.css('width', '0%');
        
        setTimeout(function() {
            $bar.animate({
                width: percentage + '%'
            }, 1500, 'swing');
        }, 200);
    });
}

/* ========================================
   TOOLTIPS (jQuery UI-like)
   ======================================== */
function initTooltips() {
    $('[data-tooltip]').on('mouseenter', function(e) {
        const text = $(this).data('tooltip');
        const $tooltip = $(`<div class="custom-tooltip">${text}</div>`);
        
        $('body').append($tooltip);
        
        $tooltip.css({
            top: e.pageY - $tooltip.outerHeight() - 10,
            left: e.pageX - ($tooltip.outerWidth() / 2)
        }).fadeIn(200);
        
        $(this).on('mouseleave', function() {
            $tooltip.fadeOut(200, function() {
                $(this).remove();
            });
        });
    });
}

/* ========================================
   TABLE OF CONTENTS GENERATOR (Auto)
   ======================================== */
function generateTableOfContents() {
    const $toc = $('#table-of-contents');
    if ($toc.length === 0) return;
    
    const $tocList = $('<ul></ul>');
    
    $('.content-section h2').each(function(index) {
        const $heading = $(this);
        const text = $heading.text();
        const id = $heading.parent().attr('id') || `section-${index}`;
        
        if (!$heading.parent().attr('id')) {
            $heading.parent().attr('id', id);
        }
        
        const $tocItem = $(`
            <li>
                <a href="#${id}">${text}</a>
            </li>
        `);
        
        $tocList.append($tocItem);
    });
    
    $toc.html($tocList);
}

/* ========================================
   DARK MODE TOGGLE (Bonus Feature)
   ======================================== */
function initDarkMode() {
    // Créer le bouton de dark mode
    const $darkModeBtn = $(`
        <button class="dark-mode-toggle" title="Activer le mode sombre">
            <i class="fas fa-moon"></i>
        </button>
    `);
    
    $('.navbar').append($darkModeBtn);
    
    // Vérifier la préférence sauvegardée
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        $('body').addClass('dark-mode');
        $darkModeBtn.html('<i class="fas fa-sun"></i>');
    }
    
    // Toggle dark mode
    $darkModeBtn.on('click', function() {
        $('body').toggleClass('dark-mode');
        const isNowDark = $('body').hasClass('dark-mode');
        
        // Sauvegarder la préférence
        localStorage.setItem('darkMode', isNowDark);
        
        // Changer l'icône
        if (isNowDark) {
            $(this).html('<i class="fas fa-sun"></i>');
        } else {
            $(this).html('<i class="fas fa-moon"></i>');
        }
        
        // Animation de transition
        $('body').css('transition', 'background 0.3s, color 0.3s');
    });
}

/* ========================================
   LOADING SCREEN (Optional)
   ======================================== */
$(window).on('load', function() {
    // Masquer le loading screen si présent
    $('.loading-screen').fadeOut(500);
    
    // Animer les compteurs
    animateCounters();
});

/* ========================================
   CONSOLE EASTER EGG
   ======================================== */
console.log('%c💻 GameStore Documentation ', 'color: #6c5ce7; font-size: 20px; font-weight: bold;');
console.log('%c🎮 Développé avec jQuery 3.6.0', 'color: #00b894; font-size: 14px;');
console.log('%c🏫 USTO-MB - 2025', 'color: #0984e3; font-size: 14px;');
console.log('%c✨ jQuery + PHP + MySQL', 'color: #fd79a8; font-size: 12px;');

/* ========================================
   EXPORT TO PDF (Conceptuel)
   ======================================== */
function exportToPDF() {
    showNotification('Export PDF en cours de développement...', 'info');
    // Nécessiterait une librairie comme jsPDF
}

/* ========================================
   LAZY LOADING IMAGES
   ======================================== */
function initLazyLoading() {
    $('img[data-src]').each(function() {
        const $img = $(this);
        const src = $img.data('src');
        
        $img.attr('src', src).on('load', function() {
            $img.addClass('loaded');
        });
    });
}

// Initialiser les fonctionnalités bonus
$(document).ready(function() {
    initSidebarToggle();
    // initDarkMode(); // Décommenter si vous voulez le mode sombre
    // initTooltips(); // Décommenter si vous ajoutez des tooltips
});
