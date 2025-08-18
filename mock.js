// Mock data for Medical Watch Website
// This file contains all mock data used in the frontend before backend integration

export const mockData = {
  // Website content in Arabic
  siteTitle: "الساعة الطبية الذكية",
  experimentalNotice: "الفكرة حالياً تجريبية فقط",
  
  // Hero section
  hero: {
    title: "الساعة الطبية الذكية",
    subtitle: "ابتكار ثوري يجمع بين الصحة والعبادة في جهاز واحد مقاوم للماء",
    ctaText: "اكتشف الفكرة",
    secondaryCta: "الموقع الطبي"
  },
  
  // Concept description
  concept: {
    title: "فكرتنا",
    description: `سوار/ساعة ذكية مقاومة للماء مع فتحات للوضوء، تجمع بين المتابعة الصحية والدينية. 
    تحتوي على أجهزة طبية مدمجة مثل قياس نبض القلب، ضغط الدم، وسكر الدم، 
    بالإضافة إلى موقع طبي شخصي يحوي كل المعلومات الصحية المهمة. 
    السوار يذكّر المستخدم بمواعيد الأدوية، ويوفر خدمة الطوارئ عند الحاجة، 
    ويمكن الوصول للموقع بسهولة عبر NFC أو باركود على السوار.`
  },
  
  // Problems solved
  problems: {
    title: "فكرتنا تحل هذه المشاكل",
    items: [
      {
        icon: "Shield",
        title: "مقاومة الماء مع الوضوء",
        description: "ساعة/سوار مقاوم للماء مع فتحات تسمح للوضوء دون إزالة السوار."
      },
      {
        icon: "Clock",
        title: "تذكير الأدوية",
        description: "تذكير تلقائي بالأدوية ومواعيدها."
      },
      {
        icon: "Smartphone",
        title: "الموقع الطبي الشخصي",
        description: "موقع طبي شخصي مدمج، يحتوي جميع المعلومات الطبية المهمة للمستخدم (أمراض، حساسية، أدوية، تاريخ علاجات)."
      },
      {
        icon: "Heart",
        title: "خدمة الطوارئ",
        description: "خدمة الطوارئ مباشرة من السوار، بحيث يمكن الاتصال أو إرسال المعلومات الطبية عند الحاجة."
      }
    ]
  },
  
  // Benefits
  benefits: {
    title: "الفوائد",
    items: [
      {
        title: "متابعة صحية سهلة",
        description: "تذكير بالأدوية ومواعيدها دون الحاجة لتطبيقات منفصلة."
      },
      {
        title: "معلومات طبية جاهزة",
        description: "كل بياناتك الصحية المهمة محفوظة في موقع شخصي، متاحة في أي وقت للطوارئ أو الأطباء."
      },
      {
        title: "راحة أثناء الوضوء",
        description: "السوار مقاوم للماء وبه فتحات تسمح بالوضوء دون إزالته."
      },
      {
        title: "خدمة الطوارئ",
        description: "إمكانية الاتصال أو مشاركة المعلومات الطبية مباشرة عند الحاجة."
      },
      {
        title: "دمج الصحة والعبادة",
        description: "يجمع بين المراقبة الطبية والمتابعة الدينية (الوضوء)."
      }
    ]
  },
  
  // Solution components
  solution: {
    title: "الحل",
    subtitle: "سوار ذكي مقاوم للماء يحتوي على:",
    components: [
      {
        title: "شريحة NFC وباركود",
        description: "لفتح الموقع الطبي بسهولة.",
        color: "cyan"
      },
      {
        title: "موقع طبي شخصي",
        description: "يحوي كل المعلومات الصحية للمستخدم.",
        color: "blue"
      },
      {
        title: "تذكير الأدوية",
        description: "ومواعيدها بشكل تلقائي.",
        color: "green"
      },
      {
        title: "خدمة الطوارئ",
        description: "بسرعة وبسهولة.",
        color: "red"
      }
    ]
  },
  
  // Manufacturing process
  manufacturing: {
    title: "طريقة صنع الساعة",
    description: `الساعة مصممة من هيكل معدني خفيف مقاوم للصدأ مع سوار شبكي مفتوح يسمح بمرور الماء بسهولة أثناء الوضوء. 
    الشاشة صغيرة ضد الماء والبطارية تدوم لأيام. داخل الساعة توجد شريحة NFC لربطها بالموقع، 
    مع مستشعرات طبية لقياس النبض والخطوات. تم اختيار التصميم بحيث يجمع بين الصحة، العبادة، والقوة في جهاز واحد.`
  },
  
  // Medical website
  medicalWebsite: {
    title: "الموقع الطبي",
    subtitle: "امسح الكود للوصول إلى الموقع الطبي الشخصي",
    qrCodeUrl: "https://customer-assets.emergentagent.com/job_wuduwatch/artifacts/zp1eo78w_qr-code-DkQQee2-.png",
    websiteUrl: "https://mshary7.github.io/-QR-/",
    features: [
      "تخزين المعلومات الطبية الشخصية",
      "قائمة الأدوية والجرعات",
      "تاريخ العلاجات والفحوصات",
      "معلومات الحساسية والأمراض المزمنة",
      "أرقام الطوارئ وجهات الاتصال"
    ]
  },
  
  // Team members
  team: {
    title: "أصحاب المشروع",
    members: [
      {
        name: "مشاري ناجي",
        role: "صاحب الفكرة والمصمم والمبرمج",
        description: "الرؤية الأساسية للمشروع والتطوير التقني",
        color: "cyan"
      },
      {
        name: "فراس عبدالسلام",
        role: "مطور الأفكار",
        description: "تطوير وتحسين الأفكار والمفاهيم",
        color: "green"
      },
      {
        name: "مازن",
        role: "المصمم",
        description: "التصميم البصري وتجربة المستخدم",
        color: "purple"
      }
    ]
  },
  
  // Footer
  footer: {
    thankYou: "شكراً لرؤيتك لفكرتنا",
    description: "الساعة الطبية الذكية - دمج الصحة والعبادة في ابتكار واحد",
    copyright: "جميع الحقوق محفوظة © 2024 - الساعة الطبية الذكية"
  },
  
  // Images
  images: {
    watchImage: "https://customer-assets.emergentagent.com/job_wuduwatch/artifacts/671zpi37_file_00000000f78862309711ad5c31ceadae.png",
    qrCode: "https://customer-assets.emergentagent.com/job_wuduwatch/artifacts/zp1eo78w_qr-code-DkQQee2-.png"
  }
};