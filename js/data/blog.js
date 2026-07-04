/* =====================================================
   SHEHAB ACADEMY — js/data/blog.js
   صور المدونة: صور تعليمية حقيقية — مدرسين وطلاب
   ===================================================== */

const BLOG_DATA = [
  {
    id: 1,
    title: 'Python vs JavaScript: Which Should You Learn First?',
    excerpt: 'A deep dive into both languages — their strengths, use cases, and which one suits beginners better in 2024.',
    content: `Python and JavaScript are the two most popular beginner-friendly languages today. Python excels in data science, AI, and backend development with its clean, readable syntax. JavaScript dominates web development and runs everywhere — browser, server, and mobile. For absolute beginners, Python is often recommended because its syntax reads like plain English. However, if your goal is web development specifically, JavaScript makes more sense from day one. Ultimately, both are excellent choices. The best language is the one that aligns with your goals.`,
    author: 'Dr. Ahmed Shehab',
    authorRole: 'Senior Software Engineer',
    /* صورة مدرس يشرح أمام الكمبيوتر */
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    date: '2024-12-01',
    category: 'Programming',
    readTime: '5 min',
    /* صورة مدرس وطالب أمام لابتوب */
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop',
    scheduleNote: '📅 Next Python Fundamentals batch starts January 15, 2025 — 8 PM Cairo time.',
    comments: [
      { id: 1, author: 'Sara M.',  text: 'Great article! I started with Python and never looked back.', date: '2024-12-02', avatar: '👩‍💻' },
      { id: 2, author: 'Karim A.', text: 'JavaScript first made more sense for me since I wanted to build websites immediately.', date: '2024-12-03', avatar: '👨‍🎓' },
      { id: 3, author: 'Nour H.',  text: 'Will you cover TypeScript in a future article?', date: '2024-12-04', avatar: '👩‍🎓' }
    ]
  },

  {
    id: 2,
    title: 'The Future of AI in Education: What Students Need to Know',
    excerpt: 'How artificial intelligence is reshaping classrooms, personalized learning, and the skills students need to thrive.',
    content: `Artificial intelligence is no longer a futuristic concept — it is actively transforming education right now. From personalized learning paths that adapt to each student's pace, to AI tutors available 24/7, the landscape of education is shifting dramatically. Students who understand AI fundamentals will have a significant advantage in virtually every career path. The key skills to develop now include: understanding how machine learning works, prompt engineering for AI tools, and data literacy. The students who learn alongside AI — not against it — will be the ones who lead the next decade.`,
    author: 'Dr. Sara Khalil',
    authorRole: 'AI Research Scientist',
    /* صورة مدرسة محترفة */
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop',
    date: '2024-11-25',
    category: 'AI',
    readTime: '7 min',
    /* صورة طلاب في فصل دراسي مع تقنية */
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop',
    scheduleNote: '📅 AI & Machine Learning course — Live session every Friday 7 PM. Next session: Dec 20.',
    comments: [
      { id: 1, author: 'Ahmed T.',      text: 'This is exactly what I needed to read. Enrolling in the AI course today!', date: '2024-11-26', avatar: '🧑‍💻' },
      { id: 2, author: 'Layla K.',      text: 'Do I need math knowledge to start the AI course?', date: '2024-11-27', avatar: '👩‍🏫' },
      { id: 3, author: 'Dr. Sara Khalil', text: 'Basic algebra is enough to get started — we cover everything else in the course!', date: '2024-11-27', avatar: '👩‍🔬' },
      { id: 4, author: 'Youssef R.',    text: 'Mind-blowing read. The personalized learning paths point is spot on.', date: '2024-11-28', avatar: '🧑‍🎓' }
    ]
  },

  {
    id: 3,
    title: 'Cyber Security in 2024: Top 10 Threats You Must Know',
    excerpt: 'From ransomware attacks to AI-powered phishing — the most dangerous cybersecurity threats and how to protect yourself.',
    content: `Cyber threats are evolving faster than ever. In 2024, the top threats include: AI-powered phishing attacks that mimic real people convincingly, ransomware targeting hospitals and infrastructure, supply chain attacks compromising software updates, deepfake fraud used in business email compromise, and zero-day exploits in widely-used software. Protecting yourself requires more than just antivirus software. You need to understand social engineering, use multi-factor authentication everywhere, keep all software updated, and learn to verify before you trust. Ethical hackers are in massive demand — companies pay six figures to find vulnerabilities before attackers do.`,
    author: 'Omar Farouk',
    authorRole: 'Certified Ethical Hacker (CEH)',
    /* صورة مدرب محترف */
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop',
    date: '2024-11-18',
    category: 'Cyber Security',
    readTime: '8 min',
    /* صورة شخص يعمل على أمن المعلومات */
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    scheduleNote: '📅 Cyber Security course — New batch starts Dec 28. Limited to 30 students. Register now!',
    comments: [
      { id: 1, author: 'Mohamed A.', text: 'Are there any free tools to check if your system is vulnerable?', date: '2024-11-19', avatar: '🧑' },
      { id: 2, author: 'Omar Farouk', text: 'Yes — I cover free vulnerability scanners in Week 3 of the course!', date: '2024-11-19', avatar: '👨‍💼' },
      { id: 3, author: 'Rania S.',   text: 'Just registered for the course. Can\'t wait!', date: '2024-11-20', avatar: '👩' }
    ]
  },

  {
    id: 4,
    title: 'Building Your First Web App in 30 Days: A Realistic Plan',
    excerpt: 'A day-by-day breakdown of how a complete beginner can go from zero to a deployed web application in one month.',
    content: `30 days is enough to build and deploy a real web application — if you follow the right plan. Days 1-5: HTML & CSS fundamentals. Days 6-10: JavaScript basics and DOM manipulation. Days 11-15: Build a static portfolio site and deploy it to GitHub Pages. Days 16-20: JavaScript forms, local storage, and APIs. Days 21-25: Node.js and Express basics. Days 26-30: Connect a simple database, add authentication, and deploy your full-stack app. The key is consistency — 2 hours every day beats 14 hours on weekends. Show up daily, build something real, and don't wait until you feel ready.`,
    author: 'Dr. Ahmed Shehab',
    authorRole: 'Full-Stack Architect',
    /* صورة مدرس */
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    date: '2024-11-10',
    category: 'Web Development',
    readTime: '6 min',
    /* صورة طالب يتعلم على لابتوب */
    image: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=800&auto=format&fit=crop',
    scheduleNote: '📅 Modern JavaScript — Live coding session every Tuesday 9 PM. Join via the student portal.',
    comments: [
      { id: 1, author: 'Hana W.',  text: 'This is the most realistic 30-day plan I have ever seen. Starting today!', date: '2024-11-11', avatar: '👩‍💻' },
      { id: 2, author: 'Tarek M.', text: 'I tried a similar plan and it actually worked. Consistency is everything.', date: '2024-11-12', avatar: '🧑‍💻' },
      { id: 3, author: 'Aisha B.', text: 'What tools/editors do you recommend for beginners?', date: '2024-11-13', avatar: '👩' },
      { id: 4, author: 'Dr. Ahmed Shehab', text: 'VS Code is the industry standard and it\'s free. Start there!', date: '2024-11-13', avatar: '👨‍🏫' },
      { id: 5, author: 'Omar Z.', text: 'Seeing your site live on Day 11 is so motivating!', date: '2024-11-14', avatar: '🧑' }
    ]
  },

  {
    id: 5,
    title: 'Why Arabic Developers Are the Next Big Thing in Tech',
    excerpt: 'The Arabic-speaking tech community is growing at an unprecedented rate. Here is why global companies are paying attention.',
    content: `The Arab world has over 400 million people, a young population with a median age of 22, and rapidly growing internet penetration. Yet, less than 3% of online content is in Arabic. This gap is a massive opportunity. Arabic-speaking developers who can build for local markets — understanding cultural nuances, right-to-left design, and local payment systems — are uniquely positioned. Companies like Careem, Souq (Amazon), and Talabat have proven that tech businesses built for Arab audiences can reach billion-dollar valuations. The next wave of Arabic tech founders is being built right now — in bedrooms and coffee shops across the Middle East.`,
    author: 'Dr. Ahmed Shehab',
    authorRole: 'Founder, Shehab Academy',
    /* صورة مدرس */
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    date: '2024-11-02',
    category: 'Career',
    readTime: '5 min',
    /* صورة مجموعة طلاب عرب يتعاونون */
    image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=800&auto=format&fit=crop',
    scheduleNote: '📅 Free webinar: "Tech Career in the Arab World" — Dec 15, 8 PM. Register for free in the contact page.',
    comments: [
      { id: 1, author: 'Khalid F.', text: 'This is exactly the kind of content we need. So inspiring!', date: '2024-11-03', avatar: '🧑' },
      { id: 2, author: 'Dina R.',   text: 'As an Arabic developer working at a global company — everything here is true.', date: '2024-11-04', avatar: '👩' },
      { id: 3, author: 'Sami L.',   text: 'The RTL design point is so underrated. Most frameworks still treat it as an afterthought.', date: '2024-11-05', avatar: '🧑‍💻' }
    ]
  }
];
