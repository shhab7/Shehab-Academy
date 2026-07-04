/* =====================================================
   SHEHAB ACADEMY — js/data/courses.js
   =====================================================
   📌 لإضافة كورس جديد: راجع docs/ADD_COURSE.txt
   ===================================================== */

const COURSES_DATA = [
  {
    id: 0,
    category: 'Programming',
    level: 'Beginner',
    title: 'Python Fundamentals',
    description: 'Learn Python from scratch and build real applications.',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?q=80&w=800&auto=format&fit=crop',
    instructor: 'Dr. Ahmed Shehab',
    rating: 4.9,
    students: 12400,
    hours: 24,
        outcomes: ["Write clean Python code", "Build real-world apps", "Understand OOP", "Work with files and APIs", "Deploy Python scripts"],
    requirements: ["No prior experience needed", "A computer with internet access", "Willingness to practice daily"],
    chapters: [
      {
        title: 'Introduction & Setup',
        duration: '12:34',
        videoUrl: 'https://www.youtube.com/watch?v=kqtD5dpn9C8',
        videoId: 'kqtD5dpn9C8',
        description: 'Getting started with Python — installation, first program, and environment setup.'
      },
      {
        title: 'Variables & Data Types',
        duration: '18:22',
        videoUrl: 'https://www.youtube.com/watch?v=Z1Yd7upQsXY',
        videoId: 'Z1Yd7upQsXY',
        description: 'Understanding variables, strings, numbers, booleans, and type conversion.'
      },
      {
        title: 'Conditions & Loops',
        duration: '22:15',
        videoUrl: 'https://www.youtube.com/watch?v=PqFKRqpHrjw',
        videoId: 'PqFKRqpHrjw',
        description: 'If/else statements, for loops, while loops, and control flow.'
      },
      {
        title: 'Functions & Modules',
        duration: '20:10',
        videoUrl: 'https://www.youtube.com/watch?v=u-OmVr_fT4s',
        videoId: 'u-OmVr_fT4s',
        description: 'Defining functions, parameters, return values, and importing modules.'
      },
      {
        title: 'Object-Oriented Programming',
        duration: '30:45',
        videoUrl: 'https://www.youtube.com/watch?v=JeznW_7DlB0',
        videoId: 'JeznW_7DlB0',
        description: 'Classes, objects, inheritance, and OOP principles in Python.'
      }
    ]
  },
  {
    id: 1,
    category: 'Web Development',
    level: 'Beginner',
    title: 'Modern JavaScript',
    description: 'Master DOM, events, animations, and modern UI interactions.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    instructor: 'Dr. Ahmed Shehab',
    rating: 4.8,
    students: 9800,
    hours: 28,
        outcomes: ["Control the DOM", "Build interactive UIs", "Handle events", "Fetch data from APIs", "Build a complete web app"],
    requirements: ["Basic HTML & CSS knowledge", "No JS experience needed", "A modern browser"],
    chapters: [
      {
        title: 'JavaScript Basics',
        duration: '15:30',
        videoUrl: 'https://www.youtube.com/watch?v=W6NZfCO5SIk',
        videoId: 'W6NZfCO5SIk',
        description: 'Variables, data types, operators, and the fundamentals of JS.'
      },
      {
        title: 'DOM Manipulation',
        duration: '19:44',
        videoUrl: 'https://www.youtube.com/watch?v=0ik6X4DJKCc',
        videoId: '0ik6X4DJKCc',
        description: 'Selecting elements, modifying content, and changing styles dynamically.'
      },
      {
        title: 'Events & Listeners',
        duration: '17:22',
        videoUrl: 'https://www.youtube.com/watch?v=XF1_MlZ5l6M',
        videoId: 'XF1_MlZ5l6M',
        description: 'Click events, keyboard events, form events, and event delegation.'
      },
      {
        title: 'Fetch API & AJAX',
        duration: '24:08',
        videoUrl: 'https://www.youtube.com/watch?v=cuEtnrL9-H0',
        videoId: 'cuEtnrL9-H0',
        description: 'Making HTTP requests, handling responses, and working with JSON data.'
      }
    ]
  },
  {
    id: 2,
    category: 'AI',
    level: 'Intermediate',
    title: 'Artificial Intelligence Basics',
    description: 'Understand machine learning, neural networks, and AI systems.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop',
    instructor: 'Dr. Sara Khalil',
    rating: 4.9,
    students: 7600,
    hours: 40,
        outcomes: ["Understand ML algorithms", "Build neural networks", "Train and evaluate models", "Work with real datasets", "Deploy AI models"],
    requirements: ["Python programming experience", "Basic statistics knowledge", "Curiosity and patience"],
    chapters: [
      {
        title: 'What is AI?',
        duration: '20:00',
        videoUrl: 'https://www.youtube.com/watch?v=ad79nYk2keg',
        videoId: 'ad79nYk2keg',
        description: 'Introduction to artificial intelligence, its history, and real-world applications.'
      },
      {
        title: 'Machine Learning Fundamentals',
        duration: '25:30',
        videoUrl: 'https://www.youtube.com/watch?v=ukzFI9rgwfU',
        videoId: 'ukzFI9rgwfU',
        description: 'Supervised learning, unsupervised learning, and the ML workflow.'
      },
      {
        title: 'Neural Networks',
        duration: '32:15',
        videoUrl: 'https://www.youtube.com/watch?v=aircAruvnKk',
        videoId: 'aircAruvnKk',
        description: 'How neural networks work, layers, activation functions, and backpropagation.'
      }
    ]
  },
  {
    id: 3,
    category: 'Cyber Security',
    level: 'Advanced',
    title: 'Cyber Security & Ethical Hacking',
    description: 'Learn penetration testing, ethical hacking, and digital protection.',
    image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=800&auto=format&fit=crop',
    instructor: 'Omar Farouk',
    rating: 4.7,
    students: 6200,
    hours: 32,
        outcomes: ["Perform penetration tests", "Discover vulnerabilities", "Secure web applications", "Use Kali Linux tools", "Prepare for CEH certification"],
    requirements: ["Basic networking knowledge", "Linux familiarity", "Ethical mindset"],
    chapters: [
      {
        title: 'Intro to Cyber Security',
        duration: '18:10',
        videoUrl: 'https://www.youtube.com/watch?v=inWWhr5tnEA',
        videoId: 'inWWhr5tnEA',
        description: 'Overview of cybersecurity concepts, threats, and the security mindset.'
      },
      {
        title: 'Networking Fundamentals',
        duration: '22:40',
        videoUrl: 'https://www.youtube.com/watch?v=qiQR5rTSshw',
        videoId: 'qiQR5rTSshw',
        description: 'TCP/IP, DNS, HTTP, firewalls, and how networks communicate.'
      },
      {
        title: 'Kali Linux Basics',
        duration: '28:55',
        videoUrl: 'https://www.youtube.com/watch?v=U1w4T03B30I',
        videoId: 'U1w4T03B30I',
        description: 'Setting up Kali Linux, essential tools, and terminal fundamentals.'
      }
    ]
  }
];
