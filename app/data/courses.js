export const courses = [
  {
    id: 'professional',
    slug: 'professional',
    title: 'Professional Course in Baking & Pastry',
    shortTitle: 'Professional Diploma',
    duration: '6 Months',
    hours: '800+ Hours',
    schedule: 'Full-Time, Mon–Fri',
    intake: 'Every 6 Months',
    maxStudents: 10,
    certification: 'Diploma — SBPT + CTEVT Affiliated',
    level: 'Comprehensive',
    featured: true,
    tagline: 'Your gateway to becoming a world-class pastry chef',
    description: 'The 6-month Professional Course in Baking & Pastry is a full-time, comprehensive, hands-on program suitable for those who want to become Professional Bakery/Pastry Chefs in Star Hotels, Bakery/Pastry Shops, or aspiring Entrepreneurs who wish to start their own business.',
    highlights: [
      'Comprehensive hands-on training from A to Z',
      'Individual workstation for each student',
      'Maximum 10 students per batch for personal attention',
      'Classic and modern French techniques',
      '3-month internship opportunity upon completion',
      'Learn doughs, creams, fillings, icings, and advanced techniques'
    ],
    eligibility: 'No previous experience needed. Anyone above 16 years of age with a passion for Baking & Pastry is eligible. No age bar — anyone can join!',
    internship: 'The training can be followed by a 3-month internship (for students who demonstrate a high level of motivation and competency based on grades, attendance and overall performance) with a pastry shop, restaurant or hotel.',
    curriculum: [
      { module: 'Foundation Baking', topics: ['Basic doughs', 'Bread fundamentals', 'Pastry bases', 'Ingredient science'] },
      { module: 'French Pastry Techniques', topics: ['Choux pastry', 'Puff pastry', 'Tarts & pies', 'Laminated doughs'] },
      { module: 'Cake Arts', topics: ['Sponge cakes', 'Layer cakes', 'Frosting & decoration', 'Modern cake design'] },
      { module: 'Chocolate & Confectionery', topics: ['Tempering', 'Ganache', 'Pralines', 'Showpieces'] },
      { module: 'Artisan Breads', topics: ['Sourdough', 'Ciabatta', 'Baguettes', 'Specialty breads'] },
      { module: 'Advanced Techniques', topics: ['Plated desserts', 'Sugar work', 'Entremet', 'Buffet presentation'] }
    ],
    image: '/images/course-professional.jpg',
    icon: '👨‍🍳'
  },
  {
    id: 'three-months',
    slug: 'three-months',
    title: '3 Months Course in Baking & Pastry',
    shortTitle: '3-Month Certificate',
    duration: '3 Months',
    hours: '390 Hours',
    schedule: 'Full-Time, Mon–Fri',
    intake: 'Every 3 Months',
    maxStudents: 10,
    certification: 'Certificate — SBPT',
    level: 'Intermediate',
    featured: true,
    tagline: 'Accelerate your baking career in just three months',
    description: 'Specially designed for bakers, learners, housewives who wish to start up business, bakery/pastry lovers, graduates from any stream, and career switchers. The course runs for 3 months and teaches essential skills in baking and pastry arts.',
    highlights: [
      'Designed for entrepreneurs and career switchers',
      'Professional labs with individual workstations',
      'Groups of 10 participants maximum',
      'Learn recipes from A to Z',
      'Graduate buffet presentation',
      'Certificate upon completion'
    ],
    eligibility: 'Open to all — bakers, learners, housewives, graduates from any stream, and career switchers. No prior experience required.',
    internship: null,
    curriculum: [
      { module: 'Baking Essentials', topics: ['Basic breads', 'Cookies & biscuits', 'Quick breads', 'Muffins'] },
      { module: 'Pastry Fundamentals', topics: ['Shortcrust', 'Choux', 'Puff pastry', 'Tarts'] },
      { module: 'Cake Making', topics: ['Sponge techniques', 'Buttercream', 'Basic decoration', 'Cupcakes'] },
      { module: 'Entrepreneurship', topics: ['Recipe costing', 'Menu planning', 'Business basics', 'Presentation'] }
    ],
    image: '/images/course-three-months.jpg',
    icon: '🎂'
  },
  {
    id: 'six-weeks',
    slug: 'six-weeks',
    title: '6 Weeks Intensive Program — Entrepreneurship',
    shortTitle: '6-Week Intensive',
    duration: '6 Weeks',
    hours: '180+ Hours',
    schedule: 'Mon–Fri',
    intake: 'Every Month',
    maxStudents: 10,
    certification: 'Certificate — SBPT',
    level: 'Intensive',
    featured: true,
    tagline: 'Fast-track your entrepreneurial baking dreams',
    description: 'Specially designed for Entrepreneurs who wish to start up business, Bakery/Pastry lovers, Graduates from any stream, and Career Switchers. An intensive program focused on giving you the skills to launch your own bakery business.',
    highlights: [
      'Entrepreneurship-focused curriculum',
      'Monthly intake — start anytime',
      'Professional Bakery/Pastry labs',
      'Individual workstations',
      'Optional 3-month internship available',
      'Learn doughs, creams, fillings, icings and more'
    ],
    eligibility: 'Open to entrepreneurs, graduates, career switchers, and baking enthusiasts. No prior experience required.',
    internship: 'The training can be followed by a 3-month internship for students who demonstrate high motivation and competency.',
    curriculum: [
      { module: 'Core Baking', topics: ['Breads', 'Pastries', 'Cakes', 'Cookies'] },
      { module: 'Business Skills', topics: ['Recipe costing', 'Pricing', 'Menu design', 'Marketing basics'] },
      { module: 'Hands-on Production', topics: ['Batch production', 'Quality control', 'Packaging', 'Display'] }
    ],
    image: '/images/course-six-weeks.jpg',
    icon: '🚀'
  },
  {
    id: 'weekend',
    slug: 'weekend',
    title: "Part-Time Program — 6 Weekend Sessions",
    shortTitle: 'Weekend Program',
    duration: '6 Weekends',
    hours: '48 Hours',
    schedule: 'Saturday & Sunday',
    intake: 'Every Saturday & Sunday',
    maxStudents: 10,
    certification: 'Certificate — SBPT',
    level: 'Beginner',
    featured: false,
    tagline: 'Perfect your craft on weekends without quitting your day job',
    description: 'Our part-time program offers a hands-on experience under the supervision of our in-house Bakery/Pastry Chefs. Programs are very detailed and advanced using only the best ingredients and state-of-the-art kitchens. This program will help you become a better home baker and is a stepping stone for those considering a career switch.',
    highlights: [
      'Perfect for working professionals',
      'Weekend-only schedule',
      'Hands-on with expert chefs',
      'Best ingredients and equipment',
      'Great for home bakers',
      'Eggless baking options available'
    ],
    eligibility: 'Anyone with a passion for baking. Perfect for working professionals and home bakers.',
    internship: null,
    curriculum: [
      { module: 'Weekend Baking', topics: ['Artisan breads', 'Pastries', 'Cakes', 'Cookies & treats'] },
      { module: 'Home Baker Skills', topics: ['Equipment basics', 'Ingredient selection', 'Time management', 'Presentation'] }
    ],
    image: '/images/course-weekend.jpg',
    icon: '🥐'
  },
  {
    id: 'bread-making',
    slug: 'bread-making',
    title: 'Artisan Bread Making Program',
    shortTitle: 'Artisan Bread',
    duration: '1 Week',
    hours: '36 Hours',
    schedule: '6 hours/day, Mon–Sat',
    intake: 'Every Week (Sunday)',
    maxStudents: 10,
    certification: 'Certificate — SBPT',
    level: 'Specialized',
    featured: false,
    tagline: 'Master the ancient art of artisan bread making',
    description: 'Our Artisan Bread Making Program is a comprehensive, 1-week course custom-designed to meet the needs of students wishing to specialize in the venerable art of bread baking. For 6 hours a day, 6 days a week, this unique, intensive course covers everything from basic doughs to advanced sourdough techniques.',
    highlights: [
      '90% practical, 10% theory',
      '6 hours daily, 6 days intensive',
      'Specialized in artisan bread techniques',
      'Sourdough and fermentation mastery',
      'Weekly intake — start any Sunday',
      'Individual workstation'
    ],
    eligibility: 'Open to all bread enthusiasts, aspiring bakers, and professionals looking to specialize.',
    internship: null,
    curriculum: [
      { module: 'Artisan Bread Mastery', topics: ['Sourdough starters', 'Fermentation science', 'Shaping techniques', 'Baguettes', 'Ciabatta', 'Focaccia', 'Specialty breads'] }
    ],
    image: '/images/course-bread.jpg',
    icon: '🍞'
  },
  {
    id: 'chocolatier',
    slug: 'chocolatier',
    title: 'Artisan Professional Chocolatier Program',
    shortTitle: 'Chocolatier',
    duration: '1 Week',
    hours: '36 Hours',
    schedule: '6 hours/day, Mon–Sat',
    intake: 'Every Week (Sunday)',
    maxStudents: 10,
    certification: 'Certificate — SBPT',
    level: 'Specialized',
    featured: false,
    tagline: 'Craft chocolate like a true artisan',
    description: 'Specially designed for Entrepreneurs who wish to start up business, Chocolate lovers, Graduates from any stream, and Career switchers. Work in SBPT Professional labs in groups of 10 participants maximum, where each student has their own workstation and prepares chocolate creations from A to Z.',
    highlights: [
      '90% practical, 10% theory',
      'Tempering and molding mastery',
      'Ganache and truffle making',
      'Chocolate showpiece techniques',
      'Business-oriented approach',
      'Weekly intake available'
    ],
    eligibility: 'Open to chocolate lovers, entrepreneurs, graduates, and career switchers. No prior experience required.',
    internship: null,
    curriculum: [
      { module: 'Chocolate Mastery', topics: ['Tempering techniques', 'Truffle making', 'Ganache varieties', 'Molding & enrobing', 'Pralines', 'Chocolate showpieces'] }
    ],
    image: '/images/course-chocolatier.jpg',
    icon: '🍫'
  }
];

export const courseComparison = {
  headers: ['Program', 'Duration', 'Schedule', 'Level', 'Certification'],
  rows: courses.map(c => ({
    id: c.id,
    slug: c.slug,
    values: [c.shortTitle, c.duration, c.schedule, c.level, c.certification]
  }))
};
