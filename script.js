document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Header Scroll Effect & Navigation Menu
       ========================================================================== */
    const header = document.getElementById('main-header');
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Toggle Mobile Navigation
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close Mobile Menu on Nav Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileToggle && navMenu) {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }

            // Set active class on clicked link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    /* ==========================================================================
       2. Services Section - Tab Switching
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active classes
            button.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       3. Experience Builder - Dynamic Planner Logic
       ========================================================================== */
    const eventOptionCards = document.querySelectorAll('#builder-event-options .option-card');
    const guestRange = document.getElementById('builder-guest-range');
    const guestCountVal = document.getElementById('guest-count-val');

    // Addon Elements
    const addonWater = document.getElementById('addon-water-stage');
    const addonBoat = document.getElementById('addon-bridal-boat');
    const addonGlass = document.getElementById('addon-glasshouse');

    // Summary Output Elements
    const summaryBasePrice = document.getElementById('summary-base-price');
    const summaryCateringPrice = document.getElementById('summary-catering-price');
    const summaryAddonsPrice = document.getElementById('summary-addons-price');
    const summaryTotalPrice = document.getElementById('summary-total-price');
    const summaryGuestLabel = document.getElementById('summary-guest-label');
    const previewEventBadge = document.getElementById('preview-event-badge');
    const builderLiveImg = document.getElementById('builder-live-img');

    // Image mapping for Live Preview
    const eventImages = {
        wedding: '/assets/hero-24NRuuZ5.png',
        haldi: '/assets/haldi-CvsGd-qB.png',
        reception: '/assets/hall-DW53exNm.png',
        corporate: '/assets/hero-24NRuuZ5.png'
    };

    let selectedEventType = 'wedding';
    let basePrice = 350000;
    let cateringRatePerGuest = 1000; // default catering cost per guest in Rupees

    // Set prices for event types
    const eventTypeConfig = {
        wedding: { base: 350000, rate: 1000, label: 'Wedding' },
        haldi: { base: 350000, rate: 800, label: 'Haldi & Sangeet' },
        reception: { base: 350000, rate: 1200, label: 'Reception' },
        corporate: { base: 350000, rate: 900, label: 'Corporate Event' }
    };

    // Card Selection
    eventOptionCards.forEach(card => {
        card.addEventListener('click', () => {
            eventOptionCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            selectedEventType = card.getAttribute('data-value');
            const config = eventTypeConfig[selectedEventType];

            basePrice = config.base;
            cateringRatePerGuest = config.rate;
            previewEventBadge.textContent = config.label;

            // Update preview image
            if (builderLiveImg && eventImages[selectedEventType]) {
                builderLiveImg.src = eventImages[selectedEventType];
            }

            calculateTotalEstimate();
        });
    });

    // Guest Range Slider
    if (guestRange) {
        guestRange.addEventListener('input', () => {
            const val = guestRange.value;
            guestCountVal.textContent = val;
            summaryGuestLabel.textContent = val;
            calculateTotalEstimate();
        });
    }

    // Addon Checkbox Listeners
    [addonWater, addonBoat, addonGlass].forEach(addon => {
        if (addon) {
            addon.addEventListener('change', calculateTotalEstimate);
        }
    });

    function calculateTotalEstimate() {
        const guestCount = parseInt(guestRange ? guestRange.value : 400);
        const cateringTotal = guestCount * cateringRatePerGuest;

        let addonsTotal = 0;
        if (addonWater && addonWater.checked) addonsTotal += parseInt(addonWater.getAttribute('data-price'));
        if (addonBoat && addonBoat.checked) addonsTotal += parseInt(addonBoat.getAttribute('data-price'));
        if (addonGlass && addonGlass.checked) addonsTotal += parseInt(addonGlass.getAttribute('data-price'));

        const overallTotal = basePrice + cateringTotal + addonsTotal;

        // Render values
        if (summaryBasePrice) summaryBasePrice.textContent = `₹${basePrice.toLocaleString('en-IN')}`;
        if (summaryCateringPrice) summaryCateringPrice.textContent = `₹${cateringTotal.toLocaleString('en-IN')}`;
        if (summaryAddonsPrice) summaryAddonsPrice.textContent = `₹${addonsTotal.toLocaleString('en-IN')}`;
        if (summaryTotalPrice) summaryTotalPrice.textContent = `₹${overallTotal.toLocaleString('en-IN')}`;

        return overallTotal;
    }

    // Initialize estimate
    calculateTotalEstimate();


    /* ==========================================================================
       4. Inquiry Modal & Floating Booking Trigger
       ========================================================================== */
    const inquiryModal = document.getElementById('inquiry-modal');
    const btnHeaderInquiry = document.getElementById('btn-header-inquiry');
    const heroCtaPrimary = document.getElementById('hero-cta-primary');
    const btnFloatInquiry = document.getElementById('btn-float-inquiry');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const btnBuilderBook = document.getElementById('btn-builder-book');

    // Modal Form inputs
    const modalType = document.getElementById('modal-type');
    const modalGuests = document.getElementById('modal-guests');
    const modalDate = document.getElementById('modal-date');
    const modalEstimateInput = document.getElementById('modal-estimate-input');
    const modalAddonWater = document.getElementById('modal-addon-water');
    const modalAddonBoat = document.getElementById('modal-addon-boat');
    const modalAddonGlass = document.getElementById('modal-addon-glass');
    const modalEstimateWrap = document.getElementById('modal-estimate-wrap');
    const modalEstimateVal = document.getElementById('modal-estimate-val');

    // Trigger modal for inline booking CTA
    const inlineInquiryBtns = document.querySelectorAll('.btn-inquiry-trigger');

    function openModal(defaultEvent = '', customEstimate = null) {
        if (!inquiryModal) return;
        inquiryModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll

        if (defaultEvent) {
            modalType.value = defaultEvent;
        }

        if (customEstimate) {
            modalEstimateWrap.style.display = 'flex';
            modalEstimateVal.textContent = `₹${customEstimate.toLocaleString('en-IN')}`;
            if (modalEstimateInput) {
                modalEstimateInput.value = `₹${customEstimate.toLocaleString('en-IN')}`;
            }
        } else {
            modalEstimateWrap.style.display = 'none';
            if (modalEstimateInput) {
                modalEstimateInput.value = '';
            }
        }
    }

    function closeModal() {
        if (!inquiryModal) return;
        inquiryModal.classList.remove('active');
        document.body.style.overflow = ''; // Release background scroll
    }

    if (btnHeaderInquiry) btnHeaderInquiry.addEventListener('click', () => openModal());
    if (heroCtaPrimary) heroCtaPrimary.addEventListener('click', () => openModal());
    if (btnFloatInquiry) btnFloatInquiry.addEventListener('click', () => openModal());
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

    // Close on overlay click
    inquiryModal.addEventListener('click', (e) => {
        if (e.target === inquiryModal) {
            closeModal();
        }
    });

    // Close on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Trigger modal from Tab content CTA buttons
    inlineInquiryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const eventVal = btn.getAttribute('data-event');
            openModal(eventVal);
        });
    });

    // Hook up Experience Builder to Modal
    if (btnBuilderBook) {
        btnBuilderBook.addEventListener('click', () => {
            const totalEst = calculateTotalEstimate();
            const config = eventTypeConfig[selectedEventType];

            // Set fields in modal form based on configurator choice
            if (modalType) {
                modalType.value = config.label;
            }
            if (modalGuests) {
                modalGuests.value = guestRange.value;
            }
            if (modalAddonWater) {
                modalAddonWater.checked = addonWater.checked;
            }
            if (modalAddonBoat) {
                modalAddonBoat.checked = addonBoat.checked;
            }
            if (modalAddonGlass) {
                modalAddonGlass.checked = addonGlass.checked;
            }

            openModal(config.label, totalEst);
        });
    }


    /* ==========================================================================
       5. Form Submissions & Custom Toast Notifications
       ========================================================================== */
    const heroQuickForm = document.getElementById('hero-quick-form');
    const modalInquiryForm = document.getElementById('modal-inquiry-form');
    const toast = document.getElementById('toast-message');
    const toastTitle = document.getElementById('toast-title');
    const toastBody = document.getElementById('toast-body');

    function showToast(title, body) {
        if (!toast) return;
        toastTitle.textContent = title;
        toastBody.textContent = body;
        toast.classList.add('active');

        setTimeout(() => {
            toast.classList.remove('active');
        }, 4000);
    }

    if (heroQuickForm) {
        heroQuickForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const qDate = document.getElementById('quick-date').value;
            const qGuests = document.getElementById('quick-guests').value;
            const qType = document.getElementById('quick-type').value;

            // Format dates for friendly display
            const eventDateFormatted = new Date(qDate).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            });

            // Set the modal inputs directly so they carry over
            if (modalDate) {
                modalDate.value = qDate;
            }
            if (modalGuests) {
                const guestVal = parseInt(qGuests);
                if (!isNaN(guestVal)) {
                    modalGuests.value = guestVal;
                }
            }

            showToast('Date Checked!', `Awesome, ${qType.toUpperCase()} is available on ${eventDateFormatted}. Open package details next!`);
            heroQuickForm.reset();

            // Wait slightly, then open the main inquiry modal pre-loaded with details
            setTimeout(() => {
                const eventLabelMap = {
                    wedding: 'Wedding',
                    reception: 'Reception',
                    birthday: 'Birthday',
                    haldi: 'Haldi & Sangeet',
                    corporate: 'Corporate Event'
                };
                openModal(eventLabelMap[qType] || 'Wedding');
            }, 1000);
        });
    }

    if (modalInquiryForm) {
        modalInquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const clientName = document.getElementById('modal-name').value;
            const submitBtn = modalInquiryForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            // FormSubmit.co Integration via AJAX Fetch
            const actionUrl = modalInquiryForm.action || 'https://formsubmit.co/sterlingpalacepatna@gmail.com';
            const ajaxUrl = actionUrl.includes('/ajax/') ? actionUrl : actionUrl.replace('formsubmit.co/', 'formsubmit.co/ajax/');

            const formData = new FormData(modalInquiryForm);

            fetch(ajaxUrl, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
                .then(response => {
                    if (response.ok) {
                        closeModal();
                        showToast('Royal package requested!', `Thank you ${clientName}. Our dedicated event curator will call you soon.`);
                        modalInquiryForm.reset();
                    } else {
                        throw new Error('Submission response not ok');
                    }
                })
                .catch((error) => {
                    console.error('Submission Error:', error);
                    showToast('Submission Error', 'Please try calling us directly on +91 9525765555.');
                })
                .finally(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
        });
    }


    /* ==========================================================================
       6. Gallery Filtering & Lightbox Overlay
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxCloseBtn = document.getElementById('lightbox-close-btn');

    // Filter Items
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.getAttribute('data-filter');

            // Set active class
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Hide/Show items
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');

                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    // Animation delay for smooth staggering
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 400);
                }
            });
        });
    });

    // Lightbox triggers
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('.gallery-hover h4').textContent;
            const desc = item.querySelector('.gallery-hover p').textContent;

            if (lightboxImg && img) {
                lightboxImg.src = img.src;
                lightboxTitle.textContent = title;
                lightboxDesc.textContent = desc;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }


    /* ==========================================================================
       7. FAQ Accordion Panel Expansion
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentNode;
            const answer = item.querySelector('.faq-answer');
            const isActive = item.classList.contains('active');

            // Close all items
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                const ans = i.querySelector('.faq-answer');
                if (ans) ans.style.maxHeight = null;
            });

            // If not active, open clicked item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });


    /* ==========================================================================
       8. Testimonials Card Slider
       ========================================================================== */
    const track = document.getElementById('testimonial-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const nextBtn = document.getElementById('slider-next');
    const prevBtn = document.getElementById('slider-prev');
    const dotsContainer = document.getElementById('slider-dots-container');

    if (track && cards.length > 0) {
        let currentIndex = 0;
        const slideCount = cards.length;

        // Create dots dynamically
        for (let i = 0; i < slideCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                moveToSlide(i);
            });
            dotsContainer.appendChild(dot);
        }

        const dots = document.querySelectorAll('.dot');

        function moveToSlide(index) {
            if (index < 0) index = slideCount - 1;
            if (index >= slideCount) index = 0;

            currentIndex = index;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;

            // Update dots
            dots.forEach(d => d.classList.remove('active'));
            if (dots[currentIndex]) dots[currentIndex].classList.add('active');
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                moveToSlide(currentIndex + 1);
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                moveToSlide(currentIndex - 1);
            });
        }

        // Auto slide every 6 seconds
        let autoSlide = setInterval(() => {
            moveToSlide(currentIndex + 1);
        }, 6000);

        // Pause auto-sliding when mouse enters track
        track.addEventListener('mouseenter', () => {
            clearInterval(autoSlide);
        });

        // Resume when leaving
        track.addEventListener('mouseleave', () => {
            autoSlide = setInterval(() => {
                moveToSlide(currentIndex + 1);
            }, 6000);
        });
    }

    /* ==========================================================================
       9. Scroll Reveal Animations (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll(
        '.reveal-fade, .reveal-slide-left, .reveal-slide-right, .reveal-slide-up, .reveal-zoom, .reveal-stagger-item'
    );

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve after showing for performance
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       10. Typewriter Animation for Hero Title
       ========================================================================== */
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const words = ['शादी', 'Birthday', 'Corporate Events'];
        let wordIndex = 0;
        let charIndex = words[0].length; // Start with the first word fully written
        let isDeleting = true;

        function type() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                charIndex--;
            } else {
                charIndex++;
            }

            typewriterElement.textContent = currentWord.substring(0, charIndex);

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentWord.length) {
                // Word is fully typed, pause before deleting
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                // Word is fully deleted, move to next word
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500; // Pause before typing next word
            }

            setTimeout(type, typeSpeed);
        }

        // Start the effect after an initial delay
        setTimeout(type, 2000);
    }

});
