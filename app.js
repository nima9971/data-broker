document.addEventListener('DOMContentLoaded', () => {

    const langSwitcher = document.getElementById('lang-switcher');

    // --- 1. Translations Dictionary ---
    const translations = {
        'en': {
            'site-title': 'PrivateConsulting',
            'nav-home': 'Home',
            'nav-process': 'Our Process',
            'nav-study': 'Case Study',
            'nav-pricing': 'Pricing',
            'nav-clients': 'Clients',
            'nav-menu-toggle': 'Menu',
            'hero-title': 'Unlock the Power of Your Data',
            'hero-subtitle': 'We transform complex data into clear, actionable insights that drive business growth. Premium analysis, tailored for you.',
            'hero-btn-plans': 'View Our Plans',
            'hero-btn-work': 'See Our Work',
            'process-title': 'Our Four-Step Process',
            'process-subtitle': 'A proven methodology for delivering accurate and impactful results, every time.',
            'process-step1-title': 'Collection',
            'process-step1-desc': 'We gather relevant data from various sources to build a comprehensive dataset.',
            'process-step2-title': 'Processing',
            'process-step2-desc': 'The raw data is cleaned, structured, and prepared for analysis.',
            'process-step3-title': 'Analysis',
            'process-step3-desc': 'Using advanced techniques, we uncover patterns, trends, and key insights.',
            'process-step4-title': 'Reporting',
            'process-step4-desc': 'Insights are visualized and presented in a clear, actionable report.',
            'example-title': 'From Raw Data to Real Strategy',
            'example-subtitle': 'See how we helped a leading e-commerce client increase their conversion rate by 25%.',
            'example-feat1': 'Identified key drop-off points in the user journey.',
            'example-feat2': 'Optimized product recommendations with machine learning.',
            'example-feat3': 'Delivered a dynamic dashboard for real-time monitoring.',
            'pricing-title': 'Flexible Plans for Every Need',
            'pricing-subtitle': 'Choose the plan that aligns with your business goals. All plans are fully customizable.',
            'plan-starter-title': 'Starter',
            'plan-per-month': '/ month',
            'plan-starter-feat1': 'Monthly Performance Report',
            'plan-starter-feat2': 'Competitor Analysis',
            'plan-starter-feat3': 'Dashboard Access',
            'plan-starter-feat4': 'Email Support',
            'plan-btn': 'Choose Plan',
            'plan-popular': 'Most Popular',
            'plan-pro-title': 'Professional',
            'plan-pro-feat1': 'Weekly Insight Reports',
            'plan-pro-feat2': 'Advanced Competitor Analysis',
            'plan-pro-feat3': 'Custom Interactive Dashboards',
            'plan-pro-feat4': 'Dedicated Analyst Support',
            'plan-ent-title': 'Enterprise',
            'plan-ent-price': 'Custom',
            'plan-ent-feat1': 'Bespoke Analysis & ML Models',
            'plan-ent-feat2': 'Full API Integration',
            'plan-ent-feat3': 'On-site Training & Workshops',
            'plan-ent-feat4': '24/7 Priority Support',
            'plan-btn-contact': 'Contact Us',
            'clients-title': 'Trusted by Industry Leaders',
            'testimonial1-text': '"PrivateConsulting delivered insights that were not just interesting, but fundamentally changed how we approach our marketing. An invaluable partner."',
            'testimonial1-name': 'Sarah Jenkins',
            'testimonial1-title': 'CMO, Tech Innovate Inc.',
            'testimonial2-text': '"The clarity and depth of their reports are unmatched. We were able to identify and fix inefficiencies we didn\'t even know we had."',
            'testimonial2-name': 'Mark Chen',
            'testimonial2-title': 'COO, Global Logistics Co.',
            'footer-about': 'Turning your data into a competitive advantage.',
            'footer-links-title': 'Quick Links',
            'footer-privacy': 'Privacy Policy',
            'footer-social-title': 'Connect With Us',
            'footer-copyright': '© 2025 PrivateConsulting. All Rights Reserved.',
            'cta-btn': 'Get In Touch'
        },
        'ar': {
            'site-title': 'رؤى البيانات برو',
            'nav-home': 'الرئيسية',
            'nav-process': 'منهجيتنا',
            'nav-study': 'دراسة حالة',
            'nav-pricing': 'الأسعار',
            'nav-clients': 'عملاؤنا',
            'nav-menu-toggle': 'القائمة',
            'hero-title': 'أطلق العنان لقوة بياناتك',
            'hero-subtitle': 'نحن نحوّل البيانات المعقدة إلى رؤى واضحة وقابلة للتنفيذ تدفع نمو الأعمال. تحليل متميز، مصمم خصيصًا لك.',
            'hero-btn-plans': 'عرض خططنا',
            'hero-btn-work': 'شاهد أعمالنا',
            'process-title': 'منهجيتنا ذات الأربع خطوات',
            'process-subtitle': 'منهجية مثبتة لتقديم نتائج دقيقة ومؤثرة في كل مرة.',
            'process-step1-title': 'الجمع',
            'process-step1-desc': 'نجمع البيانات ذات الصلة من مصادر مختلفة لبناء مجموعة بيانات شاملة.',
            'process-step2-title': 'المعالجة',
            'process-step2-desc': 'يتم تنظيف البيانات الأولية وهيكلتها وإعدادها للتحليل.',
            'process-step3-title': 'التحليل',
            'process-step3-desc': 'باستخدام تقنيات متقدمة، نكشف عن الأنماط والاتجاهات والرؤى الرئيسية.',
            'process-step4-title': 'التقارير',
            'process-step4-desc': 'يتم تصور الرؤى وتقديمها في تقرير واضح وقابل للتنفيذ.',
            'example-title': 'من البيانات الخام إلى الاستراتيجية الحقيقية',
            'example-subtitle': 'شاهد كيف ساعدنا عميلاً رائدًا في التجارة الإلكترونية على زيادة معدل التحويل بنسبة 25٪.',
            'example-feat1': 'تحديد نقاط التسرب الرئيسية في رحلة المستخدم.',
            'example-feat2': 'تحسين توصيات المنتجات باستخدام تعلم الآلة.',
            'example-feat3': 'تقديم لوحة تحكم ديناميكية للمراقبة في الوقت الفعلي.',
            'pricing-title': 'خطط مرنة لكل حاجة',
            'pricing-subtitle': 'اختر الخطة التي تتوافق مع أهداف عملك. جميع الخطط قابلة للتخصيص بالكامل.',
            'plan-starter-title': 'المبتدئة',
            'plan-per-month': '/ شهر',
            'plan-starter-feat1': 'تقرير أداء شهري',
            'plan-starter-feat2': 'تحليل المنافسين',
            'plan-starter-feat3': 'الوصول إلى لوحة التحكم',
            'plan-starter-feat4': 'دعم عبر البريد الإلكتروني',
            'plan-btn': 'اختر الخطة',
            'plan-popular': 'الأكثر شيوعًا',
            'plan-pro-title': 'الاحترافية',
            'plan-pro-feat1': 'تقارير رؤى أسبوعية',
            'plan-pro-feat2': 'تحليل متقدم للمنافسين',
            'plan-pro-feat3': 'لوحات تحكم تفاعلية مخصصة',
            'plan-pro-feat4': 'دعم من محلل مخصص',
            'plan-ent-title': 'المؤسسات',
            'plan-ent-price': 'مخصص',
            'plan-ent-feat1': 'تحليل مخصص ونماذج تعلم الآلة',
            'plan-ent-feat2': 'تكامل كامل مع API',
            'plan-ent-feat3': 'تدريب وورش عمل في الموقع',
            'plan-ent-feat4': 'دعم ذو أولوية 24/7',
            'plan-btn-contact': 'تواصل معنا',
            'clients-title': 'موثوقون من قبل رواد الصناعة',
            'testimonial1-text': '"قدمت رؤى البيانات برو رؤى لم تكن مثيرة للاهتمام فحسب، بل غيرت بشكل أساسي كيفية تعاملنا مع التسويق. شريك لا يقدر بثمن."',
            'testimonial1-name': 'سارة جنكينز',
            'testimonial1-title': 'مديرة التسويق، Tech Innovate Inc.',
            'testimonial2-text': '"وضوح وعمق تقاريرهم لا مثيل له. تمكنا من تحديد وإصلاح أوجه القصور التي لم نكن نعرف بوجودها."',
            'testimonial2-name': 'مارك تشين',
            'testimonial2-title': 'مدير العمليات، Global Logistics Co.',
            'footer-about': 'نحول بياناتك إلى ميزة تنافسية.',
            'footer-links-title': 'روابط سريعة',
            'footer-privacy': 'سياسة الخصوصية',
            'footer-social-title': 'تواصل معنا',
            'footer-copyright': '© 2025 رؤى البيانات برو. جميع الحقوق محفوظة.',
            'cta-btn': 'تواصل معنا'
        }
    };

    // --- 2. The main function to set the language ---
    const setLanguage = (lang) => {
        // Set attributes on the HTML tag
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        
        // Update the language switcher text
        langSwitcher.querySelector('span').textContent = lang === 'ar' ? 'English' : 'العربية';

        // Translate all elements with data-key
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
        
        // Save the chosen language to local storage
        localStorage.setItem('language', lang);
    };


    // --- 3. Event Listener for the language switcher ---
    langSwitcher.addEventListener('click', (e) => {
        e.preventDefault();
        const currentLang = localStorage.getItem('language') || 'en';
        const newLang = currentLang === 'en' ? 'ar' : 'en';
        setLanguage(newLang);
    });

    // --- 4. On page load, check local storage and set language ---
    const savedLang = localStorage.getItem('language') || 'en'; // Default to English
    setLanguage(savedLang);

});

// --- Intersection Observer for Section Animations ---
const processSection = document.querySelector('#process');

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // If the section is intersecting the viewport (i.e., visible)
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            // Optional: stop observing once it's visible so it only animates once
            observer.unobserve(entry.target); 
        }
    });
}, {
    threshold: 0.2 // Trigger when 20% of the section is visible
});

// Start observing the process section
if (processSection) {
    sectionObserver.observe(processSection);
}

// --- Intersection Observer for Example Section Animation ---
const exampleSection = document.querySelector('#example');

const exampleObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.25 // Trigger when 25% of the section is visible
});

if (exampleSection) {
    exampleObserver.observe(exampleSection);
}


