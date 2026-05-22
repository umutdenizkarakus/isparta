/* ==========================================================================
   ISPARTA TERAS EVLERİ — INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // 1. STICKY HEADER SCROLL EFFECT
  // ==========================================================================
  const header = document.getElementById('main-header');

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  // ==========================================================================
  // 2. STATS COUNT-UP ANIMATION
  // ==========================================================================
  const stats = document.querySelectorAll('.stat-item h3');
  const statsSection = document.getElementById('hero-quick-stats');
  let animated = false;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const countUp = (element) => {
    const target = parseInt(element.getAttribute('data-target'), 10);
    if (prefersReducedMotion) {
      element.textContent = target > 999 ? target.toLocaleString('tr-TR') : target;
      return;
    }
    const duration = 2000;
    const startTime = performance.now();

    const updateCount = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);

      element.textContent = target > 999
        ? currentValue.toLocaleString('tr-TR')
        : currentValue;

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        element.textContent = target > 999 ? target.toLocaleString('tr-TR') : target;
      }
    };

    requestAnimationFrame(updateCount);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        stats.forEach(stat => countUp(stat));
        animated = true;
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }


  // ==========================================================================
  // 3. SCROLL REVEAL — .reveal elementleri görünür alana girince fade-in
  // ==========================================================================
  const revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  }


  // ==========================================================================
  // 4. INTERACTIVE PHASE EXPLORER (ETAP KAŞİFİ TABS)
  // ==========================================================================
  const etapData = {
    A: {
      title: 'A Etap',
      badge: 'Butik Geliştirme',
      description: 'Butik geliştirme ve hızlı çıkış yapmak isteyen yatırımcılar için ideal yapıda. Yapı ruhsatı ve tapusu tamamen hazır durumdadır.',
      area: '3.306 m²',
      capacity: '9 Yapı Alanı',
      status: 'Ruhsatı Hazır',
      statusColor: '#4ade80',
      showcaseIcon: '<i class="fa-solid fa-hotel" aria-hidden="true"></i>',
      showcaseTitle: 'Butik Geliştirme Fırsatı',
      showcaseBody: '9 adet müstakil villadan oluşan bu etap, hızlıca inşaata başlayıp kat karşılığı, hasılat paylaşımı veya doğrudan satışla yüksek karlılık sağlamak isteyen orta ölçekli inşaat firmaları için mükemmeldir.',
      isSpecial: false
    },
    B: {
      title: 'B Etap',
      badge: 'Geniş Yatırım',
      description: 'Geniş yatırım alanına sahip bu etap, orta-büyük ölçekli konut projeleri geliştirmek isteyen yapı kooperatifleri ve müteahhitler için yüksek hacimli getiri vadediyor.',
      area: '4.991 m²',
      capacity: '14 Yapı Alanı',
      status: 'Ruhsatı Hazır',
      statusColor: '#4ade80',
      showcaseIcon: '<i class="fa-solid fa-trowel-bricks" aria-hidden="true"></i>',
      showcaseTitle: 'Toplu Yatırım & JV',
      showcaseBody: '14 yapı alanı kapasitesiyle kooperatif alımları için uygun fiyat avantajı ve kademeli geliştirme/teslimat imkanı sunmaktadır. Hasılat paylaşımı için ideal bir alandır.',
      isSpecial: false
    },
    C: {
      title: 'C Etap',
      badge: 'Geniş Parselasyon',
      description: 'Geniş parselasyonu ile doğa içinde lüks ve yüksek metrekareli malikaneler tasarlamak isteyen premium son kullanıcılar için özel olarak planlanmıştır.',
      area: '5.019 m²',
      capacity: '10 Yapı Alanı',
      status: 'Ruhsatı Hazır',
      statusColor: '#4ade80',
      showcaseIcon: '<i class="fa-solid fa-house-chimney-window" aria-hidden="true"></i>',
      showcaseTitle: 'Doğa İçi Lüks Yaşam',
      showcaseBody: 'Parsel başına düşen geniş metrekare alanı sayesinde, geniş havuzlu bahçeler ve yüksek mahremiyetli müstakil yaşam konsepti oluşturmak isteyen aileler için benzersizdir.',
      isSpecial: false
    },
    D: {
      title: 'D Etap',
      badge: 'Dengeli Yerleşim',
      description: 'Dengeli yerleşimi ve asfalta mükemmel cephesi sayesinde konforlu erişim ve yüksek görünürlük arayan kurumsal veya bireysel geliştiricilere hitap etmektedir.',
      area: '4.995 m²',
      capacity: '10 Yapı Alanı',
      status: 'Ruhsatı Hazır',
      statusColor: '#4ade80',
      showcaseIcon: '<i class="fa-solid fa-compass" aria-hidden="true"></i>',
      showcaseTitle: 'Yüksek Görünürlük & Cephe',
      showcaseBody: '10 adet dengeli dağılımlı yapı alanı. Hem site içi konforlu sirkülasyonu hem de kesintisiz vadi manzarasını en iyi açıyla sunan parsellerden oluşur.',
      isSpecial: false
    },
    E: {
      title: 'E Etap',
      badge: 'Çıpa Etap — Özel Yatırım',
      description: "En büyük etap olan E Etap, projenin 'Çıpa Etap' konumundadır. Butik otel, sağlık kompleksi, glamping veya wellness/yaşam merkezi gibi ticari ve prestijli yatırımlara doğrudan uygundur.",
      area: '7.479 m²',
      capacity: '18 Yapı Alanı',
      status: 'Ruhsat Alınabilir',
      statusColor: '#C9A961',
      showcaseIcon: '<i class="fa-solid fa-spa" aria-hidden="true"></i>',
      showcaseTitle: 'E Etap Çıpa Stratejisi',
      showcaseBody: "18 yapı kapasitesi ve 7.479 m²'lik dev alanı ile butik otel, senior living (yaşlı yaşam kompleksi) veya wellness oteli kurarak sürekli döviz bazlı yüksek turizm geliri elde etme fırsatı.",
      isSpecial: true
    }
  };

  const tabButtons = document.querySelectorAll('.etap-tab-btn');
  const etapTitle = document.getElementById('etap-title');
  const etapDesc = document.getElementById('etap-description');
  const matrixArea = document.getElementById('etap-matrix-area');
  const matrixCapacity = document.getElementById('etap-matrix-capacity');
  const matrixStatus = document.getElementById('etap-matrix-status');
  const showcasePanel = document.getElementById('etap-showcase-panel');
  const showcaseIcon = document.getElementById('etap-showcase-icon');
  const showcaseTitle = document.getElementById('etap-showcase-title');
  const showcaseBody = document.getElementById('etap-showcase-body');
  const contentBox = document.getElementById('etap-content-panel');

  const updateEtap = (etapKey) => {
    const data = etapData[etapKey];
    if (!data) return;

    if (!prefersReducedMotion && contentBox) {
      contentBox.style.opacity = 0;
      contentBox.style.transform = 'translateY(10px)';
      contentBox.style.transition = 'all 0.3s ease';
    }

    const apply = () => {
      etapTitle.innerHTML = `${data.title} <span class="etap-badge" style="${data.isSpecial ? 'background: var(--gradient-gold); color: var(--color-koyu-mor);' : ''}">${data.badge}</span>`;
      etapDesc.textContent = data.description;
      matrixArea.textContent = data.area;
      matrixCapacity.textContent = data.capacity;
      matrixStatus.textContent = data.status;
      matrixStatus.style.color = data.statusColor;
      showcaseIcon.innerHTML = data.showcaseIcon;
      showcaseTitle.textContent = data.showcaseTitle;
      showcaseBody.textContent = data.showcaseBody;

      showcasePanel.classList.toggle('special', data.isSpecial);

      if (contentBox) {
        contentBox.style.opacity = 1;
        contentBox.style.transform = 'translateY(0)';
      }
    };

    prefersReducedMotion ? apply() : setTimeout(apply, 300);
  };

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      tabButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');
      updateEtap(button.getAttribute('data-etap'));
    });
  });


  // ==========================================================================
  // 5. LOCATION PROGRESS BARS
  // ==========================================================================
  const progressFills = document.querySelectorAll('.distance-progress-fill');
  const progressSection = document.getElementById('location-progress-list');
  let progressAnimated = false;

  const animateProgress = () => {
    progressFills.forEach(fill => {
      const width = fill.getAttribute('data-width');
      fill.style.width = width + '%';
    });
  };

  if (progressSection) {
    const progressObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !progressAnimated) {
          animateProgress();
          progressAnimated = true;
          progressObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    progressObserver.observe(progressSection);
  }


  // ==========================================================================
  // 6. FAQ ACCORDION (aria-expanded ile erişilebilir)
  // ==========================================================================
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const answer = faqItem.querySelector('.faq-answer');
      const isActive = faqItem.classList.contains('active');

      // Hepsini kapat
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const ans = item.querySelector('.faq-answer');
        const btn = item.querySelector('.faq-question');
        if (ans) ans.style.maxHeight = null;
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        faqItem.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });


  // ==========================================================================
  // 7. LEAD GENERATION FORM
  //    NOT: Google Sheets entegrasyonu için aşağıdaki APPS_SCRIPT_URL'i
  //         dolduracaksınız (kurulum adımları README'de).
  // ==========================================================================
  const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx2yKXSWW90ngx7hQVi4JJfXDp6ij7tDWwpmmR1slWsHaFqnXVqLAVWMqDptzo5E2e_Ww/exec';

  const form = document.getElementById('lead-generation-form');
  const formMessage = document.getElementById('submit-form-message');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-input-name');
      const emailInput = document.getElementById('form-input-email');
      const phoneInput = document.getElementById('form-input-phone');
      const citySelect = document.getElementById('form-input-city');
      const kvkkCheck = document.getElementById('form-check-kvkk');
      const marketingCheck = document.getElementById('form-check-marketing');

      formMessage.className = 'form-message';
      formMessage.style.display = 'none';

      const showError = (msg, field) => {
        formMessage.textContent = msg;
        formMessage.classList.add('error');
        formMessage.style.display = 'block';
        if (field) field.focus();
      };

      if (nameInput.value.trim().length < 3) {
        return showError('Lütfen adınızı ve soyadınızı eksiksiz girin.', nameInput);
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
        return showError('Lütfen geçerli bir e-posta adresi girin.', emailInput);
      }
      if (!/^(05|5)[0-9]{9}$/.test(phoneInput.value.trim().replace(/\s+/g, ''))) {
        return showError('Lütfen telefon numaranızı girin (Örn: 05xxxxxxxxx).', phoneInput);
      }
      if (!citySelect.value) {
        return showError('Lütfen bulunduğunuz şehri seçin.', citySelect);
      }
      if (!kvkkCheck.checked) {
        return showError('Devam etmek için KVKK Aydınlatma Metni\'ni onaylamalısınız.');
      }

      const submitBtn = document.getElementById('form-submit-button');
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Gönderiliyor...';

      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        city: citySelect.value,
        marketingConsent: marketingCheck ? marketingCheck.checked : false,
        timestamp: new Date().toISOString(),
        source: 'index.html'
      };

      try {
        if (APPS_SCRIPT_URL) {
          // GET + URL parametresi — Apps Script ile en güvenilir yöntem
          const params = new URLSearchParams();
          Object.entries(payload).forEach(([k, v]) => params.append(k, String(v)));
          await fetch(APPS_SCRIPT_URL + '?' + params.toString(), { mode: 'no-cors' });
        } else {
          // URL henüz tanımlı değilse, simülasyon
          await new Promise(r => setTimeout(r, 800));
          console.warn('[Form] APPS_SCRIPT_URL boş — gerçek gönderim yapılmadı. app.js içinden URL\'i girin.');
        }

        formMessage.innerHTML = '<strong>Ön Başvurunuz Başarıyla Alındı!</strong><br>Yatırım danışmanlarımız en kısa sürede sizinle iletişime geçecektir.';
        formMessage.classList.add('success');
        formMessage.style.display = 'block';
        form.reset();
        formMessage.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });

        // Analytics event (varsa)
        if (typeof gtag === 'function') {
          gtag('event', 'generate_lead', {
            event_category: 'form',
            event_label: 'lead_generation_form'
          });
        }
      } catch (err) {
        showError('Gönderim sırasında bir hata oluştu. Lütfen tekrar deneyin veya bizi 444 0 982\'den arayın.');
        console.error('Form submit error:', err);
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  }


  // ==========================================================================
  // 8. MOBİL MENÜ (CSS class tabanlı)
  // ==========================================================================
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('navigation-menu');

  const closeMobileMenu = () => {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Menüyü Aç');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', isOpen ? 'Menüyü Kapat' : 'Menüyü Aç');
      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 992) closeMobileMenu();
      });
    });
  }


  // ==========================================================================
  // 9. MODAL'LAR (KVKK / Kullanım / Çerez)
  // ==========================================================================
  const openModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    const focusable = modal.querySelector('.modal-close');
    if (focusable) focusable.focus();
  };

  const closeAllModals = () => {
    document.querySelectorAll('.modal').forEach(m => { m.hidden = true; });
    document.body.classList.remove('modal-open');
  };

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-modal-open]');
    if (opener) {
      e.preventDefault();
      openModal(opener.getAttribute('data-modal-open'));
      return;
    }
    if (e.target.closest('[data-modal-close]')) {
      closeAllModals();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });


  // ==========================================================================
  // 10. ÇEREZ ONAY BANDI
  // ==========================================================================
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieAccept = document.getElementById('cookie-accept');
  const cookieReject = document.getElementById('cookie-reject');
  const COOKIE_KEY = 'ispart_cookie_consent';

  const setCookieConsent = (value) => {
    try { localStorage.setItem(COOKIE_KEY, value); } catch (_) {}
    if (cookieBanner) cookieBanner.hidden = true;
  };

  if (cookieBanner) {
    let consent = null;
    try { consent = localStorage.getItem(COOKIE_KEY); } catch (_) {}
    if (!consent) {
      // İlk ziyaret — bandı göster (küçük gecikme ile daha doğal)
      setTimeout(() => { cookieBanner.hidden = false; }, 600);
    }
  }

  if (cookieAccept) cookieAccept.addEventListener('click', () => setCookieConsent('accepted'));
  if (cookieReject) cookieReject.addEventListener('click', () => setCookieConsent('rejected'));


  // ==========================================================================
  // 11. ANALYTICS EVENT TRACKING (telefon + WhatsApp tıklamaları)
  // ==========================================================================
  const trackEvent = (name, params = {}) => {
    if (typeof gtag === 'function') gtag('event', name, params);
    if (typeof fbq === 'function') fbq('trackCustom', name, params);
  };

  document.querySelectorAll('a[href^="tel:"]').forEach(a => {
    a.addEventListener('click', () => trackEvent('phone_click', { value: a.href }));
  });

  const waBtn = document.getElementById('whatsapp-float-button');
  if (waBtn) {
    waBtn.addEventListener('click', () => trackEvent('whatsapp_click'));
  }

});
