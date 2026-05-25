document.addEventListener('DOMContentLoaded', () => {

    // --- ACCORDION CONFIGURATION (EXPAND / COLLAPSE WEEKS) ---
    const accordions = document.querySelectorAll('.week-header');
    
    accordions.forEach(header => {
        header.addEventListener('click', () => {
            const accordion = header.parentElement;
            accordion.classList.toggle('expanded');
        });
    });

    // --- SIDEBAR EXPAND/COLLAPSE GLOBAL CONTROL ACTIONS ---
    const expandAllBtn = document.getElementById('expandAllBtn');
    const collapseAllBtn = document.getElementById('collapseAllBtn');
    const allWeeks = document.querySelectorAll('.week-accordion');

    if (expandAllBtn && collapseAllBtn) {
        expandAllBtn.addEventListener('click', () => {
            allWeeks.forEach(week => week.classList.add('expanded'));
        });

        collapseAllBtn.addEventListener('click', () => {
            allWeeks.forEach(week => week.classList.remove('expanded'));
        });
    }

    // --- REAL-TIME SEARCH / FILTER FUNCTIONALITY ---
    const searchInput = document.getElementById('searchInput');
    const dayCards = document.querySelectorAll('.day-card');
    const m46Blocks = document.querySelectorAll('.m46-block');
    const resourcesCard = document.querySelector('#resources .card');
    const rulesCard = document.querySelector('#rules .card');
    const separators = document.querySelectorAll('.separator-dash, .separator-banner');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        // If something is typed, open all accordion sections to show matching elements
        if (query.length > 0) {
            allWeeks.forEach(week => week.classList.add('expanded'));
        }

        // Filter Day Cards
        dayCards.forEach(card => {
            const searchableText = card.getAttribute('data-search') || '';
            if (searchableText.includes(query)) {
                card.style.display = 'block';
                // Handle matching next sibling elements that are dashed layout dividers
                let nextEl = card.nextElementSibling;
                if (nextEl && (nextEl.classList.contains('separator-dash') || nextEl.classList.contains('separator-banner'))) {
                    nextEl.style.display = 'block';
                }
            } else {
                card.style.display = 'none';
                let nextEl = card.nextElementSibling;
                if (nextEl && (nextEl.classList.contains('separator-dash') || nextEl.classList.contains('separator-banner'))) {
                    nextEl.style.display = 'none';
                }
            }
        });

        // Filter Month 4-6 Blocks
        m46Blocks.forEach(block => {
            const searchText = block.getAttribute('data-search') || '';
            block.style.display = searchText.includes(query) ? 'block' : 'none';
        });

        // Filter Resources
        if (resourcesCard) {
            const resText = resourcesCard.getAttribute('data-search') || '';
            resourcesCard.style.display = resText.includes(query) ? 'block' : 'none';
        }

        // Filter Rules
        if (rulesCard) {
            const rulesText = rulesCard.getAttribute('data-search') || '';
            rulesCard.style.display = rulesText.includes(query) ? 'block' : 'none';
        }
    });

    // --- ACTIVE NAVIGATION STATUS ON SCROLL ---
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section, #overview');

    window.addEventListener('scroll', () => {
        let currentSectionId = 'overview';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Offsets configured for sticky header heights tracking
            if (window.scrollY >= sectionTop - 120) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // --- STICKY TOP ROADMAP PROGRESS INDICATOR BAR ---
    const progressBar = document.getElementById('progressBar');
    
    window.addEventListener('scroll', () => {
        const totalScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollableHeight > 0) {
            const scrollPercentage = (window.scrollY / totalScrollableHeight) * 100;
            progressBar.style.width = `${scrollPercentage}%`;
        }
    });

    // --- COPY BUTTON CONTENT ELEMENT EXTRACTION CONTROLLER ---
    const copyButtons = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Extracts explicit text representation clean from container inner nodes
                const rawText = targetElement.innerText;
                
                navigator.clipboard.writeText(rawText).then(() => {
                    // Show confirmation notification banner
                    toast.classList.add('show');
                    setTimeout(() => {
                        toast.classList.remove('show');
                    }, 2500);
                }).catch(err => {
                    console.error('Failed to copy content text: ', err);
                });
            }
        });
    });

    // --- SCROLL TO TOP UTILITY ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});