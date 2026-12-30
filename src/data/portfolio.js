/* كل محتوى البورتفوليو هنا */
export const me = {
  name: 'Shaimaa Yasser',
  roles: ['Full-Stack Developer', 'Instructor of Programming & AI'],
  intro: 'I build web applications with React and Node.js, and I teach programming and AI to school students. Each one makes me better at the other.',
  place: 'Sohag, Egypt',
  phone: '+20 100 967 4380',
  whatsapp: '201009674380',
  email: 'shaimaay373@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shaimaa-yasser-45859a277',
  github: 'https://github.com/shaimaay373',
};

export const facts = [
  { value: 'MERN', label: 'React, Node, Express, MongoDB' },
  { value: 'ITI', label: 'Assiut Branch training, 2026' },
  { value: 'BIS', label: 'Bachelor’s, 2025, GPA 3.3 / 4' },
];

const gh = (r) => `https://github.com/shaimaay373/${r}`;
const shots = (dir, ...n) => n.map((x) => `images/projects/${dir}/${x}.webp`);

/* demo: لينك المشروع الشغال، github: الكود. اللي مالوش لينك سيبيه فاضي */
export const projects = [
  {
    id: 'knowledge-platform',
    title: 'Knowledge Platform',
    kind: 'Learning platform',
    text: 'My own e-learning platform for programming and IT, from Primary 5 to Secondary 2. Lessons, homework marked on the server, timed exams, a study assistant, a teacher dashboard, activation codes, and a full Arabic and English interface.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Claude API'],
    images: shots('knowledge-platform', 'home', 'lesson', 'exam'),
    status: 'Launching soon',
  },
  {
    id: 'bettaleb',
    title: 'Bettaleb',
    kind: 'Student guidance website',
    text: 'An Arabic website that helps students compare majors and universities, find scholarships and exams, and download study files, with search and student accounts.',
    tech: [],
    images: shots('bettaleb', 'home'),
    demo: 'https://bettaleb.com',
  },
  {
    id: 'learnhub',
    title: 'LearnHub',
    kind: 'Online courses platform',
    text: 'Course browsing and filtering, enrollment, an instructor dashboard, and secure sign-in with separate roles.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    images: shots('online-courses', 'hero', 'courses', 'dashboard'),
    github: gh('online-course-platform'),
  },
  {
    id: 'shopnow',
    title: 'ShopNow',
    kind: 'Online store',
    text: 'A Next.js store with categories, product filters, a cart, product pages, and separate customer and seller accounts.',
    tech: ['Next.js', 'Node.js', 'MongoDB'],
    images: shots('next-ecommerce', 'home', 'categories', 'shop', 'product-detail', 'register'),
    github: gh('next-ecommerce'),
  },
  {
    id: 'casmart',
    title: 'Casmart',
    kind: 'Fashion store front end',
    text: 'A responsive fashion store built with plain HTML, CSS and JavaScript: categories, product grid, add to cart and a blog.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    images: shots('casmart', 'hero', 'categories', 'products', 'cart', 'blog'),
    demo: 'https://shaimaay373.github.io/Casmart-E-Commerce-Website/',
    github: gh('Casmart-E-Commerce-Website'),
  },
];

/* مشاريع أصغر، بتظهر كقايمة */
export const more = [
  { title: ['Stylish E-Commerce', 'Stylish'], text: 'Full-stack store with sign-in, a product catalogue and a cart.', tech: 'React, Node.js, Express, MongoDB', github: gh('stylish-ecommerce') },
  { title: 'Hosto', text: 'Responsive landing page for a hosting company.', tech: 'HTML, CSS, Bootstrap', github: gh('Hosto'), demo: 'https://shaimaay373.github.io/Hosto/' },
  { title: 'Beauty Products Manager', text: 'Add, view and delete products through an API.', tech: 'JavaScript, HTML, CSS', github: gh('item-lister') },
];

