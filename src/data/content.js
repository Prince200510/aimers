import shivaPhoto from '../assets/student_result/1.png';

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/results', label: 'Results' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/scholarship', label: 'Scholarship' },
  { href: '/contact', label: 'Contact' },
  { href: '/enroll', label: 'Enroll' }
];

export const stats = [
  { label: 'NEET & JEE selections', value: '1200+' },
  { label: 'Top 100 AIR in 3 years', value: '28' },
  { label: 'Average improvement', value: '38%' },
  { label: 'Parent satisfaction', value: '98%' }
];

export const courses = [
  {
    id: 'jee',
    title: 'JEE Main & Advanced',
    overview: 'Rank-focused program aligned to advanced problem solving and speed accuracy.',
    features: ['Advanced problem labs', 'Concept-to-application bridges', 'Exam temperament training'],
    curriculum: ['Physics Olympiad style drills', 'Chemistry depth blocks', 'Mathematics multi-level sheets'],
    batches: ['Mainstream Ranker', 'Weekend Precision'],
    sessions: ['Doubt pit-stops every day', 'Faculty review boards'],
    tests: ['Full-length CBT simulations', 'Advanced pattern test series'],
    material: ['Pattern-mapped sheets', 'Advanced archives and solutions'],
    brochure: '#'
  },
  {
    id: 'mht-cet',
    title: 'MHT-CET',
    overview: 'Speed-accuracy sprint program aligned to MHT-CET with daily mixed practice.',
    features: ['Speed drills and PYQs', 'CBT mocks mapped to CET pattern', 'Chem/Math/Physics crunch sheets'],
    curriculum: ['Maths speed sets', 'Physics rapid concepts', 'Chemistry sprint modules'],
    batches: ['Early morning Sprint', 'Evening Precision'],
    sessions: ['Doubt desk daily', '1:1 faculty review'],
    tests: ['Weekly CET mocks', 'Sectional speed tests'],
    material: ['Pattern-aligned sheets', 'Flash revision decks'],
    brochure: '#'
  },
  {
    id: 'neet',
    title: 'NEET Achievers Program',
    overview: 'Comprehensive NEET preparation with integrated test and doubt ecosystems.',
    features: ['NCERT-first pedagogy', 'AI-driven test analytics', 'Rapid revision drills'],
    curriculum: ['Botany + Zoology mastery', 'Physical, Organic, Inorganic Chemistry', 'Conceptual Physics with experimentation'],
    batches: ['Weekday Accelerate', 'Weekend Elite'],
    sessions: ['Daily doubt clinics', '1:1 faculty connects'],
    tests: ['Fortnightly grand tests', 'Micro-assessments every week'],
    material: ['Hybrid digital + printed modules', 'Topic-wise flash guides'],
    brochure: '#'
  },
  {
    id: 'foundation',
    title: 'Foundation (8th–10th)',
    overview: 'Strong fundamentals for Olympiads, NTSE, and early JEE/NEET advantage.',
    features: ['STEM labs and projects', 'Concept clarity sessions', 'Olympiad readiness'],
    curriculum: ['Mathematics depth practice', 'Integrated Science with demos', 'Aptitude and logical reasoning'],
    batches: ['After-school Prime', 'Weekend Explorer'],
    sessions: ['Evening doubt room', 'Parent connect reviews'],
    tests: ['Unit tests with analytics', 'Quarterly cumulative reviews'],
    material: ['Illustrated concept books', 'Practice journals and drills'],
    brochure: '#'
  },
];

