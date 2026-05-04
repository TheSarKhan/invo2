const translations = {
  az: {
    nav: {
      features: 'Xüsusiyyətlər',
      howItWorks: 'Necə İşləyir',
      industries: 'Sahələr',
      platform: 'Platform',
      cta: 'Demo İstəyin',
    },
    hero: {
      badge: 'ERP + İnvestor Şəffaflığı Platforması',
      h1a: 'İnvestor və biznes arasında',
      h1b: 'real-time şəffaflıq',
      h1c: 'yaradın',
      subtitle: 'ERP, maliyyə izləmə və investor dashboard-larını vahid platformada birləşdirərək biznesinizi daha şəffaf və daha etibarlı edin.',
      btn1: 'Demo İstəyin',
      btn2: 'Ətraflı Bax',
      stat1val: '24/7',
      stat1label: 'Canlı Data Axını',
      stat2val: '100%',
      stat2label: 'Şəffaf Hesabat',
      stat3val: '< 1 dəq',
      stat3label: 'Data Sinxronizasiyası',
    },
    problem: {
      badge: 'Problem',
      h2a: 'Biznesinizdə görünməyən problemlər',
      h2b: 'investoru uzaqlaşdırır',
      items: [
        {
          title: 'Manual Proseslər',
          desc: 'Excel və dağınıq sistemlər vaxt itkisi yaradır. Hər hesabat üçün saatlar itirilir.',
        },
        {
          title: 'Şəffaflıq Yoxdur',
          desc: 'İnvestor pulunun hara getdiyini görmür. Real-time məlumat yoxdur.',
        },
        {
          title: 'Etibar Problemi',
          desc: 'Gec hesabatlar investisiya riskini artırır. Güvən zəifləyir.',
        },
      ],
    },
    solution: {
      badge: 'Həll',
      h2a: 'Biznes məlumatlarınız',
      h2b: 'avtomatik',
      h2c: 'investora çatır',
      flowLabel: 'Data Axını',
      features: [
        { title: 'ERP Management', desc: 'Maliyyə, əməliyyat və avadanlıq məlumatlarını vahid platformada idarə edin' },
        { title: 'Investor Dashboard', desc: 'İnvestorlar öz portfelini real vaxt rejimində izləyir — heç bir əl işi olmadan' },
        { title: 'Avtomatik Hesabatlar', desc: 'P&L, balans, cash flow — hamısı avtomatik, hər zaman hazır' },
        { title: 'Aktiv Monitorinqi', desc: 'Avadanlıq istifadəsi, amortizasiya və texniki vəziyyəti anlıq görün' },
      ],
      flowSteps: [
        { label: 'Biznes Əməliyyatları', sub: 'ERP & maliyyə məlumatları toplanır' },
        { label: 'Invorent Platformu', sub: 'AI emalı, doğrulama və strukturlaşdırma' },
        { label: 'İnvestor Paneli', sub: 'Real-time hesabatlar hazır, investor görür' },
      ],
      stats: [
        { label: 'Sinxronizasiya', val: '< 30s', desc: 'ERP → investor' },
        { label: 'Dəstək', val: '24/7', desc: 'Canlı yardım' },
        { label: 'Şifrələmə', val: 'AES-256', desc: 'Yüksək səviyyəli' },
        { label: 'Onboarding', val: '≤ 2 gün', desc: 'Tam aktiv' },
      ],
    },
    features: {
      badge: 'Xüsusiyyətlər',
      h2a: 'Güclü funksiyalar,',
      h2b: 'tam nəzarət',
      items: [
        { title: 'Canlı İdarə Paneli', desc: 'Bütün biznes metrikalarınızı bir baxışda görün. Canlı yeniləmələr.' },
        { title: 'Maliyyə İzləmə', desc: 'Gəlir, xərc və pul axınını dəqiqliklə izləyin.' },
        { title: 'Avtomatik Hesabatlar', desc: 'Həftəlik, aylıq investor hesabatları avtomatik hazırlanır.' },
        { title: 'Avadanlıq Monitorinqi', desc: 'Hər avadanlığın statusunu real vaxtda izləyin.' },
        { title: 'Bildiriş Sistemi', desc: 'Kritik hadisələr üçün ani bildirişlər alın.' },
        { title: 'Qərar Dəstəyi', desc: 'Məlumat əsaslı qərar qəbulunu dəstəkləyən analitika.' },
      ],
    },
    howItWorks: {
      badge: 'Necə İşləyir',
      h2a: '3 addımda',
      h2b: 'şəffaf ekosistem',
      steps: [
        {
          title: 'Biznes proseslərini rəqəmsallaşdırın',
          desc: 'ERP sistemini quraraq bütün əməliyyat, maliyyə və texnikanı rəqəmsal platformaya köçürün.',
        },
        {
          title: 'İnvestora real-time nəzarət verin',
          desc: 'İnvestorlar öz dashboard-ları vasitəsilə biznesinizin hər aspektini canlı izləyə bilər.',
        },
        {
          title: 'Güvən qazanın və investisiya alın',
          desc: 'Şəffaflıq etibarı artırır, etibar isə yeni investisiyaları gətirir. Böyüməni sürətləndirin.',
        },
      ],
    },
    benefits: {
      badge: 'Nəticə',
      h2a: 'Daha az risk,',
      h2b: 'daha çox etibar',
      items: [
        { value: 'Real-time', label: 'Canlı Panel',      desc: 'İnvestor istənilən anda aktual məlumata baxır' },
        { value: 'Mərkəzli', label: 'Bir Platforma',     desc: 'ERP, hesabat və investor paneli bir yerdə' },
        { value: 'Şəffaf',   label: 'Tam Görünürlük',   desc: 'Gizli məlumat yoxdur, hər şey sənədləşdirilir' },
        { value: 'Etibarlı', label: 'Dəqiq Məlumat',    desc: 'Sistemdən çıxan rəqəm investora olduğu kimi çatır' },
      ],
    },
    industries: {
      badge: 'Sahələr',
      h2a: 'Müxtəlif sahələr üçün',
      h2b: 'uyğun həll',
      items: [
        { title: 'Tikinti', desc: 'Tikinti layihələrini, resursları və büdcəni tam nəzarətlə idarə edin.' },
        { title: 'Avadanlıq İcarəsi', desc: 'Avadanlıq icarəsi biznesini real-time izləyin, rentabelliyi artırın.' },
        { title: 'İstehsal', desc: 'İstehsal prosesini rəqəmsallaşdırın, investor şəffaflığını təmin edin.' },
        { title: 'Ticarət', desc: 'Ticarət əməliyyatlarını, inventarı və gəliri anlıq izləyin.' },
      ],
    },
    platform: {
      badge: 'Platform Baxışı',
      h2a: 'Platformanı',
      h2b: 'iş üzərində',
      h2c: 'görün',
    },
    trust: {
      badge: 'Güvən',
      h2a: 'Şəffaflıq',
      h2b: 'üzərində qurulmuş texnologiya',
      items: [
        { title: 'Təhlükəsiz İnfrastruktur', desc: 'Enterprise-grade şifrələmə və təhlükəsizlik protokolları' },
        { title: 'Real-vaxt Data Sinxronizasiyası', desc: 'Məlumatlar millisaniyələr içərisində sinxronlaşır' },
        { title: 'Rola-əsaslı Giriş İcazəsi', desc: 'Hər istifadəçiyə yalnız öz roluna uyğun giriş' },
        { title: 'Genişlənən Memarlıq', desc: 'Biznesiniz böyüdükcə platform da genişlənir' },
      ],
    },
    cta: {
      badge: '30 günlük pulsuz sınaq mövcuddur',
      h2a: 'Biznesinizə şəffaflıq gətirməyə',
      h2b: 'hazırsınız?',
      subtitle: 'Minlərlə biznes sahibi artıq Invorent ilə investorlarına real-time şəffaflıq təqdim edir.',
      btn1: 'Demo İstəyin',
      btn2: 'Ətraflı Məlumat',
      footnote: 'Biznesinizi rəqəmsal gələcəyə bu gün köçürün',
    },
    footer: {
      brandDesc: 'İnvestor ilə biznes arasında şəffaflığı təmin edən ERP platforması.',
      groups: [
        {
          title: 'Platform',
          links: ['Xüsusiyyətlər', 'Necə İşləyir', 'Qiymətlər', 'Yenilikler'],
        },
        {
          title: 'Sahələr',
          links: ['Tikinti', 'Avadanlıq İcarəsi', 'İstehsal', 'Ticarət'],
        },
        {
          title: 'Şirkət',
          links: ['Haqqımızda', 'Bloq', 'Karyera', 'Partnyorlar'],
        },
      ],
      copyright: '© 2026 Invorent. Bütün hüquqlar qorunur.',
      legal: ['Gizlilik Siyasəti', 'İstifadə Şərtləri', 'Cookie Siyasəti'],
    },
  },

  en: {
    nav: {
      features: 'Features',
      howItWorks: 'How It Works',
      industries: 'Industries',
      platform: 'Platform',
      cta: 'Request Demo',
    },
    hero: {
      badge: 'ERP + Investor Transparency Platform',
      h1a: 'Create',
      h1b: 'real-time transparency',
      h1c: 'between investors and business',
      subtitle: 'Combine ERP, financial tracking, and investor dashboards into one platform — making your business more transparent and trustworthy.',
      btn1: 'Request Demo',
      btn2: 'Learn More',
      stat1val: '24/7',
      stat1label: 'Live Data Stream',
      stat2val: '100%',
      stat2label: 'Transparent Reporting',
      stat3val: '< 1 min',
      stat3label: 'Data Synchronization',
    },
    problem: {
      badge: 'Problem',
      h2a: 'Hidden problems in your business',
      h2b: 'push investors away',
      items: [
        {
          title: 'Manual Processes',
          desc: 'Excel and scattered systems waste time. Hours are lost preparing every report.',
        },
        {
          title: 'No Transparency',
          desc: "Investors can't see where their money goes. No real-time data available.",
        },
        {
          title: 'Trust Problem',
          desc: 'Late reports increase investment risk. Confidence erodes over time.',
        },
      ],
    },
    solution: {
      badge: 'Solution',
      h2a: 'Your business data reaches',
      h2b: 'investors',
      h2c: 'automatically',
      flowLabel: 'Data Flow',
      features: [
        { title: 'ERP Management', desc: 'Manage financial, operational, and equipment data from a single platform' },
        { title: 'Investor Dashboard', desc: "Investors track their portfolio in real time — with zero manual effort" },
        { title: 'Automated Reports', desc: 'P&L, balance sheet, cash flow — all automated, always ready' },
        { title: 'Asset Monitoring', desc: 'View equipment usage, depreciation, and technical status instantly' },
      ],
      flowSteps: [
        { label: 'Business Operations', sub: 'ERP & financial data is collected' },
        { label: 'Invorent Platform', sub: 'AI processing, validation & structuring' },
        { label: 'Investor Panel', sub: 'Real-time reports ready, investor sees all' },
      ],
      stats: [
        { label: 'Sync interval', val: '< 30s', desc: 'ERP → investor' },
        { label: 'Support', val: '24/7', desc: 'Live assistance' },
        { label: 'Encryption', val: 'AES-256', desc: 'High-grade' },
        { label: 'Onboarding', val: '≤ 2 days', desc: 'Fully active' },
      ],
    },
    features: {
      badge: 'Features',
      h2a: 'Powerful tools,',
      h2b: 'full control',
      items: [
        { title: 'Real-time Dashboard', desc: 'See all your business metrics at a glance. Live updates.' },
        { title: 'Financial Tracking', desc: 'Track revenue, expenses, and cash flow with precision.' },
        { title: 'Automated Reports', desc: 'Weekly and monthly investor reports generated automatically.' },
        { title: 'Equipment Monitoring', desc: "Monitor every asset's status in real time." },
        { title: 'Alerts & Notifications', desc: 'Receive instant alerts for critical events.' },
        { title: 'Decision Support Tools', desc: 'Analytics that support data-driven decision making.' },
      ],
    },
    howItWorks: {
      badge: 'How It Works',
      h2a: 'Transparent ecosystem',
      h2b: 'in 3 steps',
      steps: [
        {
          title: 'Digitize your business processes',
          desc: 'Set up your ERP to move all operations, finances and equipment to a digital platform.',
        },
        {
          title: 'Give investors real-time access',
          desc: 'Investors can monitor every aspect of your business through personalized dashboards.',
        },
        {
          title: 'Gain more trust and investment',
          desc: 'Transparency builds trust, and trust attracts new investment. Accelerate your growth.',
        },
      ],
    },
    benefits: {
      badge: 'Results',
      h2a: 'Less risk,',
      h2b: 'more trust',
      items: [
        { value: 'Real-time',    label: 'Live Dashboard',     desc: 'Investor accesses up-to-date data at any time' },
        { value: 'Centralized',  label: 'One Platform',       desc: 'ERP, reporting and investor panel in one place' },
        { value: 'Transparent',  label: 'Full Visibility',    desc: 'No hidden data — everything is documented' },
        { value: 'Reliable',     label: 'Accurate Data',      desc: 'Figures from the system reach the investor as-is' },
      ],
    },
    industries: {
      badge: 'Industries',
      h2a: 'The right solution',
      h2b: 'for every industry',
      items: [
        { title: 'Construction', desc: 'Manage construction projects, resources, and budgets with full control.' },
        { title: 'Equipment Rental', desc: 'Track your rental business in real time and improve profitability.' },
        { title: 'Manufacturing', desc: 'Digitize production processes and ensure investor transparency.' },
        { title: 'Trading', desc: 'Monitor trade operations, inventory, and revenue instantly.' },
      ],
    },
    platform: {
      badge: 'Platform Preview',
      h2a: 'See the platform',
      h2b: 'in',
      h2c: 'action',
    },
    trust: {
      badge: 'Trust',
      h2a: 'Technology built',
      h2b: 'on transparency',
      items: [
        { title: 'Secure Infrastructure', desc: 'Enterprise-grade encryption and security protocols' },
        { title: 'Real-time Data Sync', desc: 'Data synchronized in milliseconds' },
        { title: 'Role-based Access', desc: 'Each user gets access only relevant to their role' },
        { title: 'Scalable Architecture', desc: 'The platform scales as your business grows' },
      ],
    },
    cta: {
      badge: '30-day free trial available',
      h2a: 'Ready to bring transparency',
      h2b: 'to your business?',
      subtitle: 'Thousands of business owners already provide real-time transparency to their investors with Invorent.',
      btn1: 'Request Demo',
      btn2: 'Learn More',
      footnote: 'Move your business to the digital future today',
    },
    footer: {
      brandDesc: 'The ERP platform that ensures transparency between investors and businesses.',
      groups: [
        {
          title: 'Platform',
          links: ['Features', 'How It Works', 'Pricing', "What's New"],
        },
        {
          title: 'Industries',
          links: ['Construction', 'Equipment Rental', 'Manufacturing', 'Trading'],
        },
        {
          title: 'Company',
          links: ['About Us', 'Blog', 'Careers', 'Partners'],
        },
      ],
      copyright: '© 2026 Invorent. All rights reserved.',
      legal: ['Privacy Policy', 'Terms of Use', 'Cookie Policy'],
    },
  },
};

export default translations;
