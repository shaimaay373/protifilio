/* كل محتوى البورتفوليو هنا. أي نص ليه نسختين: [إنجليزي, عربي] */
export const me = {
  name: ['Shaimaa Yasser', 'شيماء ياسر'],
  roles: [['Full-Stack Developer', 'Instructor of Programming & AI'], ['مهندسة Full-Stack', 'مدرّبة برمجة وذكاء اصطناعي']],
  intro: [
    'I build web applications with React and Node.js, and I teach programming and AI to school students. Each one makes me better at the other.',
    'ببني تطبيقات ويب بـ React وNode.js، وبدرّس البرمجة والذكاء الاصطناعي لطلاب المدارس. وكل واحدة فيهم بتخليني أشطر في التانية.',
  ],
  place: ['Sohag, Egypt', 'سوهاج، مصر'],
  phone: '+20 100 967 4380',
  whatsapp: '201009674380',
  email: 'shaimaay373@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shaimaa-yasser-45859a277',
  github: 'https://github.com/shaimaay373',
};

export const facts = [
  { value: ['MERN', 'MERN'], label: ['React, Node, Express, MongoDB', 'React وNode وExpress وMongoDB'] },
  { value: ['ITI', 'ITI'], label: ['Assiut Branch training, 2026', 'تدريب فرع أسيوط، 2026'] },
  { value: ['BIS', 'BIS'], label: ['Bachelor’s, 2025, GPA 3.3 / 4', 'بكالوريوس 2025، تقدير 3.3 من 4'] },
];

const gh = (r) => `https://github.com/shaimaay373/${r}`;
const shots = (dir, ...n) => n.map((x) => `images/projects/${dir}/${x}.webp`);