export const faculty = [
  { name: 'Dr. Ananya Rao', role: 'Biology Head | Ex-AIIMS', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80' },
  { name: 'Rohan Iyer', role: 'Physics Specialist | Ex-IITB', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80' },
  { name: 'Samar Kapoor', role: 'Chemistry Specialist | Ex-NIT', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80' },
  { name: 'Meera Sethi', role: 'Mathematics Coach | M.Sc', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80' }
];

export const testimonials = [
  {
    name: 'Aarav Sharma',
    role: 'AIR 56, JEE Advanced',
    quote: 'Structured tests, rapid feedback, and faculty calls kept me on track. Aimers feels like a performance lab.',
    highlight: 'Rank Focused'
  },
  {
    name: 'Tanya Mehta',
    role: '680/720, NEET 2024',
    quote: 'Doubt clinics and concise theory decks made revision stress-free. Faculty were always reachable.',
    highlight: 'Faculty Access'
  },
  {
    name: 'Devansh Nair',
    role: 'Class 10 Foundation',
    quote: 'Concept-first teaching and projects made science exciting. Analytics showed me exactly where to improve.',
    highlight: 'Clarity + Analytics'
  }
];

export const gallery = [
  { category: 'Office Space', url: '/show1.jpg' },
  { category: 'Office Space', url: '/show2.jpg' },
  { category: 'Office Space', url: '/show3.jpg' },
  { category: 'Classroom', url: '/show4.jpg' },
  { category: 'Classroom', url: '/show5.jpg' },
  { category: 'Uniform', url: '/show6.jpg' },
];

export const results = [
  { year: '2024', title: 'Top 50 AIR', detail: '12 students', value: '12' },
  { year: '2024', title: 'Top 500 AIR', detail: '86 students', value: '86' },
  { year: '2023', title: 'Top 100 AIR', detail: '9 students', value: '9' },
  { year: '2023', title: 'Top 1000 AIR', detail: '140 students', value: '140' }
];

export const toppers = [
  { name: 'Shiva pandey', rank: 'AIR 285', score: 'JEE Advanced', photo: shivaPhoto },
  { name: 'Tanuj Kumar', rank: 'AIR 289', score: 'JEE Advanced', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Arun Kumar', rank: 'AIR 925', score: 'JEE Advanced', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Harshit Deora', rank: 'AIR 5665', score: 'JEE Advanced', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Arun Kumar', rank: '99.82 %ILE', score: 'JEE Main', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Tanuj Kumar', rank: '99.72 %ILE', score: 'JEE Main', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Chetan Kumar', rank: '99.70 %ILE', score: 'JEE Main', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Anish Yadav', rank: '99.62 %ILE', score: 'JEE Main', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Shiva Pandey', rank: '99.42 %ILE', score: 'JEE Main', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Karan Singh', rank: '99.17 %ILE', score: 'JEE Main', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Nikhil Yadav', rank: '99.10 %ILE', score: 'JEE Main', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Anurag Dhakar', rank: '99.05 %ILE', score: 'JEE Main', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Rohit Pawar', rank: '98.71 %ILE', score: 'MHT-CET', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Sahil Rathod', rank: 'MBBS', score: 'NEET', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Riya Mishra', rank: 'MBBS', score: 'NEET', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },
  { name: 'Krisha Shah', rank: 'BDS', score: 'NEET', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80' },

];

export const advantages = [
  { title: 'Faculty Oversight', text: 'Dedicated faculty teams track every student\'s metrics weekly.' },
  { title: 'Precision Testing', text: 'CBT simulated labs mirror NEET and JEE patterns with analytics.' },
  { title: 'Concept Labs', text: 'STEM experiments, problem labs, and live demos across subjects.' },
  { title: 'Early Intervention', text: 'Risk flags and sprint plans issued the same day after each test.' },
  { title: 'Premium Infrastructure', text: 'Studio classrooms, digital boards, and library zones in Kandivali West.' },
  { title: 'Parent Communication', text: 'Transparent reports, monthly reviews, and instant counselor access.' },
  { title: 'Scholarships', text: 'Merit-based scholarships and achiever rewards across programs.' },
  { title: 'Wellness Support', text: 'Guided routines, mindfulness breaks, and schedule discipline.' }
];
