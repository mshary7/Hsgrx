import React from 'react';
import Watch3D from './Watch3D';
import { ArrowDown, Heart, Shield, Clock, Smartphone, Users, CheckCircle } from 'lucide-react';

const HomePage = () => {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="enhanced-header fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-white">الساعة الطبية</div>
          <div className="text-sm text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded border border-yellow-400/30 animate-pulse">
            الفكرة حالياً تجريبية فقط
          </div>
        </div>
      </header>

      {/* Hero Section with 3D Design */}
      <section className="split-screen pt-20">
        <div className="split-left">
          <h1 className="display-huge mb-6">
            الساعة الطبية
            <br />
            <span style={{color: 'var(--brand-primary)'}}>الذكية</span>
          </h1>
          <p className="body-large mb-8">
            ابتكار ثوري يجمع بين الصحة والعبادة في جهاز واحد مقاوم للماء
          </p>
          <div className="flex gap-4">
            <button 
              className="btn-primary"
              onClick={() => scrollToSection('concept')}
            >
              اكتشف الفكرة
              <ArrowDown size={20} />
            </button>
            <button 
              className="btn-secondary"
              onClick={() => scrollToSection('medical-site')}
            >
              الموقع الطبي
            </button>
          </div>
        </div>
        
        <div className="split-right">
          <div className="relative w-full max-w-2xl mx-auto">
            <div className="glow-effect">
              <Watch3D className="rounded-lg" />
            </div>
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-cyan-400 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>
        </div>
      </section>

      {/* Concept Section */}
      <section id="concept" className="pad-xlarge section-bg-1">
        <div className="dark-content-container">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="display-large mb-6">فكرتنا</h2>
            <div className="max-w-4xl mx-auto">
              <p className="body-large leading-relaxed">
                سوار/ساعة ذكية مقاومة للماء مع فتحات للوضوء، تجمع بين المتابعة الصحية والدينية. 
                تحتوي على أجهزة طبية مدمجة مثل قياس نبض القلب، ضغط الدم، وسكر الدم، 
                بالإضافة إلى موقع طبي شخصي يحوي كل المعلومات الصحية المهمة. 
                السوار يذكّر المستخدم بمواعيد الأدوية، ويوفر خدمة الطوارئ عند الحاجة، 
                ويمكن الوصول للموقع بسهولة عبر NFC أو باركود على السوار.
              </p>
            </div>
          </div>
          
          <div className="enhanced-grid items-center">
            <div className="order-2 md:order-1">
              <img 
                src="https://customer-assets.emergentagent.com/job_wuduwatch/artifacts/671zpi37_file_00000000f78862309711ad5c31ceadae.png"
                alt="الساعة الطبية الذكية"
                className="w-full rounded-lg shadow-2xl dark-hover"
              />
            </div>
            <div className="space-y-6 order-1 md:order-2">
              <div className="card-enhanced flex items-start gap-4">
                <Heart className="text-red-400 mt-1 feature-icon" size={32} />
                <div>
                  <h3 className="heading-2 mb-2">مراقبة صحية شاملة</h3>
                  <p className="body-medium">قياس النبض، ضغط الدم، وسكر الدم بدقة عالية</p>
                </div>
              </div>
              <div className="card-enhanced flex items-start gap-4">
                <Shield className="text-blue-400 mt-1 feature-icon" size={32} />
                <div>
                  <h3 className="heading-2 mb-2">مقاوم للماء</h3>
                  <p className="body-medium">تصميم خاص بفتحات تسمح بالوضوء دون إزالة السوار</p>
                </div>
              </div>
              <div className="card-enhanced flex items-start gap-4">
                <Clock className="text-green-400 mt-1 feature-icon" size={32} />
                <div>
                  <h3 className="heading-2 mb-2">تذكير الأدوية</h3>
                  <p className="body-medium">تنبيهات ذكية لمواعيد الأدوية والجرعات</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problems We Solve */}
      <section className="pad-xlarge section-bg-2">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">فكرتنا تحل هذه المشاكل</h2>
          </div>
          
          <div className="enhanced-grid">
            <div className="card-enhanced dark-hover">
              <Shield size={48} className="text-cyan-400 mb-4 feature-icon" />
              <h3 className="heading-3 mb-4">مقاومة الماء مع الوضوء</h3>
              <p className="body-small">
                ساعة/سوار مقاوم للماء مع فتحات تسمح للوضوء دون إزالة السوار.
              </p>
            </div>
            
            <div className="card-enhanced dark-hover">
              <Clock size={48} className="text-green-400 mb-4 feature-icon" />
              <h3 className="heading-3 mb-4">تذكير الأدوية</h3>
              <p className="body-small">
                تذكير تلقائي بالأدوية ومواعيدها.
              </p>
            </div>
            
            <div className="card-enhanced dark-hover">
              <Smartphone size={48} className="text-purple-400 mb-4 feature-icon" />
              <h3 className="heading-3 mb-4">الموقع الطبي الشخصي</h3>
              <p className="body-small">
                موقع طبي شخصي مدمج، يحتوي جميع المعلومات الطبية المهمة للمستخدم (أمراض، حساسية، أدوية، تاريخ علاجات).
              </p>
            </div>
            
            <div className="card-enhanced dark-hover">
              <Heart size={48} className="text-red-400 mb-4 feature-icon" />
              <h3 className="heading-3 mb-4">خدمة الطوارئ</h3>
              <p className="body-small">
                خدمة الطوارئ مباشرة من السوار، بحيث يمكن الاتصال أو إرسال المعلومات الطبية عند الحاجة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="pad-xlarge bg-gray-900/50">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">الفوائد</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="heading-3 mb-2">متابعة صحية سهلة</h3>
                  <p className="body-medium">تذكير بالأدوية ومواعيدها دون الحاجة لتطبيقات منفصلة.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="heading-3 mb-2">معلومات طبية جاهزة</h3>
                  <p className="body-medium">كل بياناتك الصحية المهمة محفوظة في موقع شخصي، متاحة في أي وقت للطوارئ أو الأطباء.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="heading-3 mb-2">راحة أثناء الوضوء</h3>
                  <p className="body-medium">السوار مقاوم للماء وبه فتحات تسمح بالوضوء دون إزالته.</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="heading-3 mb-2">خدمة الطوارئ</h3>
                  <p className="body-medium">إمكانية الاتصال أو مشاركة المعلومات الطبية مباشرة عند الحاجة.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="heading-3 mb-2">دمج الصحة والعبادة</h3>
                  <p className="body-medium">يجمع بين المراقبة الطبية والمتابعة الدينية (الوضوء).</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="pad-xlarge">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">الحل</h2>
            <p className="body-large max-w-3xl mx-auto">
              سوار ذكي مقاوم للماء يحتوي على:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-cyan-500/10 p-6 rounded-lg border border-cyan-500/30">
              <h3 className="heading-3 mb-4 text-cyan-400">شريحة NFC وباركود</h3>
              <p className="body-small">لفتح الموقع الطبي بسهولة.</p>
            </div>
            
            <div className="bg-blue-500/10 p-6 rounded-lg border border-blue-500/30">
              <h3 className="heading-3 mb-4 text-blue-400">موقع طبي شخصي</h3>
              <p className="body-small">يحوي كل المعلومات الصحية للمستخدم.</p>
            </div>
            
            <div className="bg-green-500/10 p-6 rounded-lg border border-green-500/30">
              <h3 className="heading-3 mb-4 text-green-400">تذكير الأدوية</h3>
              <p className="body-small">ومواعيدها بشكل تلقائي.</p>
            </div>
            
            <div className="bg-red-500/10 p-6 rounded-lg border border-red-500/30">
              <h3 className="heading-3 mb-4 text-red-400">خدمة الطوارئ</h3>
              <p className="body-small">بسرعة وبسهولة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="pad-xlarge bg-gray-900/50">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">طريقة صنع الساعة</h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 p-8 rounded-lg border border-white/10">
              <p className="body-large leading-relaxed">
                الساعة مصممة من هيكل معدني خفيف مقاوم للصدأ مع سوار شبكي مفتوح يسمح بمرور الماء بسهولة أثناء الوضوء. 
                الشاشة صغيرة ضد الماء والبطارية تدوم لأيام. داخل الساعة توجد شريحة NFC لربطها بالموقع، 
                مع مستشعرات طبية لقياس النبض والخطوات. تم اختيار التصميم بحيث يجمع بين الصحة، العبادة، والقوة في جهاز واحد.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Website Section */}
      <section id="medical-site" className="pad-xlarge">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">الموقع الطبي</h2>
            <p className="body-large mb-8">
              امسح الكود للوصول إلى الموقع الطبي الشخصي
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <img 
                src="https://customer-assets.emergentagent.com/job_wuduwatch/artifacts/zp1eo78w_qr-code-DkQQee2-.png"
                alt="QR Code للموقع الطبي"
                className="w-64 h-64 mx-auto rounded-lg shadow-2xl bg-white p-4"
              />
              <p className="body-medium mt-4">امسح الكود بالكاميرا</p>
            </div>
            
            <div className="space-y-6">
              <h3 className="heading-2 mb-6">ميزات الموقع الطبي:</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" size={20} />
                  <span className="body-medium">تخزين المعلومات الطبية الشخصية</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" size={20} />
                  <span className="body-medium">قائمة الأدوية والجرعات</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" size={20} />
                  <span className="body-medium">تاريخ العلاجات والفحوصات</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" size={20} />
                  <span className="body-medium">معلومات الحساسية والأمراض المزمنة</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-400" size={20} />
                  <span className="body-medium">أرقام الطوارئ وجهات الاتصال</span>
                </div>
              </div>
              
              <div className="mt-8">
                <a 
                  href="https://mshary7.github.io/-QR-/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  زيارة الموقع الطبي
                  <ArrowDown className="rotate-[-45deg]" size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="pad-xlarge bg-gray-900/50">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">أصحاب المشروع</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center bg-white/5 p-8 rounded-lg border border-white/10 dark-hover">
              <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full mx-auto mb-6 flex items-center justify-content center">
                <Users size={40} className="text-white mx-auto" />
              </div>
              <h3 className="heading-2 mb-2">مشاري ناجي</h3>
              <p className="body-medium text-cyan-400 mb-4">صاحب الفكرة والمصمم والمبرمج</p>
              <p className="body-small">الرؤية الأساسية للمشروع والتطوير التقني</p>
            </div>
            
            <div className="text-center bg-white/5 p-8 rounded-lg border border-white/10 dark-hover">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users size={40} className="text-white" />
              </div>
              <h3 className="heading-2 mb-2">فراس عبدالسلام</h3>
              <p className="body-medium text-green-400 mb-4">مطور الأفكار</p>
              <p className="body-small">تطوير وتحسين الأفكار والمفاهيم</p>
            </div>
            
            <div className="text-center bg-white/5 p-8 rounded-lg border border-white/10 dark-hover">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users size={40} className="text-white" />
              </div>
              <h3 className="heading-2 mb-2">مازن</h3>
              <p className="body-medium text-purple-400 mb-4">المصمم</p>
              <p className="body-small">التصميم البصري وتجربة المستخدم</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pad-large bg-black border-t border-white/25">
        <div className="dark-content-container text-center">
          <h2 className="display-medium mb-8">
            شكراً لرؤيتك <span style={{color: 'var(--brand-primary)'}}>لفكرتنا</span>
          </h2>
          <p className="body-medium mb-8">
            الساعة الطبية الذكية - دمج الصحة والعبادة في ابتكار واحد
          </p>
          <div className="border-t border-white/25 pt-8">
            <p className="body-small text-gray-400">
              جميع الحقوق محفوظة © 2024 - الساعة الطبية الذكية
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;