/* demo: لينك المشروع الشغال، github: الكود. اللي مالوش لينك سيبيه فاضي */
export const projects = [
  {
    id: 'knowledge-platform',
    title: ['Knowledge Platform', 'منصة المعرفة'],
    kind: ['Learning platform', 'منصة تعليمية'],
    text: [
      'My own e-learning platform for programming and IT, from Primary 5 to Secondary 2. Lessons, homework marked on the server, timed exams, a study assistant, a teacher dashboard, activation codes, and a full Arabic and English interface.',
      'منصتي التعليمية للبرمجة وتكنولوجيا المعلومات من خامسة ابتدائي لتانية ثانوي. دروس، وواجب بيتصحح على السيرفر، وامتحانات بالوقت، ومساعد للمذاكرة، ولوحة للمعلم، وأكواد تفعيل، وواجهة كاملة بالعربي والإنجليزي.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Claude API'],
    images: shots('knowledge-platform', 'home', 'lesson', 'exam'),
    status: ['Launching soon', 'قريبًا'],
  },
  {
    id: 'bettaleb',
    title: ['Bettaleb', 'بيت الطالب'],
    kind: ['Student guidance website', 'موقع إرشاد طلابي'],
    text: [
      'An Arabic website that helps students compare majors and universities, find scholarships and exams, and download study files, with search and student accounts.',
      'موقع عربي بيساعد الطلاب يقارنوا التخصصات والجامعات، ويلاقوا المنح والامتحانات، ويحمّلوا ملفات المذاكرة، ومعاه بحث وحسابات للطلاب.',
    ],
    tech: [],
    images: shots('bettaleb', 'home'),
    demo: 'https://bettaleb.com',
  },
  {
    id: 'learnhub',
    title: ['LearnHub', 'LearnHub'],
    kind: ['Online courses platform', 'منصة كورسات'],
    text: [
      'Course browsing and filtering, enrollment, an instructor dashboard, and secure sign-in with separate roles.',
      'تصفح وفلترة للكورسات، واشتراك، ولوحة للمدرّب، ودخول آمن بصلاحيات مختلفة.',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    images: shots('online-courses', 'hero', 'courses', 'dashboard'),
    github: gh('online-course-platform'),
  },
  {
    id: 'shopnow',
    title: ['ShopNow', 'ShopNow'],
    kind: ['Online store', 'متجر إلكتروني'],
    text: [
      'A Next.js store with categories, product filters, a cart, product pages, and separate customer and seller accounts.',
      'متجر بـ Next.js فيه أقسام وفلترة منتجات وسلة وصفحات للمنتجات، وحسابات منفصلة للعميل والبائع.',
    ],
    tech: ['Next.js', 'Node.js', 'MongoDB'],
    images: shots('next-ecommerce', 'home', 'categories', 'shop', 'product-detail', 'register'),
    github: gh('next-ecommerce'),
  },
  {
    id: 'casmart',
    title: ['Casmart', 'Casmart'],
    kind: ['Fashion store front end', 'واجهة متجر أزياء'],
    text: [
      'A responsive fashion store built with plain HTML, CSS and JavaScript: categories, product grid, add to cart and a blog.',
      'متجر أزياء متجاوب بـ HTML وCSS وJavaScript من غير مكتبات: أقسام وشبكة منتجات وإضافة للسلة ومدونة.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
    images: shots('casmart', 'hero', 'categories', 'products', 'cart', 'blog'),
    demo: 'https://shaimaay373.github.io/Casmart-E-Commerce-Website/',
    github: gh('Casmart-E-Commerce-Website'),
  },
];

/* مشاريع أصغر، بتظهر كقايمة */
export const more = [
  { title: ['Stylish E-Commerce', 'Stylish'], text: ['Full-stack store with sign-in, a product catalogue and a cart.', 'متجر كامل فيه تسجيل دخول وكتالوج منتجات وسلة.'], tech: 'React, Node.js, Express, MongoDB', github: gh('stylish-ecommerce') },
  { title: ['Hosto', 'Hosto'], text: ['Responsive landing page for a hosting company.', 'صفحة هبوط متجاوبة لشركة استضافة.'], tech: 'HTML, CSS, Bootstrap', github: gh('Hosto'), demo: 'https://shaimaay373.github.io/Hosto/' },
  { title: ['Beauty Products Manager', 'مدير منتجات التجميل'], text: ['Add, view and delete products through an API.', 'إضافة وعرض وحذف منتجات عن طريق API.'], tech: 'JavaScript, HTML, CSS', github: gh('item-lister') },
];

/* ask: الرسالة اللي بتتكتب جاهزة على الواتساب */
export const courses = [
  { icon: 'kids', title: ['Programming for children', 'برمجة للأطفال'], text: ['A first step into programming: logical thinking and problem solving through hands-on activities.', 'أول خطوة في البرمجة: تفكير منطقي وحل مشكلات من خلال أنشطة عملية.'], points: [['Programming basics', 'أساسيات البرمجة'], ['Problem solving', 'حل المشكلات'], ['Interactive activities', 'أنشطة تفاعلية']], ask: 'السلام عليكم، عايز أسأل عن كورس البرمجة للأطفال' },
  { icon: 'code', title: ['1st Baccalaureate: Programming', 'أولى بكالوريا: برمجة'], text: ['From the basics to JavaScript, with exercises and exam preparation.', 'من الأساسيات لـ JavaScript، مع تدريبات وتحضير للامتحان.'], points: [['JavaScript basics', 'أساسيات JavaScript'], ['Practical exercises', 'تدريبات عملية'], ['Student follow-up', 'متابعة للطالب']], ask: 'السلام عليكم، عايز أسأل عن كورس أولى بكالوريا برمجة' },
  { icon: 'ai', title: ['2nd Baccalaureate: Programming & AI', 'تانية بكالوريا: برمجة وذكاء اصطناعي'], text: ['Programming and AI concepts made clear, with questions, activities and revision.', 'مفاهيم البرمجة والذكاء الاصطناعي بشكل واضح، مع أسئلة وأنشطة ومراجعة.'], points: [['AI and machine learning', 'الذكاء الاصطناعي وتعلم الآلة'], ['Questions and exercises', 'أسئلة وتدريبات'], ['Exam preparation', 'تحضير للامتحان']], ask: 'السلام عليكم، عايز أسأل عن كورس تانية بكالوريا برمجة وذكاء اصطناعي' },
  { icon: 'online', title: ['Private & online lessons', 'دروس خاصة وأونلاين'], text: ['Lessons planned around the student’s level and pace.', 'حصص متفصلة على مستوى الطالب وسرعته.'], points: [['Suitable for beginners', 'مناسبة للمبتدئين'], ['Practical exercises', 'تدريبات عملية'], ['Regular follow-up', 'متابعة مستمرة']], ask: 'السلام عليكم، عايز أسأل عن الدروس الأونلاين' },
];

export const skills = [
  { title: ['Front end', 'الواجهة'], items: ['React.js', 'Next.js', 'JavaScript (ES6)', 'HTML5', 'CSS3', 'Bootstrap'] },
  { title: ['Back end', 'السيرفر'], items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'GraphQL', ['JWT authentication', 'تسجيل دخول بـ JWT']] },
  { title: ['Tools & languages', 'أدوات ولغات'], items: ['Git', 'GitHub', 'C++', ['Arabic (native)', 'العربية (اللغة الأم)'], ['English', 'الإنجليزية']] },
  { title: ['Teaching', 'التدريس'], items: [['Simplifying concepts', 'تبسيط المفاهيم'], ['Presentation', 'العرض والتقديم'], ['Worksheets and materials', 'إعداد المذكرات'], ['Student follow-up', 'متابعة الطلاب']] },
];

export const journey = [
  { when: ['2026 to present', '2026 حتى الآن'], title: ['Programming & AI Instructor', 'مدرّبة برمجة وذكاء اصطناعي'], text: ['Teaching children and 1st and 2nd Baccalaureate students. I prepare the lessons, presentations, worksheets and assessments myself.', 'بدرّس للأطفال وطلاب أولى وتانية بكالوريا، وبحضّر الدروس والعروض والمذكرات والتقييمات بنفسي.'] },
  { when: ['Jan to Jun 2026', 'يناير إلى يونيو 2026'], title: ['ITI, Assiut Branch (ICC)', 'معهد تكنولوجيا المعلومات ITI، فرع أسيوط (ICC)'], text: ['Internship and training.', 'تدريب.'] },
  { when: ['Nov 2025 to Jan 2026', 'نوفمبر 2025 إلى يناير 2026'], title: ['React.js front-end training', 'تدريب React.js للواجهات'] },
  { when: ['2025', '2025'], title: ['Bachelor’s in Business Information Systems', 'بكالوريوس نظم معلومات الأعمال (BIS)'], text: ['Faculty of Commerce, GPA 3.3 / 4 (B+). Graduation project: Makkany, an online learning platform for graduates.', 'كلية التجارة، تقدير 3.3 من 4 (\u2066B+\u2069). مشروع التخرج: Makkany، منصة تعليم أونلاين للخريجين.'] },
  { when: ['2024', '2024'], title: ['ERP system training, Onyx', 'تدريب نظم ERP، شركة Onyx'] },
  { when: ['2023', '2023'], title: ['ICPC Assiut University Community', 'مجتمع ICPC جامعة أسيوط'] },
];

export const certificates = [['InnovEgypt Program', 'برنامج InnovEgypt'], ['.NET MVC training, ITI Minia Branch', 'تدريب \u2066.NET MVC\u2069، ITI فرع المنيا'], ['ECPC programming contest, Assiut University', 'مسابقة ECPC للبرمجة، جامعة أسيوط'], ['Stock Market Simulation, SMS-AU', 'محاكاة سوق المال، SMS-AU']];

export const ui = {
  nav: [['projects', ['Projects', 'المشاريع']], ['courses', ['Courses', 'الكورسات']], ['skills', ['Skills', 'المهارات']], ['journey', ['Journey', 'المسيرة']], ['contact', ['Contact', 'تواصل']]],
  seeWork: ['See my projects', 'شوف مشاريعي'],
  askCourse: ['Ask about a course', 'اسأل عن كورس'],
  projects: [['Projects', 'المشاريع'], ['Learning platforms, stores and websites I built.', 'منصات تعليمية ومتاجر ومواقع بنيتها.']],
  more: ['More projects', 'مشاريع تانية'],
  live: ['Visit site', 'افتح الموقع'],
  code: ['Code', 'الكود'],
  courses: [['Courses', 'الكورسات'], ['Practical lessons in simple language, for children and Baccalaureate students.', 'حصص عملية بلغة بسيطة، للأطفال وطلاب البكالوريا.']],
  book: ['Ask on WhatsApp', 'اسأل على واتساب'],
  skills: [['Skills', 'المهارات'], ['What I use to build, and what I bring to the classroom.', 'اللي بستخدمه في البناء، واللي بدخل بيه الحصة.']],
  journey: [['Journey', 'المسيرة'], ['Work, training and study.', 'شغل وتدريب ودراسة.']],
  certs: ['Programs & contests', 'برامج ومسابقات'],
  contact: [['Let’s talk', 'خلّينا نتكلم'], ['Have a website to build, a job opening, or a student who wants to learn? Message me.', 'عندك موقع عايز تبنيه، أو فرصة شغل، أو طالب عايز يتعلم؟ ابعتلي.']],
  hireMsg: 'السلام عليكم، شفت البورتفوليو بتاعك وعايز أتكلم معاكي عن مشروع',
  whatsapp: ['WhatsApp', 'واتساب'], email: ['Email', 'الإيميل'],
  menu: ['Menu', 'القائمة'], dark: ['Dark mode', 'الوضع الغامق'], light: ['Light mode', 'الوضع الفاتح'], prev: ['Previous image', 'الصورة السابقة'], next: ['Next image', 'الصورة التالية'], shot: ['screenshot', 'صورة'], photo: ['Portrait of Shaimaa Yasser', 'صورة شيماء ياسر'],
};
