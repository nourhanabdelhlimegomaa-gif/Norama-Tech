/**
 * Norama Tech - Main JavaScript
 * Handles: i18n, Theme, Animations, Forms, Gallery, Swiper, Particles, Cursor
 */

(function () {
  'use strict';

  /* Apply saved theme/lang immediately to prevent flash */
  (function applyStoredPreferences() {
    const theme = localStorage.getItem('norama_theme') || 'dark';
    const lang = localStorage.getItem('norama_lang') || 'ar';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  })();

  /* ==========================================================================
     Configuration
     ========================================================================== */
  const CONFIG = {
    whatsapp: '966500000000',
    phone: '+966500000000',
    phoneDisplay: '+966 50 000 0000',
    email: 'info@noramatech.com',
    address: 'Riyadh, Saudi Arabia',
    storageKeys: {
      theme: 'norama_theme',
      lang: 'norama_lang'
    },
    social: {
      twitter: 'https://twitter.com/noramatech',
      facebook: 'https://facebook.com/noramatech',
      instagram: 'https://instagram.com/noramatech',
      linkedin: 'https://linkedin.com/company/noramatech',
      youtube: 'https://youtube.com/@noramatech',
      tiktok: 'https://tiktok.com/@noramatech',
      github: 'https://github.com/noramatech',
      whatsapp: 'https://wa.me/966500000000'
    }
  };

  /* ==========================================================================
     Translations (Arabic & English)
     ========================================================================== */
  const translations = {
    ar: {
      brand: 'نوراما تك',
      nav_home: 'الرئيسية',
      nav_about: 'من نحن',
      nav_services: 'الخدمات',
      nav_projects: 'المشاريع',
      nav_blog: 'المدونة',
      nav_gallery: 'المعرض',
      nav_courses: 'الكورسات',
      nav_contact: 'تواصل معنا',
      lang_switch: 'EN',
      hero_badge: 'نحو مستقبل رقمي أفضل',
      hero_title: 'نحوّل أفكارك إلى',
      hero_typed_1: 'حلول رقمية',
      hero_typed_2: 'تطبيقات ذكية',
      hero_typed_3: 'تجارب استثنائية',
      hero_desc: 'نوراما تك شركة تقنية رائدة تقدم حلولاً مبتكرة في تطوير المواقع والتطبيقات والتصميم والتسويق الرقمي.',
      hero_cta1: 'ابدأ مشروعك',
      hero_cta2: 'استكشف خدماتنا',
      about_badge: 'من نحن',
      about_title: 'شركة تقنية بخبرة عالمية',
      about_desc: 'نوراما تك شركة سعودية متخصصة في تقديم حلول تقنية متكاملة. نجمع بين الإبداع والتقنية لبناء منتجات رقمية تُحدث فرقاً حقيقياً في عالم الأعمال.',
      about_feat1: 'فريق خبراء محترفين',
      about_feat2: 'حلول مخصصة لكل عميل',
      about_feat3: 'دعم فني على مدار الساعة',
      about_feat4: 'أحدث التقنيات العالمية',
      about_more: 'اعرف المزيد',
      services_badge: 'خدماتنا',
      services_title: 'حلول تقنية متكاملة',
      services_desc: 'نقدم مجموعة شاملة من الخدمات التقنية لتلبية جميع احتياجات عملك الرقمي.',
      services_more: 'عرض جميع الخدمات',
      svc_web: 'تطوير مواقع',
      svc_web_desc: 'مواقع احترافية سريعة ومتجاوبة بأحدث التقنيات.',
      svc_app: 'تطوير تطبيقات',
      svc_app_desc: 'تطبيقات iOS و Android بتجربة مستخدم متميزة.',
      svc_ui: 'UI/UX',
      svc_ui_desc: 'تصاميم واجهات عصرية تركز على تجربة المستخدم.',
      svc_seo: 'SEO',
      svc_seo_desc: 'تحسين محركات البحث لزيادة الظهور والزيارات.',
      svc_marketing: 'التسويق الرقمي',
      svc_marketing_desc: 'حملات تسويقية ذكية عبر جميع المنصات.',
      svc_design: 'التصميم الجرافيكي',
      svc_design_desc: 'هوية بصرية احترافية تعكس علامتك التجارية.',
      btn_order: 'اطلب الخدمة',
      btn_whatsapp: 'واتساب',
      btn_email: 'بريد',
      projects_badge: 'مشاريعنا',
      projects_title: 'أعمال نفتخر بها',
      projects_desc: 'نماذج من مشاريعنا الناجحة التي نفذناها لعملائنا.',
      projects_more: 'عرض جميع المشاريع',
      proj1_name: 'منصة تجارة إلكترونية',
      proj1_desc: 'متجر إلكتروني متكامل مع نظام دفع وإدارة مخزون.',
      proj2_name: 'تطبيق توصيل',
      proj2_desc: 'تطبيق جوال لإدارة الطلبات والتوصيل الفوري.',
      proj3_name: 'لوحة تحكم ذكية',
      proj3_desc: 'نظام إدارة بيانات مع تحليلات وتقارير فورية.',
      btn_view_project: 'مشاهدة المشروع',
      blog_badge: 'المدونة',
      blog_title: 'آخر المقالات',
      blog_desc: 'مقالات ونصائح تقنية من فريق نوراما تك.',
      blog_more: 'عرض جميع المقالات',
      blog1_title: 'مستقبل تطوير الويب في 2026',
      blog1_desc: 'استكشف أحدث اتجاهات تطوير الويب والتقنيات الناشئة.',
      blog2_title: 'أهمية UI/UX في نجاح التطبيقات',
      blog2_desc: 'كيف تؤثر تجربة المستخدم على نجاح منتجك الرقمي.',
      blog3_title: 'دليل SEO الشامل للمبتدئين',
      blog3_desc: 'خطوات عملية لتحسين ظهور موقعك في محركات البحث.',
      blog4_title: 'الذكاء الاصطناعي في تطوير الويب',
      blog4_desc: 'كيف يغير الذكاء الاصطناعي سير عمل التطوير.',
      blog5_title: 'دليل الانتقال للسحابة',
      blog5_desc: 'خطوات عملية للانتقال الآمن للبنية السحابية.',
      blog6_title: 'أفضل ممارسات Agile',
      blog6_desc: 'نصائح لإدارة فرق التطوير بنجاح.',
      btn_read_more: 'اقرأ المزيد',
      courses_badge: 'الكورسات',
      courses_title: 'تعلّم مع الخبراء',
      courses_desc: 'كورسات تقنية احترافية مع مدربين معتمدين.',
      courses_more: 'عرض جميع الكورسات',
      course1_name: 'تطوير الويب الشامل',
      course1_desc: 'من HTML إلى React - مسار كامل لتعلم تطوير الويب.',
      course2_name: 'تصميم UI/UX احترافي',
      course2_desc: 'تعلم Figma والتصميم التفاعلي من الصفر.',
      course3_name: 'التسويق الرقمي المتقدم',
      course3_desc: 'استراتيجيات التسويق عبر منصات التواصل والإعلانات.',
      course4_name: 'برمجة تطبيقات Flutter',
      course4_desc: 'بناء تطبيقات متعددة المنصات بتقنية Flutter.',
      instructor: 'المدرب:',
      btn_enroll: 'سجّل الآن',
      testimonials_badge: 'آراء العملاء',
      testimonials_title: 'ماذا يقول عملاؤنا',
      test1_text: 'فريق نوراما تك محترف جداً. أنجزوا مشروعنا قبل الموعد المحدد بجودة استثنائية.',
      test1_name: 'أحمد السعيد',
      test1_role: 'مدير تقنية - شركة النخبة',
      test2_text: 'تصميم واجهات رائع وتجربة مستخدم ممتازة. أنصح بالتعامل معهم بشدة.',
      test2_name: 'سارة العمري',
      test2_role: 'مؤسسة - متجر أناقة',
      test3_text: 'أفضل شركة تقنية تعاملت معها. دعم ممتاز وأسعار منافسة.',
      test3_name: 'خالد المنصور',
      test3_role: 'رائد أعمال',
      stats_projects: 'مشروع منجز',
      stats_clients: 'عميل سعيد',
      stats_experience: 'سنة خبرة',
      stats_awards: 'جائزة تميز',
      partners_badge: 'شركاء النجاح',
      partners_title: 'يثقون بنا',
      newsletter_title: 'اشترك في نشرتنا البريدية',
      newsletter_desc: 'احصل على آخر الأخبار والعروض التقنية مباشرة في بريدك.',
      newsletter_placeholder: 'بريدك الإلكتروني',
      newsletter_btn: 'اشترك',
      newsletter_success: 'تم الاشتراك بنجاح!',
      faq_badge: 'الأسئلة الشائعة',
      faq_title: 'أسئلة متكررة',
      faq1_q: 'ما المدة المتوقعة لتطوير موقع؟',
      faq1_a: 'تعتمد المدة على حجم المشروع. المواقع البسيطة من 2-4 أسابيع، والمشاريع الكبيرة من 2-3 أشهر.',
      faq2_q: 'هل تقدمون دعم فني بعد التسليم؟',
      faq2_a: 'نعم، نقدم دعم فني مجاني لمدة 3 أشهر بعد التسليم، مع خطط صيانة سنوية.',
      faq3_q: 'ما طرق الدفع المتاحة؟',
      faq3_a: 'نقبل التحويل البنكي، بطاقات الائتمان، ودفع على دفعات حسب اتفاق العقد.',
      faq4_q: 'هل يمكن تعديل التصميم أثناء التنفيذ؟',
      faq4_a: 'نعم، نتبع منهجية Agile مع مراجعات دورية لضمان رضاك التام.',
      footer_desc: 'شركة تقنية رائدة تقدم حلولاً رقمية مبتكرة لتحويل أفكارك إلى واقع.',
      footer_links: 'روابط سريعة',
      footer_services: 'خدماتنا',
      footer_contact: 'تواصل',
      footer_address: 'الرياض، المملكة العربية السعودية',
      footer_rights: 'جميع الحقوق محفوظة © 2026 نوراما تك',
      loading: 'جاري التحميل...',
      page_home: 'الرئيسية',
      page_about: 'من نحن',
      page_services: 'الخدمات',
      page_projects: 'المشاريع',
      page_blog: 'المدونة',
      page_gallery: 'معرض الصور',
      page_courses: 'الكورسات',
      page_contact: 'تواصل معنا',
      about_page_title: 'من نحن',
      about_page_desc: 'تعرف على قصة نوراما تك ورؤيتنا ورسالتنا.',
      about_story_title: 'قصتنا',
      about_story: 'بدأت نوراما تك برؤية واضحة: تمكين الشركات من التحول الرقمي بأفضل الحلول التقنية. منذ تأسيسنا، نجحنا في تنفيذ مئات المشاريع لعملاء في مختلف القطاعات.',
      about_vision: 'رؤيتنا',
      about_vision_text: 'أن نكون الشريك التقني الأول للشركات في المنطقة.',
      about_mission: 'رسالتنا',
      about_mission_text: 'تقديم حلول تقنية مبتكرة بجودة عالمية وأسعار تنافسية.',
      about_values: 'قيمنا',
      val1: 'الابتكار',
      val2: 'الجودة',
      val3: 'الشفافية',
      val4: 'الالتزام',
      services_page_title: 'خدماتنا',
      services_page_desc: 'حلول تقنية شاملة لنجاح أعمالك الرقمية.',
      projects_page_title: 'مشاريعنا',
      projects_page_desc: 'معرض أعمالنا وإنجازاتنا التقنية.',
      blog_page_title: 'المدونة',
      blog_page_desc: 'مقالات ومحتوى تقني مفيد.',
      gallery_page_title: 'معرض الصور',
      gallery_page_desc: 'لحظات من وراء الكواليس ومشاريعنا.',
      gallery_all: 'الكل',
      gallery_web: 'مواقع',
      gallery_apps: 'تطبيقات',
      gallery_design: 'تصميم',
      gallery_events: 'فعاليات',
      courses_page_title: 'الكورسات',
      courses_page_desc: 'طور مهاراتك مع كورساتنا الاحترافية.',
      courses_stat_courses: 'كورس متاح',
      courses_stat_instructors: 'مدرب خبير',
      courses_stat_cert: 'شهادة إتمام',
      courses_all_title: 'جميع الكورسات',
      courses_login_cta: 'سجّل دخولك للوصول للكورسات',
      contact_page_title: 'لنبدأ مشروعك معاً',
      contact_page_desc: 'فريقنا جاهز للرد على استفساراتك وتقديم استشارة مجانية لمشروعك القادم.',
      contact_badge: 'تواصل معنا',
      contact_pill_fast: 'رد خلال 24 ساعة',
      contact_pill_support: 'دعم مباشر',
      contact_methods_title: 'قنوات التواصل',
      contact_methods_desc: 'اختر الطريقة الأنسب لك',
      contact_form_subtitle: 'املأ النموذج وسيتواصل معك أحد خبرائنا في أقرب وقت.',
      contact_form_step: 'الخطوة 1 من 1',
      contact_form_secure: 'بياناتك آمنة',
      contact_form_note: 'لن نشارك بياناتك مع أي طرف ثالث.',
      contact_trust_1: 'رد سريع',
      contact_trust_2: 'خبراء متخصصون',
      contact_trust_3: 'استشارة مجانية',
      contact_message_placeholder: 'اكتب تفاصيل مشروعك أو استفسارك هنا...',
      contact_form_title: 'أرسل رسالة',
      form_name: 'الاسم الكامل',
      form_email: 'البريد الإلكتروني',
      form_phone: 'رقم الجوال',
      form_subject: 'الموضوع',
      form_message: 'رسالتك',
      form_send: 'إرسال الرسالة',
      form_success: 'تم إرسال رسالتك بنجاح!',
      form_error_name: 'الاسم مطلوب (3 أحرف على الأقل)',
      form_error_email: 'بريد إلكتروني غير صالح',
      form_error_phone: 'رقم جوال غير صالح',
      form_error_message: 'الرسالة مطلوبة (10 أحرف على الأقل)',
      contact_email: 'البريد',
      contact_phone: 'الهاتف',
      contact_address: 'العنوان',
      contact_follow: 'تابعنا',
      contact_social_title: 'تابعنا على وسائل التواصل',
      contact_social_desc: 'تواصل معنا عبر منصاتك المفضلة',
      contact_quick_title: 'روابط سريعة',
      contact_hours: 'ساعات العمل',
      contact_hours_val: 'الأحد – الخميس: 9 ص – 6 م',
      contact_whatsapp: 'واتساب',
      contact_whatsapp_cta: 'راسلنا فوراً',
      contact_directions: 'الاتجاهات',
      contact_map_title: 'موقعنا على الخريطة',
      form_subject_general: 'استفسار عام',
      form_subject_web: 'تطوير مواقع',
      form_subject_app: 'تطوير تطبيقات',
      form_subject_course: 'الكورسات',
      form_subject_design: 'تصميم و UI/UX',
      footer_explore: 'استكشف الموقع',
      footer_hours: 'ساعات العمل',
      footer_privacy: 'سياسة الخصوصية',
      footer_terms: 'الشروط والأحكام',
      footer_cta_title: 'لديك مشروع؟',
      footer_cta_desc: 'ابدأ معنا اليوم واحصل على استشارة مجانية',
      footer_cta_btn: 'ابدأ مشروعك',
      social_twitter: 'تويتر',
      social_facebook: 'فيسبوك',
      social_instagram: 'إنستغرام',
      social_linkedin: 'لينكدإن',
      social_youtube: 'يوتيوب',
      social_tiktok: 'تيك توك',
      social_github: 'جيت هب',
      social_whatsapp: 'واتساب',
      price_sar: 'ر.س',
      nav_login: 'دخول',
      btn_more_details: 'المزيد',
      course_hours: 'ساعة',
      course_lessons: 'درس',
      course_students: 'متدرب',
      course_level_beginner: 'مبتدئ',
      course_level_intermediate: 'متوسط',
      course_level_advanced: 'متقدم',
      course_topics_title: 'محتوى الكورس',
      course_what_learn: 'ماذا ستتعلم',
      gallery_badge: 'معرض الصور',
      gallery_title: 'لحظات من عملنا',
      gallery_desc: 'صور من مشاريعنا وفعالياتنا وورش العمل.',
      gallery_more: 'عرض المعرض الكامل',
      testimonials_more: 'تواصل معنا',
      partners_more: 'اعرف المزيد عنا',
      faq_more: 'لديك سؤال آخر؟',
      login_title: 'تسجيل الدخول',
      login_subtitle: 'مرحباً بعودتك! سجّل دخولك للوصول لحسابك.',
      register_title: 'إنشاء حساب',
      register_subtitle: 'انضم لمنصة نوراما تك وابدأ رحلتك التعليمية.',
      login_email: 'البريد الإلكتروني',
      login_password: 'كلمة المرور',
      login_remember: 'تذكرني',
      login_forgot: 'نسيت كلمة المرور؟',
      login_btn: 'دخول',
      register_btn: 'إنشاء حساب',
      register_name: 'الاسم الكامل',
      register_confirm_password: 'تأكيد كلمة المرور',
      auth_feat1: 'وصول لجميع الكورسات',
      auth_feat2: 'متابعة مشاريعك',
      auth_feat3: 'شهادات معتمدة',
      auth_feat4: 'دعم فني مباشر',
      auth_or: 'أو',
      auth_success_login: 'تم تسجيل الدخول بنجاح!',
      auth_success_register: 'تم إنشاء الحساب بنجاح!',
      auth_welcome: 'مرحباً بك في',
      auth_platform: 'منصتك التعليمية والتقنية الموحّدة',
      auth_stat_students: 'متدرب',
      auth_stat_courses: 'كورس',
      auth_stat_support: 'دعم',
      login_email_placeholder: 'name@example.com',
      auth_terms: 'بالتسجيل أنت توافق على الشروط وسياسة الخصوصية.',
      blog_modal_author: 'الكاتب',
      blog_modal_read_time: 'دقيقة قراءة',
      page_login: 'تسجيل الدخول',
      modal_close: 'إغلاق',
      course_rating_label: 'تقييم'
    },
    en: {
      brand: 'Norama Tech',
      nav_home: 'Home',
      nav_about: 'About',
      nav_services: 'Services',
      nav_projects: 'Projects',
      nav_blog: 'Blog',
      nav_gallery: 'Gallery',
      nav_courses: 'Courses',
      nav_contact: 'Contact',
      lang_switch: 'عربي',
      hero_badge: 'Towards a Better Digital Future',
      hero_title: 'We Transform Ideas Into',
      hero_typed_1: 'Digital Solutions',
      hero_typed_2: 'Smart Apps',
      hero_typed_3: 'Exceptional Experiences',
      hero_desc: 'Norama Tech is a leading technology company delivering innovative solutions in web development, apps, design, and digital marketing.',
      hero_cta1: 'Start Your Project',
      hero_cta2: 'Explore Services',
      about_badge: 'About Us',
      about_title: 'A World-Class Tech Company',
      about_desc: 'Norama Tech is a specialized company delivering integrated tech solutions. We combine creativity and technology to build digital products that make a real difference.',
      about_feat1: 'Professional expert team',
      about_feat2: 'Custom solutions for every client',
      about_feat3: '24/7 technical support',
      about_feat4: 'Latest global technologies',
      about_more: 'Learn More',
      services_badge: 'Our Services',
      services_title: 'Integrated Tech Solutions',
      services_desc: 'We offer a comprehensive range of tech services to meet all your digital business needs.',
      services_more: 'View All Services',
      svc_web: 'Web Development',
      svc_web_desc: 'Professional, fast, and responsive websites with the latest technologies.',
      svc_app: 'App Development',
      svc_app_desc: 'iOS and Android apps with outstanding user experience.',
      svc_ui: 'UI/UX',
      svc_ui_desc: 'Modern interface designs focused on user experience.',
      svc_seo: 'SEO',
      svc_seo_desc: 'Search engine optimization to increase visibility and traffic.',
      svc_marketing: 'Digital Marketing',
      svc_marketing_desc: 'Smart marketing campaigns across all platforms.',
      svc_design: 'Graphic Design',
      svc_design_desc: 'Professional visual identity reflecting your brand.',
      btn_order: 'Order Service',
      btn_whatsapp: 'WhatsApp',
      btn_email: 'Email',
      projects_badge: 'Our Projects',
      projects_title: 'Work We Are Proud Of',
      projects_desc: 'Samples of successful projects we delivered for our clients.',
      projects_more: 'View All Projects',
      proj1_name: 'E-Commerce Platform',
      proj1_desc: 'Full online store with payment and inventory management.',
      proj2_name: 'Delivery App',
      proj2_desc: 'Mobile app for order management and instant delivery.',
      proj3_name: 'Smart Dashboard',
      proj3_desc: 'Data management system with analytics and real-time reports.',
      btn_view_project: 'View Project',
      blog_badge: 'Blog',
      blog_title: 'Latest Articles',
      blog_desc: 'Tech articles and tips from the Norama Tech team.',
      blog_more: 'View All Articles',
      blog1_title: 'Future of Web Development in 2026',
      blog1_desc: 'Explore the latest web development trends and emerging technologies.',
      blog2_title: 'Importance of UI/UX in App Success',
      blog2_desc: 'How user experience impacts your digital product success.',
      blog3_title: 'Complete SEO Guide for Beginners',
      blog3_desc: 'Practical steps to improve your site visibility in search engines.',
      blog4_title: 'AI in Web Development',
      blog4_desc: 'How AI is changing development workflows.',
      blog5_title: 'Cloud Migration Guide',
      blog5_desc: 'Practical steps for safe cloud migration.',
      blog6_title: 'Agile Best Practices',
      blog6_desc: 'Tips for managing dev teams successfully.',
      btn_read_more: 'Read More',
      courses_badge: 'Courses',
      courses_title: 'Learn From Experts',
      courses_desc: 'Professional tech courses with certified instructors.',
      courses_more: 'View All Courses',
      course1_name: 'Full-Stack Web Development',
      course1_desc: 'From HTML to React - complete path to learn web development.',
      course2_name: 'Professional UI/UX Design',
      course2_desc: 'Learn Figma and interactive design from scratch.',
      course3_name: 'Advanced Digital Marketing',
      course3_desc: 'Marketing strategies across social media and ads.',
      course4_name: 'Flutter App Development',
      course4_desc: 'Build cross-platform apps with Flutter technology.',
      instructor: 'Instructor:',
      btn_enroll: 'Enroll Now',
      testimonials_badge: 'Testimonials',
      testimonials_title: 'What Our Clients Say',
      test1_text: 'Norama Tech team is very professional. They delivered our project ahead of schedule with exceptional quality.',
      test1_name: 'Ahmed Al-Saeed',
      test1_role: 'CTO - Elite Company',
      test2_text: 'Amazing interface design and excellent user experience. Highly recommend working with them.',
      test2_name: 'Sarah Al-Omari',
      test2_role: 'Founder - Elegance Store',
      test3_text: 'Best tech company I have worked with. Excellent support and competitive prices.',
      test3_name: 'Khalid Al-Mansour',
      test3_role: 'Entrepreneur',
      stats_projects: 'Projects Done',
      stats_clients: 'Happy Clients',
      stats_experience: 'Years Experience',
      stats_awards: 'Awards Won',
      partners_badge: 'Success Partners',
      partners_title: 'They Trust Us',
      newsletter_title: 'Subscribe to Our Newsletter',
      newsletter_desc: 'Get the latest tech news and offers directly in your inbox.',
      newsletter_placeholder: 'Your email address',
      newsletter_btn: 'Subscribe',
      newsletter_success: 'Successfully subscribed!',
      faq_badge: 'FAQ',
      faq_title: 'Frequently Asked Questions',
      faq1_q: 'How long does it take to develop a website?',
      faq1_a: 'Duration depends on project size. Simple sites take 2-4 weeks, large projects 2-3 months.',
      faq2_q: 'Do you provide support after delivery?',
      faq2_a: 'Yes, we offer 3 months free technical support after delivery, with annual maintenance plans.',
      faq3_q: 'What payment methods are available?',
      faq3_a: 'We accept bank transfer, credit cards, and installment payments per contract agreement.',
      faq4_q: 'Can the design be modified during development?',
      faq4_a: 'Yes, we follow Agile methodology with periodic reviews to ensure your satisfaction.',
      footer_desc: 'A leading tech company delivering innovative digital solutions to turn your ideas into reality.',
      footer_links: 'Quick Links',
      footer_services: 'Services',
      footer_contact: 'Contact',
      footer_address: 'Riyadh, Saudi Arabia',
      footer_rights: 'All Rights Reserved © 2026 Norama Tech',
      loading: 'Loading...',
      page_home: 'Home',
      page_about: 'About',
      page_services: 'Services',
      page_projects: 'Projects',
      page_blog: 'Blog',
      page_gallery: 'Gallery',
      page_courses: 'Courses',
      page_contact: 'Contact',
      about_page_title: 'About Us',
      about_page_desc: 'Learn about Norama Tech story, vision, and mission.',
      about_story_title: 'Our Story',
      about_story: 'Norama Tech started with a clear vision: empowering businesses to go digital with the best tech solutions. Since founding, we have delivered hundreds of projects across various sectors.',
      about_vision: 'Our Vision',
      about_vision_text: 'To be the leading tech partner for businesses in the region.',
      about_mission: 'Our Mission',
      about_mission_text: 'Delivering innovative tech solutions with world-class quality at competitive prices.',
      about_values: 'Our Values',
      val1: 'Innovation',
      val2: 'Quality',
      val3: 'Transparency',
      val4: 'Commitment',
      services_page_title: 'Our Services',
      services_page_desc: 'Comprehensive tech solutions for your digital business success.',
      projects_page_title: 'Our Projects',
      projects_page_desc: 'Our portfolio and technical achievements.',
      blog_page_title: 'Blog',
      blog_page_desc: 'Useful tech articles and content.',
      gallery_page_title: 'Photo Gallery',
      gallery_page_desc: 'Behind the scenes moments and our projects.',
      gallery_all: 'All',
      gallery_web: 'Websites',
      gallery_apps: 'Apps',
      gallery_design: 'Design',
      gallery_events: 'Events',
      courses_page_title: 'Courses',
      courses_page_desc: 'Develop your skills with our professional courses.',
      courses_stat_courses: 'Available Courses',
      courses_stat_instructors: 'Expert Instructors',
      courses_stat_cert: 'Completion Certificate',
      courses_all_title: 'All Courses',
      courses_login_cta: 'Sign in to access courses',
      contact_page_title: "Let's Start Your Project",
      contact_page_desc: 'Our team is ready to answer your questions and offer a free consultation.',
      contact_badge: 'Contact Us',
      contact_pill_fast: 'Reply within 24 hours',
      contact_pill_support: 'Live support',
      contact_methods_title: 'Contact Channels',
      contact_methods_desc: 'Choose what works best for you',
      contact_form_subtitle: 'Fill out the form and our expert will reach out shortly.',
      contact_form_step: 'Step 1 of 1',
      contact_form_secure: 'Your data is secure',
      contact_form_note: 'We never share your data with third parties.',
      contact_trust_1: 'Fast response',
      contact_trust_2: 'Expert team',
      contact_trust_3: 'Free consultation',
      contact_message_placeholder: 'Describe your project or inquiry here...',
      contact_form_title: 'Send a Message',
      form_name: 'Full Name',
      form_email: 'Email Address',
      form_phone: 'Phone Number',
      form_subject: 'Subject',
      form_message: 'Your Message',
      form_send: 'Send Message',
      form_success: 'Your message was sent successfully!',
      form_error_name: 'Name is required (min 3 characters)',
      form_error_email: 'Invalid email address',
      form_error_phone: 'Invalid phone number',
      form_error_message: 'Message is required (min 10 characters)',
      contact_email: 'Email',
      contact_phone: 'Phone',
      contact_address: 'Address',
      contact_follow: 'Follow Us',
      contact_social_title: 'Follow Us on Social Media',
      contact_social_desc: 'Reach us on your favorite platforms',
      contact_quick_title: 'Quick Links',
      contact_hours: 'Working Hours',
      contact_hours_val: 'Sun – Thu: 9 AM – 6 PM',
      contact_whatsapp: 'WhatsApp',
      contact_whatsapp_cta: 'Message us now',
      contact_directions: 'Get Directions',
      contact_map_title: 'Our Location',
      form_subject_general: 'General Inquiry',
      form_subject_web: 'Web Development',
      form_subject_app: 'App Development',
      form_subject_course: 'Courses',
      form_subject_design: 'Design & UI/UX',
      footer_explore: 'Explore',
      footer_hours: 'Working Hours',
      footer_privacy: 'Privacy Policy',
      footer_terms: 'Terms of Service',
      footer_cta_title: 'Have a Project?',
      footer_cta_desc: 'Start today and get a free consultation',
      footer_cta_btn: 'Start Your Project',
      social_twitter: 'Twitter',
      social_facebook: 'Facebook',
      social_instagram: 'Instagram',
      social_linkedin: 'LinkedIn',
      social_youtube: 'YouTube',
      social_tiktok: 'TikTok',
      social_github: 'GitHub',
      social_whatsapp: 'WhatsApp',
      price_sar: 'SAR',
      nav_login: 'Login',
      btn_more_details: 'More Details',
      course_hours: 'hrs',
      course_lessons: 'lessons',
      course_students: 'students',
      course_level_beginner: 'Beginner',
      course_level_intermediate: 'Intermediate',
      course_level_advanced: 'Advanced',
      course_topics_title: 'Course Content',
      course_what_learn: 'What You Will Learn',
      gallery_badge: 'Gallery',
      gallery_title: 'Moments From Our Work',
      gallery_desc: 'Photos from projects, events, and workshops.',
      gallery_more: 'View Full Gallery',
      testimonials_more: 'Contact Us',
      partners_more: 'Learn More About Us',
      faq_more: 'Have Another Question?',
      login_title: 'Sign In',
      login_subtitle: 'Welcome back! Sign in to access your account.',
      register_title: 'Create Account',
      register_subtitle: 'Join Norama Tech and start your learning journey.',
      login_email: 'Email Address',
      login_password: 'Password',
      login_remember: 'Remember me',
      login_forgot: 'Forgot password?',
      login_btn: 'Sign In',
      register_btn: 'Create Account',
      register_name: 'Full Name',
      register_confirm_password: 'Confirm Password',
      auth_feat1: 'Access all courses',
      auth_feat2: 'Track your projects',
      auth_feat3: 'Certified certificates',
      auth_feat4: 'Live technical support',
      auth_or: 'or',
      auth_success_login: 'Signed in successfully!',
      auth_success_register: 'Account created successfully!',
      auth_welcome: 'Welcome to',
      auth_platform: 'Your unified learning & tech platform',
      auth_stat_students: 'Learners',
      auth_stat_courses: 'Courses',
      auth_stat_support: 'Support',
      login_email_placeholder: 'name@example.com',
      auth_terms: 'By signing up you agree to our Terms and Privacy Policy.',
      blog_modal_author: 'Author',
      blog_modal_read_time: 'min read',
      page_login: 'Login',
      modal_close: 'Close',
      course_rating_label: 'Rating'
    }
  };

  /* Blog articles full content */
  const blogArticles = {
    1: {
      image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=400&fit=crop',
      ar: {
        title: 'مستقبل تطوير الويب في 2026',
        date: '15 مايو 2026',
        category: 'تطوير الويب',
        author: 'فريق نوراما تك',
        readTime: '8',
        content: '<p>يشهد عالم تطوير الويب تحولاً جذرياً مع ظهور أطر عمل جديدة وأدوات مدعومة بالذكاء الاصطناعي.</p><p>من React 19 إلى Server Components، أصبح بناء تطبيقات أسرع وأكثر كفاءة. الشركات التي تتبنى هذه التقنيات مبكراً تحصل على ميزة تنافسية واضحة.</p><p>في نوراما تك نركز على تقديم حلول ويب قابلة للتوسع مع أداء عالٍ وتجربة مستخدم استثنائية.</p>'
      },
      en: {
        title: 'Future of Web Development in 2026',
        date: '15 May 2026',
        category: 'Web Development',
        author: 'Norama Tech Team',
        readTime: '8',
        content: '<p>Web development is undergoing a major shift with new frameworks and AI-powered tools.</p><p>From React 19 to Server Components, building apps is faster and more efficient. Early adopters gain a clear competitive edge.</p><p>At Norama Tech we focus on scalable, high-performance web solutions with exceptional UX.</p>'
      }
    },
    2: {
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
      ar: {
        title: 'أهمية UI/UX في نجاح التطبيقات',
        date: '10 مايو 2026',
        category: 'تصميم',
        author: 'سارة خالد',
        readTime: '6',
        content: '<p>تجربة المستخدم ليست رفاهية بل ضرورة لنجاح أي منتج رقمي.</p><p>الدراسات تُظهر أن 88% من المستخدمين لن يعودوا لموقع بعد تجربة سيئة. الاستثمار في UI/UX يزيد معدلات التحويل بنسبة تصل إلى 200%.</p><p>نصيحتنا: ابدأ ببحث المستخدم، ثم النماذج الأولية، ثم الاختبار قبل التطوير الكامل.</p>'
      },
      en: {
        title: 'Importance of UI/UX in App Success',
        date: '10 May 2026',
        category: 'Design',
        author: 'Sarah Khalid',
        readTime: '6',
        content: '<p>User experience is not a luxury but a necessity for any digital product success.</p><p>Studies show 88% of users won\'t return after a bad experience. Investing in UI/UX can increase conversion rates by up to 200%.</p><p>Our advice: start with user research, then prototypes, then testing before full development.</p>'
      }
    },
    3: {
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=400&fit=crop',
      ar: {
        title: 'دليل SEO الشامل للمبتدئين',
        date: '5 مايو 2026',
        category: 'SEO',
        author: 'خالد العتيبي',
        readTime: '10',
        content: '<p>تحسين محركات البحث يبدأ بفهم كيفية عمل Google في فهرسة المواقع.</p><p>ركّز على: سرعة الموقع، المحتوى ذي القيمة، الكلمات المفتاحية الطبيعية، وروابط الجودة.</p><p>استخدم Google Search Console وتحليلات الأداء لمتابعة تقدمك شهرياً.</p>'
      },
      en: {
        title: 'Complete SEO Guide for Beginners',
        date: '5 May 2026',
        category: 'SEO',
        author: 'Khalid Al-Otaibi',
        readTime: '10',
        content: '<p>SEO starts with understanding how Google indexes websites.</p><p>Focus on: site speed, valuable content, natural keywords, and quality backlinks.</p><p>Use Google Search Console and analytics to track monthly progress.</p>'
      }
    },
    4: {
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop',
      ar: {
        title: 'الذكاء الاصطناعي في تطوير الويب',
        date: '1 مايو 2026',
        category: 'تقنية',
        author: 'محمد أحمد',
        readTime: '7',
        content: '<p>أدوات AI تُسرّع كتابة الكود واختباره وتوثيقه.</p><p>المطورون الذكيون يستخدمون AI كمساعد لا كبديل، مع مراجعة الجودة والأمان دائماً.</p>'
      },
      en: {
        title: 'AI in Web Development',
        date: '1 May 2026',
        category: 'Technology',
        author: 'Mohammed Ahmed',
        readTime: '7',
        content: '<p>AI tools accelerate coding, testing, and documentation.</p><p>Smart developers use AI as an assistant, not a replacement, always reviewing quality and security.</p>'
      }
    },
    5: {
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop',
      ar: {
        title: 'دليل الانتقال للسحابة',
        date: '25 أبريل 2026',
        category: 'سحابة',
        author: 'فريق نوراما تك',
        readTime: '12',
        content: '<p>الانتقال للسحابة يتطلب تخطيطاً دقيقاً لتقليل التوقف عن العمل.</p><p>ابدأ بتقييم البنية الحالية، ثم اختر مزوداً مناسباً (Azure, AWS, GCP)، ثم نفّذ على مراحل.</p>'
      },
      en: {
        title: 'Cloud Migration Guide',
        date: '25 Apr 2026',
        category: 'Cloud',
        author: 'Norama Tech Team',
        readTime: '12',
        content: '<p>Cloud migration requires careful planning to minimize downtime.</p><p>Assess current infrastructure, choose a provider (Azure, AWS, GCP), then migrate in phases.</p>'
      }
    },
    6: {
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=400&fit=crop',
      ar: {
        title: 'أفضل ممارسات Agile',
        date: '20 أبريل 2026',
        category: 'إدارة',
        author: 'أحمد السعيد',
        readTime: '5',
        content: '<p>Agile ينجح عندما يكون الفريق ملتزماً بالتواصل اليومي والتحسين المستمر.</p><p>Sprint قصيرة، مراجعات دورية، وشفافية مع العميل هي مفاتيح النجاح.</p>'
      },
      en: {
        title: 'Agile Best Practices',
        date: '20 Apr 2026',
        category: 'Management',
        author: 'Ahmed Al-Saeed',
        readTime: '5',
        content: '<p>Agile succeeds with daily communication and continuous improvement.</p><p>Short sprints, regular reviews, and client transparency are keys to success.</p>'
      }
    }
  };

  /* Course full details */
  const courseDetails = {
    1: {
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=280&fit=crop',
      price: 999,
      ar: {
        name: 'تطوير الويب الشامل',
        instructor: 'محمد أحمد',
        level: 'course_level_beginner',
        hours: 48,
        lessons: 32,
        students: 340,
        rating: 4.9,
        desc: 'مسار متكامل من HTML و CSS إلى JavaScript و React و Node.js.',
        topics: ['HTML5 & CSS3', 'JavaScript ES6+', 'React.js', 'Node.js & Express', 'قواعد البيانات', 'نشر المشاريع']
      },
      en: {
        name: 'Full-Stack Web Development',
        instructor: 'Mohammed Ahmed',
        level: 'course_level_beginner',
        hours: 48,
        lessons: 32,
        students: 340,
        rating: 4.9,
        desc: 'Complete path from HTML/CSS to JavaScript, React, and Node.js.',
        topics: ['HTML5 & CSS3', 'JavaScript ES6+', 'React.js', 'Node.js & Express', 'Databases', 'Deployment']
      }
    },
    2: {
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=280&fit=crop',
      price: 799,
      ar: {
        name: 'تصميم UI/UX احترافي',
        instructor: 'سارة خالد',
        level: 'course_level_intermediate',
        hours: 36,
        lessons: 24,
        students: 220,
        rating: 4.8,
        desc: 'تعلم Figma والبحث عن المستخدم والنماذج التفاعلية.',
        topics: ['مبادئ UX', 'Figma المتقدم', 'Design Systems', 'Prototyping', 'اختبار المستخدم']
      },
      en: {
        name: 'Professional UI/UX Design',
        instructor: 'Sarah Khalid',
        level: 'course_level_intermediate',
        hours: 36,
        lessons: 24,
        students: 220,
        rating: 4.8,
        desc: 'Learn Figma, user research, and interactive prototypes.',
        topics: ['UX Principles', 'Advanced Figma', 'Design Systems', 'Prototyping', 'User Testing']
      }
    },
    3: {
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=280&fit=crop',
      price: 599,
      ar: {
        name: 'التسويق الرقمي المتقدم',
        instructor: 'خالد العتيبي',
        level: 'course_level_beginner',
        hours: 30,
        lessons: 20,
        students: 180,
        rating: 4.7,
        desc: 'استراتيجيات التسويق عبر السوشيال ميديا و Google Ads.',
        topics: ['SEO أساسي', 'إعلانات Meta', 'Google Ads', 'تحليل البيانات', 'Content Marketing']
      },
      en: {
        name: 'Advanced Digital Marketing',
        instructor: 'Khalid Al-Otaibi',
        level: 'course_level_beginner',
        hours: 30,
        lessons: 20,
        students: 180,
        rating: 4.7,
        desc: 'Marketing strategies for social media and Google Ads.',
        topics: ['Basic SEO', 'Meta Ads', 'Google Ads', 'Analytics', 'Content Marketing']
      }
    },
    4: {
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=280&fit=crop',
      price: 899,
      ar: {
        name: 'برمجة تطبيقات Flutter',
        instructor: 'عمر الحربي',
        level: 'course_level_intermediate',
        hours: 42,
        lessons: 28,
        students: 150,
        rating: 4.9,
        desc: 'بناء تطبيقات iOS و Android من قاعدة كود واحدة.',
        topics: ['Dart Language', 'Widgets', 'State Management', 'API Integration', 'Firebase', 'نشر التطبيق']
      },
      en: {
        name: 'Flutter App Development',
        instructor: 'Omar Al-Harbi',
        level: 'course_level_intermediate',
        hours: 42,
        lessons: 28,
        students: 150,
        rating: 4.9,
        desc: 'Build iOS and Android apps from a single codebase.',
        topics: ['Dart Language', 'Widgets', 'State Management', 'API Integration', 'Firebase', 'App Publishing']
      }
    }
  };

  /* ==========================================================================
     State
     ========================================================================== */
  let currentLang = localStorage.getItem(CONFIG.storageKeys.lang) || 'ar';
  let currentTheme = localStorage.getItem(CONFIG.storageKeys.theme) || 'dark';
  let typedInstance = null;

  /* ==========================================================================
     DOM Ready
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initGlobalFooter();
    applyTheme(currentTheme);
    applyLanguage(currentLang);
    initLoadingScreen();
    initNavbar();
    initThemeToggle();
    initLanguageToggle();
    initScrollTop();
    initParticles();
    initCustomCursor();
    initHero3D();
    initCounters();
    initFAQ();
    initNewsletter();
    initContactForm();
    initContactSocial();
    initGallery();
    initAOS();
    initSwiper();
    initTyped();
    initServiceButtons();
    ensureDetailModals();
    initBlogModal();
    initCourseModal();
    initLoginPage();
    initNavLogin();
    setActiveNavLink();
  }

  /* ==========================================================================
     Global Footer (injected on all pages)
     ========================================================================== */
  function getSocialLinksMarkup(className = 'social-links') {
    const s = CONFIG.social;
    const items = [
      { href: s.whatsapp, icon: 'fab fa-whatsapp', label: 'social_whatsapp', class: 'social-wa' },
      { href: s.twitter, icon: 'fab fa-x-twitter', label: 'social_twitter', class: 'social-tw' },
      { href: s.facebook, icon: 'fab fa-facebook-f', label: 'social_facebook', class: 'social-fb' },
      { href: s.instagram, icon: 'fab fa-instagram', label: 'social_instagram', class: 'social-ig' },
      { href: s.linkedin, icon: 'fab fa-linkedin-in', label: 'social_linkedin', class: 'social-li' },
      { href: s.youtube, icon: 'fab fa-youtube', label: 'social_youtube', class: 'social-yt' },
      { href: s.tiktok, icon: 'fab fa-tiktok', label: 'social_tiktok', class: 'social-tt' },
      { href: s.github, icon: 'fab fa-github', label: 'social_github', class: 'social-gh' }
    ];
    return `<div class="${className}">${items
      .map(
        (item) =>
          `<a href="${item.href}" class="social-link ${item.class}" target="_blank" rel="noopener noreferrer" aria-label="${item.label}">
            <i class="${item.icon}"></i>
            <span class="social-link-label" data-i18n="${item.label}"></span>
          </a>`
      )
      .join('')}</div>`;
  }

  function initGlobalFooter() {
    const footers = document.querySelectorAll('.footer-norama .container');
    if (!footers.length) return;

    const footerHTML = `
      <div class="footer-wave" aria-hidden="true"></div>
      <div class="footer-top row g-4 g-lg-5">
        <div class="col-lg-4 footer-about">
          <a href="index.html" class="footer-brand-wrap d-inline-flex align-items-center gap-2 mb-3">
            <span class="brand-icon footer-brand-icon"><i class="fas fa-code"></i></span>
            <span class="footer-brand" data-i18n="brand">نوراما تك</span>
          </a>
          <p class="footer-desc text-secondary" data-i18n="footer_desc">شركة تقنية رائدة</p>
          <p class="footer-social-title small fw-bold mb-3" data-i18n="contact_social_title">تابعنا</p>
          ${getSocialLinksMarkup('footer-social-grid')}
        </div>
        <div class="col-6 col-md-4 col-lg-2 footer-links">
          <h5 data-i18n="footer_links">روابط سريعة</h5>
          <ul>
            <li><a href="index.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_home">الرئيسية</span></a></li>
            <li><a href="about.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_about">من نحن</span></a></li>
            <li><a href="services.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_services">الخدمات</span></a></li>
            <li><a href="projects.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_projects">المشاريع</span></a></li>
            <li><a href="contact.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_contact">تواصل</span></a></li>
            <li><a href="login.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_login">دخول</span></a></li>
          </ul>
        </div>
        <div class="col-6 col-md-4 col-lg-2 footer-links">
          <h5 data-i18n="footer_explore">استكشف</h5>
          <ul>
            <li><a href="blog.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_blog">المدونة</span></a></li>
            <li><a href="gallery.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_gallery">المعرض</span></a></li>
            <li><a href="courses.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="nav_courses">الكورسات</span></a></li>
            <li><a href="services.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="svc_web">تطوير مواقع</span></a></li>
            <li><a href="services.html"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="svc_app">تطبيقات</span></a></li>
            <li><a href="index.html#faq"><i class="fas fa-chevron-left footer-link-icon"></i><span data-i18n="faq_title">الأسئلة الشائعة</span></a></li>
          </ul>
        </div>
        <div class="col-md-4 col-lg-4 footer-contact-col">
          <h5 data-i18n="footer_contact">تواصل معنا</h5>
          <ul class="footer-contact-list">
            <li>
              <a href="mailto:${CONFIG.email}">
                <span class="footer-contact-icon"><i class="fas fa-envelope"></i></span>
                <span>${CONFIG.email}</span>
              </a>
            </li>
            <li>
              <a href="tel:${CONFIG.phone}">
                <span class="footer-contact-icon"><i class="fas fa-phone"></i></span>
                <span dir="ltr">${CONFIG.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href="${CONFIG.social.whatsapp}" target="_blank" rel="noopener">
                <span class="footer-contact-icon"><i class="fab fa-whatsapp"></i></span>
                <span data-i18n="contact_whatsapp">واتساب</span>
              </a>
            </li>
            <li>
              <span class="footer-contact-static">
                <span class="footer-contact-icon"><i class="fas fa-map-marker-alt"></i></span>
                <span data-i18n="footer_address">الرياض، السعودية</span>
              </span>
            </li>
            <li>
              <span class="footer-contact-static">
                <span class="footer-contact-icon"><i class="fas fa-clock"></i></span>
                <span><strong data-i18n="footer_hours">ساعات العمل</strong><br><span data-i18n="contact_hours_val">الأحد – الخميس</span></span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div class="footer-cta glass-card">
        <div class="row align-items-center g-3">
          <div class="col-md-8">
            <h4 class="mb-1" data-i18n="footer_cta_title">لديك مشروع؟</h4>
            <p class="text-secondary mb-0 small" data-i18n="footer_cta_desc">ابدأ معنا اليوم</p>
          </div>
          <div class="col-md-4 text-md-end">
            <a href="contact.html" class="btn btn-primary-norama" data-i18n="footer_cta_btn">ابدأ مشروعك</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="row align-items-center g-3">
          <div class="col-md-6 text-center text-md-start">
            <p class="mb-0" data-i18n="footer_rights">جميع الحقوق محفوظة</p>
          </div>
          <div class="col-md-6 text-center text-md-end">
            <div class="footer-legal">
              <a href="#" data-i18n="footer_privacy">سياسة الخصوصية</a>
              <span class="footer-legal-sep">|</span>
              <a href="#" data-i18n="footer_terms">الشروط</a>
            </div>
          </div>
        </div>
      </div>`;

    footers.forEach((container) => {
      container.innerHTML = footerHTML;
    });
  }

  /* ==========================================================================
     Theme Management
     ========================================================================== */
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    localStorage.setItem(CONFIG.storageKeys.theme, theme);
  }

  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  }

  /* ==========================================================================
     Language / i18n
     ========================================================================== */
  function applyLanguage(lang) {
    currentLang = lang;
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    const t = translations[lang];
    if (!t) return;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key] !== undefined) {
        el.placeholder = t[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });

    document.querySelectorAll('option[data-i18n]').forEach((opt) => {
      const key = opt.getAttribute('data-i18n');
      if (t[key] !== undefined) opt.textContent = t[key];
    });

    const langBtn = document.getElementById('lang-toggle-text');
    if (langBtn) langBtn.textContent = t.lang_switch;

    localStorage.setItem(CONFIG.storageKeys.lang, lang);

    if (typedInstance) {
      typedInstance.destroy();
      initTyped();
    }
  }

  function initLanguageToggle() {
    const btn = document.getElementById('lang-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const newLang = currentLang === 'ar' ? 'en' : 'ar';
      applyLanguage(newLang);
    });
  }

  /* ==========================================================================
     Loading Screen
     ========================================================================== */
  function initLoadingScreen() {
    const loader = document.getElementById('loading-screen');
    if (!loader) return;
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 800);
    });
    setTimeout(() => loader.classList.add('hidden'), 3000);
  }

  /* ==========================================================================
     Navbar (Sticky + Active Link)
     ========================================================================== */
  function initNavbar() {
    const navbar = document.querySelector('.navbar-norama');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    const toggler = navbar.querySelector('.navbar-toggler');
    if (toggler) {
      document.querySelectorAll('.nav-link-norama').forEach((link) => {
        link.addEventListener('click', () => {
          const collapse = document.querySelector('.navbar-collapse');
          if (collapse?.classList.contains('show')) {
            toggler.click();
          }
        });
      });
    }
  }

  function setActiveNavLink() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link-norama').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
  }

  /* ==========================================================================
     Scroll To Top
     ========================================================================== */
  function initScrollTop() {
    const btn = document.getElementById('scroll-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     Particle Background
     ========================================================================== */
  function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function createParticles() {
      const count = Math.min(80, Math.floor(window.innerWidth / 15));
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const color = getComputedStyle(document.documentElement)
        .getPropertyValue('--primary')
        .trim() || '#00d4ff';

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.5;
        ctx.fill();

        particles.slice(i + 1).forEach((p2) => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.1 * (1 - dist / 120);
            ctx.stroke();
          }
        });
      });

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReduced.matches) cancelAnimationFrame(animationId);
  }

  /* ==========================================================================
     Custom Cursor
     ========================================================================== */
  function initCustomCursor() {
    if (window.innerWidth < 768) return;

    const cursor = document.querySelector('.custom-cursor');
    const dot = document.querySelector('.cursor-dot');
    if (!cursor || !dot) return;

    document.body.classList.add('custom-cursor-active');
    cursor.classList.add('active');
    dot.classList.add('active');

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('a, button, .btn, input, textarea').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  /* ==========================================================================
     Hero 3D Mouse Effect
     ========================================================================== */
  function initHero3D() {
    const card = document.querySelector('.hero-3d-card');
    if (!card) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0)';
    });
  }

  /* ==========================================================================
     Service Cards 3D Tilt
     ========================================================================== */
  document.addEventListener('mouseover', (e) => {
    const card = e.target.closest('.service-card-3d');
    if (!card) return;
    card.addEventListener('mousemove', handleServiceTilt);
  });

  function handleServiceTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-8px)`;
  }

  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.service-card-3d');
    if (card) card.style.transform = '';
  });

  /* ==========================================================================
     Animated Counters
     ========================================================================== */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-counter'), 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target + (el.getAttribute('data-suffix') || '');
    }

    requestAnimationFrame(update);
  }

  /* ==========================================================================
     FAQ Accordion
     ========================================================================== */
  function initFAQ() {
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('active'));
        if (!wasActive) item.classList.add('active');
      });
    });
  }

  /* ==========================================================================
     Newsletter
     ========================================================================== */
  function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input?.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) return;

      const msg = document.getElementById('newsletter-msg');
      if (msg) {
        msg.textContent = translations[currentLang].newsletter_success;
        msg.classList.remove('d-none');
        setTimeout(() => msg.classList.add('d-none'), 4000);
      }
      input.value = '';
    });
  }

  /* ==========================================================================
     Contact Form Validation
     ========================================================================== */
  function initContactSocial() {
    const el = document.getElementById('contact-social-links');
    if (!el) return;
    el.innerHTML = getSocialLinksMarkup('contact-social-grid');
    applyLanguage(currentLang);
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = translations[currentLang];
      let valid = true;

      const fields = {
        name: { min: 3, error: t.form_error_name },
        email: { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, error: t.form_error_email },
        phone: { pattern: /^[\d\s+\-()]{8,}$/, error: t.form_error_phone },
        message: { min: 10, error: t.form_error_message }
      };

      Object.entries(fields).forEach(([name, rules]) => {
        const input = form.querySelector(`[name="${name}"]`);
        const feedback = input?.parentElement?.querySelector('.invalid-feedback');
        if (!input) return;

        let fieldValid = true;
        const val = input.value.trim();

        if (rules.min && val.length < rules.min) fieldValid = false;
        if (rules.pattern && !rules.pattern.test(val)) fieldValid = false;

        input.classList.toggle('is-invalid', !fieldValid);
        if (feedback) feedback.textContent = fieldValid ? '' : rules.error;
        if (!fieldValid) valid = false;
      });

      if (valid) {
        const success = document.getElementById('form-success');
        if (success) {
          success.classList.remove('d-none');
          setTimeout(() => success.classList.add('d-none'), 5000);
        }
        form.reset();
      }
    });
  }

  /* ==========================================================================
     Gallery Filter & Lightbox
     ========================================================================== */
  function initGallery() {
    const items = document.querySelectorAll('.gallery-item');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        items.forEach((item) => {
          const cat = item.getAttribute('data-category');
          const show = filter === 'all' || cat === filter;
          const wrap = item.closest('.gallery-item-wrap') || item.parentElement;
          if (wrap) wrap.style.display = show ? '' : 'none';
          if (show && typeof AOS !== 'undefined') {
            item.classList.remove('aos-animate');
            setTimeout(() => item.classList.add('aos-animate'), 50);
          }
        });
      });
    });

    items.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (!lightbox || !lightboxImg || !img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox?.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* ==========================================================================
     Service WhatsApp / Email Buttons
     ========================================================================== */
  function initServiceButtons() {
    document.querySelectorAll('[data-service]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const service = btn.getAttribute('data-service');
        const type = btn.getAttribute('data-contact-type');
        const t = translations[currentLang];
        const msg = encodeURIComponent(
          currentLang === 'ar'
            ? `مرحباً، أود طلب خدمة: ${service}`
            : `Hello, I would like to order: ${service}`
        );

        if (type === 'whatsapp') {
          window.open(`https://wa.me/${CONFIG.whatsapp}?text=${msg}`, '_blank');
        } else {
          window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(service)}&body=${msg}`;
        }
      });
    });
  }

  /* ==========================================================================
     AOS Initialization
     ========================================================================== */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
  }

  /* ==========================================================================
     Swiper (Courses Carousel)
     ========================================================================== */
  function initSwiper() {
    if (typeof Swiper === 'undefined') return;

    document.querySelectorAll('.courses-swiper').forEach((el) => {
      new Swiper(el, {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: { el: el.querySelector('.swiper-pagination'), clickable: true },
        navigation: {
          nextEl: el.querySelector('.swiper-button-next'),
          prevEl: el.querySelector('.swiper-button-prev')
        },
        breakpoints: {
          576: { slidesPerView: 2 },
          992: { slidesPerView: 3 }
        }
      });
    });
  }

  /* ==========================================================================
     Typed.js Hero Animation
     ========================================================================== */
  function initTyped() {
    const el = document.getElementById('typed-text');
    if (!el || typeof Typed === 'undefined') return;

    const t = translations[currentLang];
    typedInstance = new Typed(el, {
      strings: [t.hero_typed_1, t.hero_typed_2, t.hero_typed_3],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '|'
    });
  }

  /* ==========================================================================
     Detail Modals (Blog & Courses)
     ========================================================================== */
  function ensureDetailModals() {
    if (document.getElementById('blog-detail-modal')) return;

    document.body.insertAdjacentHTML(
      'beforeend',
      `
      <div class="modal fade modal-norama" id="blog-detail-modal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="blog-modal-title"></h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body" id="blog-modal-body"></div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline-norama" data-bs-dismiss="modal" data-i18n="modal_close">إغلاق</button>
            </div>
          </div>
        </div>
      </div>
      <div class="modal fade modal-norama" id="course-detail-modal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="course-modal-title"></h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body" id="course-modal-body"></div>
            <div class="modal-footer">
              <a href="contact.html" class="btn btn-primary-norama" data-i18n="btn_enroll">سجّل الآن</a>
              <button type="button" class="btn btn-outline-norama" data-bs-dismiss="modal" data-i18n="modal_close">إغلاق</button>
            </div>
          </div>
        </div>
      </div>`
    );
  }

  function openBlogModal(id) {
    const article = blogArticles[id];
    if (!article) return;
    const data = article[currentLang] || article.ar;
    const t = translations[currentLang];

    document.getElementById('blog-modal-title').textContent = data.title;
    document.getElementById('blog-modal-body').innerHTML = `
      <img src="${article.image}" alt="" class="blog-modal-img">
      <div class="blog-modal-meta">
        <span><i class="far fa-calendar"></i> ${data.date}</span>
        <span><i class="fas fa-folder"></i> ${data.category}</span>
        <span><i class="fas fa-user"></i> ${t.blog_modal_author}: ${data.author}</span>
        <span><i class="far fa-clock"></i> ${data.readTime} ${t.blog_modal_read_time}</span>
      </div>
      <div class="blog-modal-content">${data.content}</div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('blog-detail-modal'));
    modal.show();
  }

  function openCourseModal(id) {
    const course = courseDetails[id];
    if (!course) return;
    const data = course[currentLang] || course.ar;
    const t = translations[currentLang];

    document.getElementById('course-modal-title').textContent = data.name;
    const topicsHtml = data.topics
      .map((topic) => `<li><i class="fas fa-check-circle"></i> ${topic}</li>`)
      .join('');

    document.getElementById('course-modal-body').innerHTML = `
      <img src="${course.image}" alt="" class="blog-modal-img">
      <p class="text-secondary">${data.desc}</p>
      <p class="course-instructor mb-3"><i class="fas fa-user-tie"></i> ${t.instructor} ${data.instructor}</p>
      <div class="course-modal-stats">
        <div class="course-stat-box"><strong>${data.hours}</strong><span>${t.course_hours}</span></div>
        <div class="course-stat-box"><strong>${data.lessons}</strong><span>${t.course_lessons}</span></div>
        <div class="course-stat-box"><strong>${data.students}+</strong><span>${t.course_students}</span></div>
        <div class="course-stat-box"><strong>${data.rating}</strong><span><i class="fas fa-star text-warning"></i> ${t.course_rating_label}</span></div>
      </div>
      <p><span class="badge bg-primary bg-opacity-10 text-primary">${t[data.level]}</span></p>
      <h6 class="mt-3 mb-2">${t.course_what_learn}</h6>
      <ul class="course-modal-list">${topicsHtml}</ul>
      <div class="course-price fs-4">${course.price} <span>${t.price_sar}</span></div>
    `;

    const modal = new bootstrap.Modal(document.getElementById('course-detail-modal'));
    modal.show();
  }

  function initBlogModal() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-read-blog');
      if (!btn) return;
      e.preventDefault();
      const id = btn.getAttribute('data-blog-id');
      if (id) openBlogModal(id);
    });
  }

  function initCourseModal() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-course-details');
      if (!btn) return;
      e.preventDefault();
      const id = btn.getAttribute('data-course-id');
      if (id) openCourseModal(id);
    });
  }

  /* ==========================================================================
     Nav Login Button (injected on all pages)
     ========================================================================== */
  function initNavLogin() {
    document.querySelectorAll('.nav-controls').forEach((controls) => {
      if (controls.querySelector('.btn-login-nav')) return;
      const link = document.createElement('a');
      link.href = 'login.html';
      link.className = 'btn-control btn-login-nav';
      link.setAttribute('data-i18n', 'nav_login');
      link.innerHTML = '<i class="fas fa-sign-in-alt me-1"></i><span data-i18n="nav_login">دخول</span>';
      controls.insertBefore(link, controls.firstChild);
      const t = translations[currentLang];
      if (t?.nav_login) link.querySelector('span').textContent = t.nav_login;
    });
  }

  /* ==========================================================================
     Login Page
     ========================================================================== */
  function initLoginPage() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    if (!loginForm && !registerForm) return;

    const authTabsEl = document.querySelector('.auth-tabs');

    function switchAuthTab(target) {
      document.querySelectorAll('.auth-tab').forEach((t) => {
        const isActive = t.getAttribute('data-auth-tab') === target;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
      if (authTabsEl) authTabsEl.setAttribute('data-active', target);
      document.querySelectorAll('.auth-panel').forEach((p) => {
        const show = p.getAttribute('data-auth-panel') === target;
        p.classList.toggle('d-none', !show);
        if (show) {
          p.style.animation = 'none';
          p.offsetHeight;
          p.style.animation = '';
        }
      });
    }

    document.querySelectorAll('.auth-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        switchAuthTab(tab.getAttribute('data-auth-tab'));
      });
    });

    if (authTabsEl) authTabsEl.setAttribute('data-active', 'login');

    document.querySelectorAll('.auth-password-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = btn.parentElement?.querySelector('input');
        const icon = btn.querySelector('i');
        if (!input || !icon) return;
        const isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        icon.className = isPass ? 'fas fa-eye-slash' : 'fas fa-eye';
      });
    });

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('[name="email"]');
        const pass = loginForm.querySelector('[name="password"]');
        let valid = true;
        if (!email?.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
          email?.classList.add('is-invalid');
          valid = false;
        } else email?.classList.remove('is-invalid');
        if (!pass?.value || pass.value.length < 6) {
          pass?.classList.add('is-invalid');
          valid = false;
        } else pass?.classList.remove('is-invalid');
        if (valid) showAuthSuccess(translations[currentLang].auth_success_login);
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = registerForm.querySelector('[name="name"]');
        const email = registerForm.querySelector('[name="email"]');
        const pass = registerForm.querySelector('[name="password"]');
        const confirm = registerForm.querySelector('[name="confirm_password"]');
        let valid = true;
        if (!name?.value || name.value.length < 3) {
          name?.classList.add('is-invalid');
          valid = false;
        } else name?.classList.remove('is-invalid');
        if (!email?.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
          email?.classList.add('is-invalid');
          valid = false;
        } else email?.classList.remove('is-invalid');
        if (!pass?.value || pass.value.length < 6) {
          pass?.classList.add('is-invalid');
          valid = false;
        } else pass?.classList.remove('is-invalid');
        if (pass?.value !== confirm?.value) {
          confirm?.classList.add('is-invalid');
          valid = false;
        } else confirm?.classList.remove('is-invalid');
        if (valid) showAuthSuccess(translations[currentLang].auth_success_register);
      });
    }
  }

  function showAuthSuccess(message) {
    const el = document.getElementById('auth-success-msg');
    if (!el) return;
    const textSpan = el.querySelector('span') || el;
    textSpan.textContent = message;
    el.classList.remove('d-none');
    setTimeout(() => {
      el.classList.add('d-none');
      window.location.href = 'index.html';
    }, 2000);
  }
})();