/* ask: الرسالة اللي بتتكتب جاهزة على الواتساب */
export const courses = [
  { icon: 'kids', title: 'Programming for children', text: 'A first step into programming: logical thinking and problem solving through hands-on activities.', points: ['Programming basics', 'Problem solving', 'Interactive activities'], ask: 'Hi Shaimaa, I would like to ask about the programming course for children.' },
  { icon: 'code', title: '1st Baccalaureate: Programming', text: 'From the basics to JavaScript, with exercises and exam preparation.', points: ['JavaScript basics', 'Practical exercises', 'Student follow-up'], ask: 'Hi Shaimaa, I would like to ask about the 1st Baccalaureate programming course.' },
  { icon: 'ai', title: '2nd Baccalaureate: Programming & AI', text: 'Programming and AI concepts made clear, with questions, activities and revision.', points: ['AI and machine learning', 'Questions and exercises', 'Exam preparation'], ask: 'Hi Shaimaa, I would like to ask about the 2nd Baccalaureate programming and AI course.' },
  { icon: 'online', title: 'Private & online lessons', text: 'Lessons planned around the student’s level and pace.', points: ['Suitable for beginners', 'Practical exercises', 'Regular follow-up'], ask: 'Hi Shaimaa, I would like to ask about the online lessons.' },
];

export const skills = [
  { title: 'Front end', items: ['React.js', 'Next.js', 'JavaScript (ES6)', 'HTML5', 'CSS3', 'Bootstrap'] },
  { title: 'Back end', items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'GraphQL', 'JWT authentication'] },
  { title: 'Tools & languages', items: ['Git', 'GitHub', 'C++', 'Arabic (native)', 'English'] },
  { title: 'Teaching', items: ['Simplifying concepts', 'Presentation', 'Worksheets and materials', 'Student follow-up'] },
];

export const journey = [
  { when: '2026 to present', title: 'Programming & AI Instructor', text: 'Teaching children and 1st and 2nd Baccalaureate students. I prepare the lessons, presentations, worksheets and assessments myself.' },
  { when: 'Jan to Jun 2026', title: 'ITI, Assiut Branch (ICC)', text: 'Internship and training.' },
  { when: 'Nov 2025 to Jan 2026', title: 'React.js front-end training' },
  { when: '2025', title: 'Bachelor’s in Business Information Systems', text: 'Faculty of Commerce, GPA 3.3 / 4 (B+). Graduation project: Makkany, an online learning platform for graduates.' },
  { when: '2024', title: 'ERP system training, Onyx' },
  { when: '2023', title: 'ICPC Assiut University Community' },
];

export const certificates = ['InnovEgypt Program', '.NET MVC training, ITI Minia Branch', 'ECPC programming contest, Assiut University', 'Stock Market Simulation, SMS-AU'];

export const ui = {
  nav: [['projects', 'Projects'], ['courses', 'Courses'], ['skills', 'Skills'], ['journey', 'Journey'], ['contact', 'Contact']],
  seeWork: 'See my projects',
  askCourse: 'Ask about a course',
  projects: ['Projects', 'Learning platforms, stores and websites I built.'],
  more: 'More projects',
  live: 'Visit site',
  code: 'Code',
  courses: ['Courses', 'Practical lessons in simple language, for children and Baccalaureate students.'],
  book: 'Ask on WhatsApp',
  skills: ['Skills', 'What I use to build, and what I bring to the classroom.'],
  journey: ['Journey', 'Work, training and study.'],
  certs: 'Programs & contests',
  contact: ['Let’s talk', 'Have a website to build, a job opening, or a student who wants to learn? Message me.'],
  hireMsg: 'Hi Shaimaa, I saw your portfolio and would like to talk to you about a project.',
  whatsapp: 'WhatsApp', email: 'Email',
  menu: 'Menu', dark: 'Dark mode', light: 'Light mode', prev: 'Previous image', next: 'Next image', shot: 'screenshot', photo: 'Portrait of Shaimaa Yasser',
};
