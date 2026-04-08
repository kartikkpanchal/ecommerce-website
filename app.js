const STORE_PRODUCTS = [
  {
    id: "calc-pro",
    name: "CalcPro Scientific Calculator",
    category: "Gadgets",
    price: 799,
    originalPrice: 999,
    rating: 4.8,
    reviewsCount: 124,
    tags: ["Top Rated", "Best for Students"],
    label: "20% OFF",
    shortDescription: "Exam-friendly scientific calculator with quick-shift keys and clear display.",
    description: "Built for engineering, science, and MCA students, this calculator handles formulas, statistics, and matrices with a comfortable keypad layout and low-power display.",
    image: "assets/student/calculator.svg",
    features: ["240 functions", "Dual power mode", "Fast response keys"],
    reviewBlurb: [
      { name: "Arjun", rating: 5, text: "Perfect for semester exams and very easy to use." },
      { name: "Neha", rating: 4, text: "Looks premium and the display is super clear." }
    ],
    type: "main"
  },
  {
    id: "dsa-notes",
    name: "Handwritten DSA Notes Bundle",
    category: "Notes",
    price: 249,
    originalPrice: 349,
    rating: 4.9,
    reviewsCount: 208,
    tags: ["Budget Pick"],
    label: "Top Rated",
    shortDescription: "Concise handwritten notes covering arrays, trees, graphs, and dynamic programming.",
    description: "A student-friendly bundle of neatly structured DSA notes with revision tricks, common interview questions, and unit-wise summaries.",
    image: "assets/student/notes.svg",
    features: ["Unit-wise summaries", "Revision diagrams", "Interview topics"],
    reviewBlurb: [
      { name: "Kritika", rating: 5, text: "Saved me before internals. The shortcuts are actually useful." },
      { name: "Aman", rating: 5, text: "Readable, compact, and worth every rupee." }
    ],
    type: "main"
  },
  {
    id: "os-book",
    name: "Operating Systems Quick Revision Book",
    category: "Books",
    price: 459,
    originalPrice: 599,
    rating: 4.7,
    reviewsCount: 91,
    tags: ["Budget Pick", "Best for Students"],
    label: "20% OFF",
    shortDescription: "Compact revision book for processes, scheduling, deadlocks, and memory management.",
    description: "This lightweight book is tailored for fast revisions before exams, with crisp examples and previous-year question patterns.",
    image: "assets/student/book.svg",
    features: ["Exam pattern aligned", "Previous-year questions", "Simple explanations"],
    reviewBlurb: [
      { name: "Sana", rating: 5, text: "My go-to resource for last-minute OS prep." },
      { name: "Vikram", rating: 4, text: "Short and practical. Good for college exams." }
    ],
    type: "main"
  },
  {
    id: "lamp",
    name: "Foldable Study Lamp",
    category: "Hostel Items",
    price: 699,
    originalPrice: 899,
    rating: 4.6,
    reviewsCount: 74,
    tags: ["Best for Students"],
    label: "20% OFF",
    shortDescription: "USB rechargeable desk lamp with three brightness modes for late-night study sessions.",
    description: "A compact hostel desk companion with soft eye-care lighting, foldable hinge, and long battery backup.",
    image: "assets/student/lamp.svg",
    features: ["Three light modes", "Rechargeable battery", "Foldable design"],
    reviewBlurb: [
      { name: "Riya", rating: 5, text: "Very useful in hostel rooms where the main light is too harsh." },
      { name: "Manoj", rating: 4, text: "Battery life is solid and it looks clean on the desk." }
    ],
    type: "main"
  },
  {
    id: "backpack",
    name: "Campus Utility Backpack",
    category: "Accessories",
    price: 999,
    originalPrice: 1299,
    rating: 4.8,
    reviewsCount: 147,
    tags: ["Top Rated"],
    label: "Top Rated",
    shortDescription: "Water-resistant backpack with laptop sleeve, bottle pocket, and roomy organizer.",
    description: "Designed for daily campus commute with balanced weight distribution, durable zips, and clean startup-style aesthetics.",
    image: "assets/student/backpack.svg",
    features: ["Laptop sleeve", "Water-resistant", "Lightweight build"],
    reviewBlurb: [
      { name: "Harsh", rating: 5, text: "Looks way more expensive than it is." },
      { name: "Megha", rating: 4, text: "Comfortable straps and enough room for books plus lunch." }
    ],
    type: "main"
  },
  {
    id: "powerbank",
    name: "Pocket Power Bank 10000mAh",
    category: "Gadgets",
    price: 899,
    originalPrice: 1199,
    rating: 4.5,
    reviewsCount: 64,
    tags: ["Budget Pick"],
    label: "20% OFF",
    shortDescription: "Compact fast-charging power bank for long campus days and travel.",
    description: "Keep your phone, earbuds, and tablet charged through classes, labs, and travel with dual-output support.",
    image: "assets/student/device.svg",
    features: ["Dual output", "Fast charging", "Travel friendly"],
    reviewBlurb: [
      { name: "Pooja", rating: 4, text: "Small enough to fit in a side pocket and still powerful." },
      { name: "Rohit", rating: 5, text: "Very reliable during college fest days." }
    ],
    type: "main"
  },
  {
    id: "math-notes",
    name: "Discrete Mathematics Notes",
    category: "Notes",
    price: 199,
    originalPrice: 299,
    rating: 4.7,
    reviewsCount: 116,
    tags: ["Budget Pick"],
    label: "Top Rated",
    shortDescription: "Shortcut-focused notes for logic, sets, relations, graphs, and combinatorics.",
    description: "Structured for fast learning with solved examples, theorem summaries, and quick revision boxes for semester preparation.",
    image: "assets/student/notes.svg",
    features: ["Solved examples", "Theorem summaries", "Quick revision boxes"],
    reviewBlurb: [
      { name: "Komal", rating: 5, text: "Clean explanations and really helpful examples." },
      { name: "Yash", rating: 4, text: "Very useful when lectures move too fast." }
    ],
    type: "main"
  },
  {
    id: "storage-box",
    name: "Hostel Storage Organizer Box",
    category: "Hostel Items",
    price: 349,
    originalPrice: 499,
    rating: 4.4,
    reviewsCount: 52,
    tags: ["Best for Students"],
    label: "20% OFF",
    shortDescription: "Foldable organizer box for stationery, chargers, cosmetics, or pantry items.",
    description: "A tidy, stackable storage option that keeps compact hostel rooms clutter-free while looking neat on open shelves.",
    image: "assets/student/storage.svg",
    features: ["Foldable", "Stackable", "Multi-purpose"],
    reviewBlurb: [
      { name: "Isha", rating: 4, text: "Keeps my room much cleaner without taking extra space." },
      { name: "Dev", rating: 4, text: "Simple and genuinely useful for hostel life." }
    ],
    type: "main"
  },
  {
    id: "dbms-book",
    name: "DBMS Exam Master Book",
    category: "Books",
    price: 499,
    originalPrice: 649,
    rating: 4.8,
    reviewsCount: 102,
    tags: ["Top Rated", "Best for Students"],
    label: "23% OFF",
    shortDescription: "Compact database management book covering ER models, normalization, SQL, and transactions.",
    description: "Designed for semester preparation with concise explanations, solved examples, and quick revision chapters for MCA and B.Tech students.",
    image: "assets/student/book.svg",
    features: ["SQL practice", "Exam-focused units", "Revision friendly"],
    reviewBlurb: [
      { name: "Lakshmi", rating: 5, text: "Very helpful before DBMS viva and theory exams." },
      { name: "Mohit", rating: 4, text: "Simple language and strong question coverage." }
    ],
    type: "main"
  },
  {
    id: "java-notes",
    name: "Java Programming Notes Pack",
    category: "Notes",
    price: 279,
    originalPrice: 399,
    rating: 4.6,
    reviewsCount: 134,
    tags: ["Budget Pick"],
    label: "Top Rated",
    shortDescription: "Unit-wise Java notes with OOP concepts, exception handling, JDBC, and collections.",
    description: "A clean handwritten-style notes pack for quick revision, practical record support, and interview basics.",
    image: "assets/student/notes.svg",
    features: ["OOP summary", "Collections overview", "Interview basics"],
    reviewBlurb: [
      { name: "Aarti", rating: 5, text: "Great for quick revision and lab preparation." },
      { name: "Pranav", rating: 4, text: "Concise and easy to follow." }
    ],
    type: "main"
  },
  {
    id: "laptop-stand",
    name: "Adjustable Laptop Stand",
    category: "Accessories",
    price: 749,
    originalPrice: 999,
    rating: 4.7,
    reviewsCount: 87,
    tags: ["Best for Students"],
    label: "25% OFF",
    shortDescription: "Foldable metal stand for laptops and tablets with ergonomic viewing height.",
    description: "Ideal for long coding sessions, online classes, and assignment work with a stable and compact foldable build.",
    image: "assets/student/accessories.svg",
    features: ["Foldable build", "Ergonomic angle", "Metal frame"],
    reviewBlurb: [
      { name: "Nisha", rating: 5, text: "Makes long laptop sessions much more comfortable." },
      { name: "Karthik", rating: 4, text: "Sturdy and easy to carry in my bag." }
    ],
    type: "main"
  },
  {
    id: "whiteboard",
    name: "Mini Revision Whiteboard",
    category: "Hostel Items",
    price: 399,
    originalPrice: 549,
    rating: 4.5,
    reviewsCount: 61,
    tags: ["Budget Pick"],
    label: "20% OFF",
    shortDescription: "Portable whiteboard with marker and eraser for daily goals, formulas, and revision lists.",
    description: "A useful hostel desk tool for planning study targets, writing formulas, and keeping important reminders visible.",
    image: "assets/student/accessories.svg",
    features: ["Portable size", "Marker included", "Easy wall placement"],
    reviewBlurb: [
      { name: "Sakshi", rating: 5, text: "Very useful for to-do lists and formula practice." },
      { name: "Jatin", rating: 4, text: "Small, neat, and practical for hostel use." }
    ],
    type: "main"
  },
  {
    id: "sticky-notes-set",
    name: "Study Sticky Notes Set",
    category: "Accessories",
    price: 149,
    originalPrice: 229,
    rating: 4.4,
    reviewsCount: 78,
    tags: ["Budget Pick"],
    label: "35% OFF",
    shortDescription: "Color-coded sticky notes for bookmarks, revision labels, and quick reminders.",
    description: "A budget-friendly stationery add-on for organizing books, notes, assignments, and exam checklists.",
    image: "assets/student/accessories.svg",
    features: ["Multiple colors", "Easy page marking", "Useful for revision"],
    reviewBlurb: [
      { name: "Rupali", rating: 4, text: "Very helpful for marking important topics." },
      { name: "Ajay", rating: 4, text: "Affordable and useful for daily study." }
    ],
    type: "main"
  },
  {
    id: "desk-fan",
    name: "USB Desk Fan",
    category: "Hostel Items",
    price: 599,
    originalPrice: 799,
    rating: 4.5,
    reviewsCount: 55,
    tags: ["Best for Students"],
    label: "25% OFF",
    shortDescription: "Compact USB desk fan with quiet airflow for study tables and hostel rooms.",
    description: "A simple comfort upgrade for hostel life, especially during warm nights and long study hours.",
    image: "assets/student/fan.svg",
    features: ["USB powered", "Quiet airflow", "Compact design"],
    reviewBlurb: [
      { name: "Irfan", rating: 5, text: "Perfect size for my hostel table and surprisingly quiet." },
      { name: "Shreya", rating: 4, text: "Useful during summer study sessions." }
    ],
    type: "main"
  },
  {
    id: "pen-drive",
    name: "Campus Pen Drive 64GB",
    category: "Gadgets",
    price: 549,
    originalPrice: 749,
    rating: 4.6,
    reviewsCount: 69,
    tags: ["Budget Pick"],
    label: "27% OFF",
    shortDescription: "Portable 64GB pen drive for project files, notes, backups, and presentations.",
    description: "A dependable storage device for college labs, assignment backups, and moving large files between systems.",
    image: "assets/student/device.svg",
    features: ["64GB storage", "Portable design", "Fast file transfer"],
    reviewBlurb: [
      { name: "Yamini", rating: 5, text: "Very useful for project presentations and backups." },
      { name: "Gaurav", rating: 4, text: "Good storage and simple to carry." }
    ],
    type: "main"
  },
  {
    id: "wireless-mouse",
    name: "Silent Click Wireless Mouse",
    category: "Gadgets",
    price: 699,
    originalPrice: 949,
    rating: 4.6,
    reviewsCount: 83,
    tags: ["Best for Students"],
    label: "26% OFF",
    shortDescription: "Compact wireless mouse for coding, classes, and library work with quiet buttons.",
    description: "A smooth and reliable wireless mouse designed for laptop users who need comfort, quiet clicks, and easy portability for college and hostel life.",
    image: "assets/student/device.svg",
    features: ["Quiet clicks", "Portable size", "Battery efficient"],
    reviewBlurb: [
      { name: "Tanya", rating: 5, text: "Very helpful for assignments and the clicks are pleasantly quiet." },
      { name: "Ritesh", rating: 4, text: "Easy to carry with my laptop and works well on desks." }
    ],
    type: "main"
  },
  {
    id: "insulated-bottle",
    name: "Insulated Study Bottle 1L",
    category: "Hostel Items",
    price: 499,
    originalPrice: 699,
    rating: 4.5,
    reviewsCount: 71,
    tags: ["Hostel Favorite"],
    label: "28% OFF",
    shortDescription: "Leak-proof insulated bottle for long classes, library hours, and hostel routines.",
    description: "A simple daily-use bottle that keeps water cool and fits easily into a backpack or study-table setup.",
    image: "assets/student/storage.svg",
    features: ["Leak-proof lid", "1 litre capacity", "Carry-friendly"],
    reviewBlurb: [
      { name: "Mona", rating: 5, text: "Very useful for long days on campus and feels sturdy." },
      { name: "Abhay", rating: 4, text: "Simple, clean, and easy to carry." }
    ],
    type: "main"
  },
  {
    id: "electric-kettle",
    name: "QuickBoil Electric Kettle",
    category: "Hostel Items",
    price: 1099,
    originalPrice: 1399,
    rating: 4.7,
    reviewsCount: 94,
    tags: ["Top Rated"],
    label: "21% OFF",
    shortDescription: "Fast electric kettle for tea, coffee, noodles, and quick hostel convenience.",
    description: "A practical hostel essential for busy students who want fast boiling for daily drinks and quick meals without leaving the room.",
    image: "assets/student/lamp.svg",
    features: ["Fast boil", "Auto cut-off", "Compact design"],
    reviewBlurb: [
      { name: "Nupur", rating: 5, text: "One of the most useful hostel items I bought this year." },
      { name: "Keshav", rating: 4, text: "Boils quickly and is very convenient during exams." }
    ],
    type: "main"
  },
  {
    id: "revision-file",
    name: "Exam Revision File Folder",
    category: "Accessories",
    price: 229,
    originalPrice: 329,
    rating: 4.4,
    reviewsCount: 58,
    tags: ["Budget Pick"],
    label: "30% OFF",
    shortDescription: "Document folder for notes, printouts, assignments, and viva sheets.",
    description: "Keeps important academic papers organized and protected, making it easier to carry revision material between hostel, classroom, and library.",
    image: "assets/student/accessories.svg",
    features: ["Multi-pocket layout", "Lightweight", "Assignment friendly"],
    reviewBlurb: [
      { name: "Pallak", rating: 4, text: "Good for keeping all my printouts in one place." },
      { name: "Naman", rating: 4, text: "Affordable and genuinely useful for exam season." }
    ],
    type: "main"
  },
  {
    id: "networking-book",
    name: "Computer Networks Crash Course",
    category: "Books",
    price: 529,
    originalPrice: 699,
    rating: 4.7,
    reviewsCount: 88,
    tags: ["Best for Students"],
    label: "24% OFF",
    shortDescription: "Easy-to-read networking guide for OSI model, routing, switching, and protocols.",
    description: "Built for semester prep and viva support with short explanations, diagrams, and commonly asked questions for students.",
    image: "assets/student/book.svg",
    features: ["Viva questions", "Short units", "Protocol summaries"],
    reviewBlurb: [
      { name: "Jaspreet", rating: 5, text: "Made networking much less confusing before exams." },
      { name: "Heena", rating: 4, text: "Short, clear, and very practical for revision." }
    ],
    type: "main"
  },
  {
    id: "compiler-notes",
    name: "Compiler Design Notes Pack",
    category: "Notes",
    price: 259,
    originalPrice: 369,
    rating: 4.6,
    reviewsCount: 67,
    tags: ["Budget Pick"],
    label: "Top Rated",
    shortDescription: "Compact notes on lexical analysis, parsing, syntax trees, and code generation.",
    description: "A smart notes pack for difficult theory topics, designed to make revision faster and cleaner before internals and finals.",
    image: "assets/student/notes.svg",
    features: ["Topic-wise breakdown", "Quick diagrams", "Exam revision ready"],
    reviewBlurb: [
      { name: "Vidhi", rating: 5, text: "Very helpful for understanding the key compiler topics quickly." },
      { name: "Sameer", rating: 4, text: "Nice summaries and good exam-focused flow." }
    ],
    type: "main"
  },
  {
    id: "data-structures-book",
    name: "Data Structures Visual Guide",
    category: "Books",
    price: 579,
    originalPrice: 749,
    rating: 4.8,
    reviewsCount: 104,
    tags: ["Top Rated"],
    label: "23% OFF",
    shortDescription: "Illustrated guide for arrays, linked lists, stacks, queues, trees, and graphs.",
    description: "A visual-first book designed for students who want conceptual clarity and quick revision support before labs and theory exams.",
    image: "assets/student/book.svg",
    features: ["Visual examples", "Lab-friendly topics", "Interview basics"],
    reviewBlurb: [
      { name: "Ragini", rating: 5, text: "The diagrams make difficult topics much easier to revise." },
      { name: "Parag", rating: 4, text: "Very good for both theory and coding preparation." },
      { name: "Anmol", rating: 5, text: "One of the best books in this price range for DSA basics." }
    ],
    type: "main"
  },
  {
    id: "database-lab-record",
    name: "Database Lab Record Pack",
    category: "Notes",
    price: 219,
    originalPrice: 319,
    rating: 4.5,
    reviewsCount: 73,
    tags: ["Lab Ready"],
    label: "31% OFF",
    shortDescription: "SQL queries, ER diagrams, normalization examples, and viva answers in one pack.",
    description: "Useful for students preparing DBMS lab records, viva questions, and quick practical revision before submissions.",
    image: "assets/student/notes.svg",
    features: ["SQL query bank", "Viva answers", "Practical format"],
    reviewBlurb: [
      { name: "Kirti", rating: 4, text: "Very useful for my DBMS record and practical work." },
      { name: "Satyam", rating: 5, text: "Saved me a lot of time before the practical exam." },
      { name: "Mitali", rating: 4, text: "Well organized and easy to refer quickly." }
    ],
    type: "main"
  },
  {
    id: "mini-printer",
    name: "Portable Mini Photo and Notes Printer",
    category: "Gadgets",
    price: 1799,
    originalPrice: 2299,
    rating: 4.4,
    reviewsCount: 62,
    tags: ["Trending"],
    label: "22% OFF",
    shortDescription: "Compact wireless printer for notes, labels, quick reminders, and mini prints.",
    description: "A fun and practical gadget for students who like visual notes, room labeling, and quick print convenience without a full printer setup.",
    image: "assets/student/device.svg",
    features: ["Wireless printing", "Portable size", "Study labels"],
    reviewBlurb: [
      { name: "Palak", rating: 4, text: "Nice for printing labels and little study reminders." },
      { name: "Devansh", rating: 4, text: "Different from usual student gadgets and surprisingly useful." },
      { name: "Ishita", rating: 5, text: "Looks cute and works well for quick planning notes." }
    ],
    type: "main"
  },
  {
    id: "bedside-caddy",
    name: "Hostel Bedside Storage Caddy",
    category: "Hostel Items",
    price: 449,
    originalPrice: 649,
    rating: 4.6,
    reviewsCount: 57,
    tags: ["Hostel Favorite"],
    label: "30% OFF",
    shortDescription: "Bedside organizer for phone, charger, notebook, bottle, and everyday essentials.",
    description: "A neat storage add-on for bunk beds and compact rooms, helping students keep important items close and organized.",
    image: "assets/student/storage.svg",
    features: ["Pocket organizer", "Easy hanging", "Hostel-friendly"],
    reviewBlurb: [
      { name: "Ruchi", rating: 5, text: "Perfect for hostel beds where space is always limited." },
      { name: "Adarsh", rating: 4, text: "Very practical and simple to install." },
      { name: "Nehal", rating: 5, text: "Now I keep my charger and notes beside the bed neatly." }
    ],
    type: "main"
  },
  {
    id: "planner-kit",
    name: "Semester Planner Kit",
    category: "Accessories",
    price: 299,
    originalPrice: 429,
    rating: 4.7,
    reviewsCount: 79,
    tags: ["Best for Students"],
    label: "30% OFF",
    shortDescription: "Study planner sheets, trackers, bookmarks, and to-do cards for organized semesters.",
    description: "A productivity bundle for students who want better planning for classes, assignments, exams, and project work.",
    image: "assets/student/accessories.svg",
    features: ["Goal tracker", "Exam planner", "Neat stationery bundle"],
    reviewBlurb: [
      { name: "Saloni", rating: 5, text: "Makes semester planning much easier and more motivating." },
      { name: "Mihir", rating: 4, text: "A smart little bundle for staying organized." },
      { name: "Apeksha", rating: 5, text: "Great gift idea for students too." }
    ],
    type: "main"
  }
];

const SPORTS_PRODUCTS = [
  {
    id: "cricket-bat-pro",
    name: "PowerDrive Kashmir Willow Bat",
    category: "Cricket",
    price: 2499,
    originalPrice: 3199,
    rating: 4.8,
    reviewsCount: 88,
    tags: ["Trending Gear", "Match Day"],
    label: "18% OFF",
    shortDescription: "Balanced cricket bat with a thick sweet spot for campus tournaments and practice nets.",
    description: "A performance-focused cricket bat designed for college matches, leather ball practice, and confident front-foot play.",
    image: "assets/sports/cricket.svg",
    features: ["Light pickup", "Wide sweet spot", "Protective grip"],
    reviewBlurb: [
      { name: "Rakesh", rating: 5, text: "Feels powerful and comfortable during long matches." },
      { name: "Imran", rating: 4, text: "Great value for inter-college cricket practice." }
    ],
    type: "sports"
  },
  {
    id: "cricket-kit",
    name: "All-Rounder Cricket Kit Combo",
    category: "Cricket",
    price: 1899,
    originalPrice: 2499,
    rating: 4.6,
    reviewsCount: 64,
    tags: ["Starter Pack"],
    label: "24% OFF",
    shortDescription: "Complete starter combo with bat, tennis balls, gloves, and carrying cover.",
    description: "Perfect for student teams and hostellers who want an easy all-in-one cricket setup for daily play.",
    image: "assets/sports/cricket.svg",
    features: ["Carry cover", "Practice ready", "Budget combo"],
    reviewBlurb: [
      { name: "Deepak", rating: 5, text: "Everything needed to start playing right away." },
      { name: "Kunal", rating: 4, text: "Good student bundle for weekend matches." }
    ],
    type: "sports"
  },
  {
    id: "football-pro",
    name: "Velocity Match Football",
    category: "Football",
    price: 999,
    originalPrice: 1399,
    rating: 4.7,
    reviewsCount: 112,
    tags: ["Top Rated"],
    label: "Top Rated",
    shortDescription: "Durable stitched football with strong grip and stable flight for turf and ground play.",
    description: "Built for rough student grounds and regular practice, this football gives reliable control and clean finishing.",
    image: "assets/sports/football.svg",
    features: ["High air retention", "Textured surface", "Match ready"],
    reviewBlurb: [
      { name: "Aftab", rating: 5, text: "Excellent control and feels premium for the price." },
      { name: "Sahil", rating: 4, text: "Strong material and very good bounce." }
    ],
    type: "sports"
  },
  {
    id: "football-boots",
    name: "SprintEdge Football Boots",
    category: "Sports Shoes",
    price: 2199,
    originalPrice: 2799,
    rating: 4.5,
    reviewsCount: 58,
    tags: ["Field Grip"],
    label: "21% OFF",
    shortDescription: "Lightweight football boots with strong traction for campus turf and training sessions.",
    description: "Comfortable boots made for quick cuts, sprint drills, and game-day stability on grass or turf.",
    image: "assets/sports/boots.svg",
    features: ["Stud grip", "Lightweight upper", "Ankle support"],
    reviewBlurb: [
      { name: "Faizan", rating: 5, text: "The grip is really solid during sharp turns." },
      { name: "Varun", rating: 4, text: "Looks stylish and fits well." }
    ],
    type: "sports"
  },
  {
    id: "dumbbell-set",
    name: "Adjustable Dumbbell Set",
    category: "Gym Equipment",
    price: 3299,
    originalPrice: 3999,
    rating: 4.8,
    reviewsCount: 73,
    tags: ["Gym Favorite"],
    label: "17% OFF",
    shortDescription: "Compact adjustable dumbbell set for hostel room strength training and home workouts.",
    description: "A space-saving gym solution for students who want progressive training without a full equipment setup.",
    image: "assets/sports/gym.svg",
    features: ["Adjustable plates", "Compact storage", "Durable grip"],
    reviewBlurb: [
      { name: "Ankit", rating: 5, text: "Very practical for hostel workouts." },
      { name: "Rohit", rating: 4, text: "Strong build and easy to adjust." }
    ],
    type: "sports"
  },
  {
    id: "yoga-mat",
    name: "FlexCore Yoga and Training Mat",
    category: "Gym Equipment",
    price: 799,
    originalPrice: 1099,
    rating: 4.6,
    reviewsCount: 95,
    tags: ["Daily Use"],
    label: "27% OFF",
    shortDescription: "Anti-slip mat for stretching, yoga, core work, and daily mobility training.",
    description: "Soft and stable training mat that works well for bodyweight workouts, yoga routines, and recovery sessions.",
    image: "assets/sports/gym.svg",
    features: ["Anti-slip", "Rollable", "Easy to clean"],
    reviewBlurb: [
      { name: "Sneha", rating: 5, text: "Comfortable and easy to store after use." },
      { name: "Pallavi", rating: 4, text: "Great for stretching and floor exercises." }
    ],
    type: "sports"
  },
  {
    id: "running-shoes",
    name: "StrideFlow Running Shoes",
    category: "Sports Shoes",
    price: 2499,
    originalPrice: 3199,
    rating: 4.7,
    reviewsCount: 83,
    tags: ["Campus Run"],
    label: "22% OFF",
    shortDescription: "Responsive running shoes with breathable mesh and cushioned sole for daily training.",
    description: "Ideal for campus jogging, gym sessions, and active student routines with lightweight comfort and grip.",
    image: "assets/sports/running.svg",
    features: ["Breathable mesh", "Soft cushioning", "Daily wear"],
    reviewBlurb: [
      { name: "Nitin", rating: 5, text: "Very comfortable for daily morning runs." },
      { name: "Aditya", rating: 4, text: "Clean look and nice cushioning." }
    ],
    type: "sports"
  },
  {
    id: "gym-bag",
    name: "TrainSmart Sports Duffel",
    category: "Gym Equipment",
    price: 1299,
    originalPrice: 1699,
    rating: 4.4,
    reviewsCount: 49,
    tags: ["Trending Gear"],
    label: "19% OFF",
    shortDescription: "Compact duffel bag for gym clothes, shoes, towel, and accessories.",
    description: "A clean and practical bag built for sports practice, gym sessions, and short college trips.",
    image: "assets/sports/gear.svg",
    features: ["Shoe compartment", "Water-resistant", "Carry-friendly"],
    reviewBlurb: [
      { name: "Sumeet", rating: 4, text: "Neat size and enough space for daily gym use." },
      { name: "Parth", rating: 4, text: "Looks premium and feels sturdy." }
    ],
    type: "sports"
  },
  {
    id: "cricket-ball-pack",
    name: "Cricket Ball Training Pack",
    category: "Cricket",
    price: 699,
    originalPrice: 899,
    rating: 4.5,
    reviewsCount: 57,
    tags: ["Practice Pack"],
    label: "22% OFF",
    shortDescription: "Practice ball combo for net sessions, fielding drills, and weekend matches.",
    description: "A student-friendly practice pack built for repeated campus use with reliable grip and durable stitching.",
    image: "assets/sports/cricket.svg",
    features: ["Training combo", "Durable stitching", "Good grip"],
    reviewBlurb: [
      { name: "Manish", rating: 5, text: "Good set for regular cricket practice." },
      { name: "Pritam", rating: 4, text: "Worth it for student teams." }
    ],
    type: "sports"
  },
  {
    id: "batting-gloves",
    name: "ShieldGrip Batting Gloves",
    category: "Cricket",
    price: 1199,
    originalPrice: 1499,
    rating: 4.6,
    reviewsCount: 46,
    tags: ["Match Day"],
    label: "20% OFF",
    shortDescription: "Comfortable batting gloves with strong palm grip and protective padding.",
    description: "Built for practice sessions and tournament play with breathable comfort and secure grip.",
    image: "assets/sports/cricket.svg",
    features: ["Palm grip", "Breathable fit", "Protective padding"],
    reviewBlurb: [
      { name: "Harendra", rating: 5, text: "Feels secure and comfortable while batting." },
      { name: "Ujjwal", rating: 4, text: "Good quality for college-level matches." }
    ],
    type: "sports"
  },
  {
    id: "shin-guards",
    name: "Impact Football Shin Guards",
    category: "Football",
    price: 649,
    originalPrice: 849,
    rating: 4.4,
    reviewsCount: 52,
    tags: ["Field Safety"],
    label: "18% OFF",
    shortDescription: "Lightweight shin guards for safer football practice and match play.",
    description: "A practical safety essential for student football players with secure fit and low-weight design.",
    image: "assets/sports/football.svg",
    features: ["Lightweight", "Secure straps", "Impact protection"],
    reviewBlurb: [
      { name: "Rehan", rating: 4, text: "Comfortable enough to use through full matches." },
      { name: "Abhishek", rating: 4, text: "Good fit and helpful protection." }
    ],
    type: "sports"
  },
  {
    id: "resistance-bands",
    name: "Power Resistance Bands Set",
    category: "Gym Equipment",
    price: 899,
    originalPrice: 1199,
    rating: 4.7,
    reviewsCount: 81,
    tags: ["Gym Favorite"],
    label: "25% OFF",
    shortDescription: "Multi-band resistance set for warm-up, strength training, and mobility sessions.",
    description: "An easy fitness option for hostel rooms, home workouts, and travel-friendly strength routines.",
    image: "assets/sports/gym.svg",
    features: ["Multiple resistance levels", "Compact storage", "Workout guide"],
    reviewBlurb: [
      { name: "Akash", rating: 5, text: "Very useful for upper-body and mobility training." },
      { name: "Vani", rating: 4, text: "Compact and easy to use anywhere." }
    ],
    type: "sports"
  },
  {
    id: "skipping-rope",
    name: "Speed Skipping Rope",
    category: "Gym Equipment",
    price: 349,
    originalPrice: 499,
    rating: 4.5,
    reviewsCount: 66,
    tags: ["Daily Cardio"],
    label: "30% OFF",
    shortDescription: "Adjustable skipping rope for cardio, warm-up, and athletic conditioning.",
    description: "A budget-friendly fitness essential for quick workouts in hostels, terraces, and small training spaces.",
    image: "assets/sports/gym.svg",
    features: ["Adjustable length", "Lightweight handles", "Daily cardio use"],
    reviewBlurb: [
      { name: "Nandini", rating: 5, text: "Simple but very effective for quick workouts." },
      { name: "Tarun", rating: 4, text: "Good rope quality and smooth movement." }
    ],
    type: "sports"
  },
  {
    id: "training-jersey",
    name: "DryFit Training Jersey",
    category: "Sports Shoes",
    price: 799,
    originalPrice: 1099,
    rating: 4.3,
    reviewsCount: 43,
    tags: ["Campus Team"],
    label: "27% OFF",
    shortDescription: "Breathable sports jersey for football practice, gym sessions, and campus tournaments.",
    description: "A lightweight quick-dry training top designed for movement, comfort, and repeated use.",
    image: "assets/sports/gear.svg",
    features: ["Quick dry fabric", "Lightweight fit", "Practice ready"],
    reviewBlurb: [
      { name: "Vikas", rating: 4, text: "Comfortable for football and gym use." },
      { name: "Dheeraj", rating: 4, text: "Simple fit and easy to wash." }
    ],
    type: "sports"
  },
  {
    id: "ankle-support",
    name: "Flex Ankle Support Pair",
    category: "Sports Shoes",
    price: 549,
    originalPrice: 749,
    rating: 4.4,
    reviewsCount: 39,
    tags: ["Recovery Gear"],
    label: "26% OFF",
    shortDescription: "Supportive ankle sleeves for training, running, and injury prevention.",
    description: "A useful support accessory for students who want extra stability during sport or workout sessions.",
    image: "assets/sports/gear.svg",
    features: ["Stretch fit", "Comfort support", "Training stability"],
    reviewBlurb: [
      { name: "Jeevan", rating: 4, text: "Helpful during long football sessions." },
      { name: "Mitali", rating: 4, text: "Comfortable and easy to wear inside shoes." }
    ],
    type: "sports"
  },
  {
    id: "football-training-cones",
    name: "Agility Training Cones Set",
    category: "Football",
    price: 449,
    originalPrice: 649,
    rating: 4.4,
    reviewsCount: 41,
    tags: ["Practice Essential"],
    label: "31% OFF",
    shortDescription: "Portable marker cones for football drills, sprint work, and campus practice sessions.",
    description: "A simple training set for improving footwork, agility, and movement drills during football and fitness practice.",
    image: "assets/sports/football.svg",
    features: ["Portable stack", "Drill ready", "Bright markers"],
    reviewBlurb: [
      { name: "Arbaaz", rating: 4, text: "Useful for setting up quick football drills on campus." },
      { name: "Pratik", rating: 4, text: "Simple kit but very practical for training." }
    ],
    type: "sports"
  },
  {
    id: "football-jersey-set",
    name: "MatchDay Football Jersey Set",
    category: "Football",
    price: 1199,
    originalPrice: 1499,
    rating: 4.5,
    reviewsCount: 54,
    tags: ["Campus Team"],
    label: "20% OFF",
    shortDescription: "Breathable jersey and shorts combo for practice, tournaments, and campus teams.",
    description: "A lightweight football kit with quick-dry fabric that feels comfortable during training and inter-college matches.",
    image: "assets/sports/football.svg",
    features: ["Quick dry fabric", "Team-ready look", "Comfort fit"],
    reviewBlurb: [
      { name: "Danish", rating: 5, text: "Looks sharp and feels comfortable during matches." },
      { name: "Lalit", rating: 4, text: "Good fit and nice quality for the price." }
    ],
    type: "sports"
  },
  {
    id: "foam-roller",
    name: "Recovery Foam Roller",
    category: "Gym Equipment",
    price: 899,
    originalPrice: 1199,
    rating: 4.6,
    reviewsCount: 47,
    tags: ["Recovery Gear"],
    label: "25% OFF",
    shortDescription: "Textured foam roller for stretching, muscle recovery, and post-workout mobility.",
    description: "Ideal for students balancing sports and gym sessions who need a quick way to recover and reduce stiffness.",
    image: "assets/sports/gym.svg",
    features: ["Textured surface", "Recovery support", "Lightweight"],
    reviewBlurb: [
      { name: "Ishaan", rating: 5, text: "Great after leg day and evening football practice." },
      { name: "Shivani", rating: 4, text: "Useful for stretching and recovery at home." }
    ],
    type: "sports"
  },
  {
    id: "gym-gloves",
    name: "GripFit Gym Gloves",
    category: "Gym Equipment",
    price: 649,
    originalPrice: 849,
    rating: 4.4,
    reviewsCount: 63,
    tags: ["Gym Favorite"],
    label: "24% OFF",
    shortDescription: "Half-finger training gloves for better grip during weights, pull workouts, and machine sessions.",
    description: "Comfortable padded gloves that reduce palm strain and improve grip for regular student gym routines.",
    image: "assets/sports/gear.svg",
    features: ["Grip padding", "Breathable mesh", "Secure wrist fit"],
    reviewBlurb: [
      { name: "Viren", rating: 4, text: "Nice grip and feels comfortable during pulling exercises." },
      { name: "Madhav", rating: 4, text: "Good value and solid for daily gym use." }
    ],
    type: "sports"
  },
  {
    id: "running-cap",
    name: "SwiftRun Sports Cap",
    category: "Sports Shoes",
    price: 399,
    originalPrice: 549,
    rating: 4.3,
    reviewsCount: 36,
    tags: ["Outdoor Pick"],
    label: "27% OFF",
    shortDescription: "Lightweight running cap for sun protection during jogging, cycling, and outdoor drills.",
    description: "A breathable sports cap that keeps workouts comfortable during morning runs and campus practice under the sun.",
    image: "assets/sports/running.svg",
    features: ["Breathable fabric", "Adjustable strap", "Outdoor comfort"],
    reviewBlurb: [
      { name: "Kunal", rating: 4, text: "Very nice for running in the morning sun." },
      { name: "Priti", rating: 4, text: "Simple, light, and comfortable to wear." }
    ],
    type: "sports"
  },
  {
    id: "shoe-clean-kit",
    name: "Sports Shoe Care Kit",
    category: "Sports Shoes",
    price: 599,
    originalPrice: 799,
    rating: 4.5,
    reviewsCount: 44,
    tags: ["Care Essential"],
    label: "25% OFF",
    shortDescription: "Cleaning kit for football boots, running shoes, and sports sneakers.",
    description: "A simple shoe-care kit that helps students keep training footwear fresh, clean, and match-ready.",
    image: "assets/sports/boots.svg",
    features: ["Cleaning brush", "Foam cleaner", "Travel friendly"],
    reviewBlurb: [
      { name: "Raghav", rating: 5, text: "Very useful for cleaning my football boots after practice." },
      { name: "Tanvi", rating: 4, text: "Compact kit and easy to use." }
    ],
    type: "sports"
  },
  {
    id: "cricket-stumps-set",
    name: "Portable Cricket Stumps Set",
    category: "Cricket",
    price: 899,
    originalPrice: 1199,
    rating: 4.5,
    reviewsCount: 48,
    tags: ["Practice Essential"],
    label: "25% OFF",
    shortDescription: "Lightweight stumps set for hostel grounds, turf practice, and campus cricket.",
    description: "A practical cricket accessory that makes it easy to set up quick matches and practice sessions anywhere on campus.",
    image: "assets/sports/cricket.svg",
    features: ["Portable setup", "Practice ready", "Durable build"],
    reviewBlurb: [
      { name: "Ayaan", rating: 4, text: "Very handy for quick matches in the hostel ground." },
      { name: "Lokesh", rating: 5, text: "Good build and easy to carry around." },
      { name: "Prerna", rating: 4, text: "Useful for sports events and regular practice." }
    ],
    type: "sports"
  },
  {
    id: "goalkeeper-gloves",
    name: "GoalShield Goalkeeper Gloves",
    category: "Football",
    price: 999,
    originalPrice: 1299,
    rating: 4.6,
    reviewsCount: 52,
    tags: ["Top Rated"],
    label: "23% OFF",
    shortDescription: "Grip-focused gloves for football goalkeepers during practice and match play.",
    description: "Designed for campus goalkeepers who want extra grip, comfort, and protection during regular saves and training drills.",
    image: "assets/sports/football.svg",
    features: ["Palm grip", "Wrist support", "Match comfort"],
    reviewBlurb: [
      { name: "Arham", rating: 5, text: "Grip is solid and the fit feels secure during matches." },
      { name: "Nikhil", rating: 4, text: "Very good for goalkeeper practice sessions." },
      { name: "Sourabh", rating: 5, text: "Looks premium and performs well on the field." }
    ],
    type: "sports"
  },
  {
    id: "ab-wheel",
    name: "Core Ab Wheel Trainer",
    category: "Gym Equipment",
    price: 749,
    originalPrice: 999,
    rating: 4.5,
    reviewsCount: 61,
    tags: ["Trending"],
    label: "25% OFF",
    shortDescription: "Compact ab wheel for core training, stability work, and hostel workouts.",
    description: "A lightweight core-training tool for students who want an intense workout option without needing much space.",
    image: "assets/sports/gym.svg",
    features: ["Core workout", "Compact design", "Easy storage"],
    reviewBlurb: [
      { name: "Rohanish", rating: 4, text: "Very effective for quick hostel workouts." },
      { name: "Juhi", rating: 5, text: "Challenging but worth it for core training." },
      { name: "Amanpreet", rating: 4, text: "Good quality and smooth movement." }
    ],
    type: "sports"
  },
  {
    id: "compression-socks",
    name: "Compression Sports Socks Pair",
    category: "Sports Shoes",
    price: 349,
    originalPrice: 499,
    rating: 4.3,
    reviewsCount: 39,
    tags: ["Best Value"],
    label: "30% OFF",
    shortDescription: "Comfort-fit compression socks for running, football, and long training sessions.",
    description: "A simple but useful sportswear essential for students who want comfort, support, and reduced fatigue during activity.",
    image: "assets/sports/running.svg",
    features: ["Breathable knit", "Comfort support", "Training wear"],
    reviewBlurb: [
      { name: "Ila", rating: 4, text: "Comfortable for running and easy to wash." },
      { name: "Shahid", rating: 4, text: "Good support for the price." },
      { name: "Kriti", rating: 5, text: "Nice fit and looks good with training shoes." }
    ],
    type: "sports"
  }
];

const ALL_PRODUCTS = [...STORE_PRODUCTS, ...SPORTS_PRODUCTS];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const API_BASE = "backend/api";
let backendReady = false;

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}/${endpoint}`, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.ok === false) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

async function hydrateFromBackend() {
  try {
    const data = await apiRequest("bootstrap.php");
    backendReady = true;
    setStoredJson("ssm-cart", data.cart || []);
    setStoredJson("ssm-orders", data.orders || []);
    if (data.user) {
      setSessionUser({ name: data.user.name, email: data.user.email });
    } else {
      localStorage.removeItem("ssm-session-user");
    }
  } catch {
    backendReady = false;
  }
}

function productImage(title, bg, accent) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" rx="40" fill="url(#g)" />
      <circle cx="660" cy="100" r="80" fill="rgba(255,255,255,0.35)" />
      <circle cx="120" cy="510" r="120" fill="rgba(255,255,255,0.2)" />
      <rect x="165" y="160" width="470" height="280" rx="36" fill="rgba(255,255,255,0.78)" />
      <text x="400" y="290" text-anchor="middle" font-size="46" font-family="Segoe UI, Arial" font-weight="700" fill="#1f3d67">${title}</text>
      <text x="400" y="350" text-anchor="middle" font-size="24" font-family="Segoe UI, Arial" fill="#35577f">Student Smart Market</text>
    </svg>
  `)}`;
}

function sportsImage(title, bg, accent, code) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg}" />
          <stop offset="100%" stop-color="${accent}" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" rx="44" fill="url(#sg)" />
      <circle cx="640" cy="120" r="110" fill="rgba(255,255,255,0.08)" />
      <circle cx="150" cy="460" r="150" fill="rgba(255,255,255,0.06)" />
      <rect x="145" y="155" width="510" height="290" rx="40" fill="rgba(3,7,18,0.28)" stroke="rgba(255,255,255,0.14)" />
      <text x="400" y="275" text-anchor="middle" font-size="54" font-family="Segoe UI, Arial" font-weight="700" fill="white">${title}</text>
      <text x="400" y="335" text-anchor="middle" font-size="28" font-family="Segoe UI, Arial" fill="rgba(255,255,255,0.86)">Sports Zone</text>
      <text x="400" y="390" text-anchor="middle" font-size="26" font-family="Segoe UI, Arial" font-weight="700" fill="rgba(255,255,255,0.7)">${code}</text>
    </svg>
  `)}`;
}

function getStoredJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function setStoredJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getCart() {
  return getStoredJson("ssm-cart", []);
}

function saveCart(cart) {
  setStoredJson("ssm-cart", cart);
  updateCartCount();
  if (backendReady) {
    apiRequest("cart.php", {
      method: "POST",
      body: JSON.stringify({ cart })
    }).catch(() => {
      backendReady = false;
    });
  }
}

function getOrders() {
  return getStoredJson("ssm-orders", []);
}

function getOrderTracking() {
  return getStoredJson("ssm-order-tracking", {});
}

function saveOrderTracking(tracking) {
  setStoredJson("ssm-order-tracking", tracking);
}

function nextOrderStatus(status) {
  const steps = ["Placed", "Packed", "Shipped", "Delivered"];
  const index = Math.max(0, steps.indexOf(status));
  return steps[Math.min(index + 1, steps.length - 1)];
}

function setOrderStatus(orderId, status) {
  if (!orderId) return;
  const tracking = getOrderTracking();
  tracking[orderId] = {
    status,
    updatedAt: new Date().toISOString()
  };
  saveOrderTracking(tracking);

  const nextOrders = getOrders().map((order) => {
    const currentId = order.orderId || order.order_code;
    return currentId === orderId ? { ...order, status } : order;
  });
  setStoredJson("ssm-orders", nextOrders);

  const lastOrder = getStoredJson("ssm-last-order", null);
  if (lastOrder && (lastOrder.orderId || lastOrder.order_code) === orderId) {
    lastOrder.status = status;
    setStoredJson("ssm-last-order", lastOrder);
  }
}

function initializeOrderTracking(order) {
  const orderId = order?.orderId || order?.order_code;
  if (!orderId) return "Placed";

  const tracking = getOrderTracking();
  if (!tracking[orderId]) {
    tracking[orderId] = {
      status: typeof order.status === "string" && order.status ? order.status : "Placed",
      updatedAt: new Date().toISOString()
    };
    saveOrderTracking(tracking);
  }
  return tracking[orderId].status;
}

function saveOrder(order) {
  const orderWithStatus = {
    ...order,
    status: order.status || "Placed"
  };
  const orders = getOrders();
  orders.unshift(orderWithStatus);
  setStoredJson("ssm-orders", orders);
  initializeOrderTracking(orderWithStatus);
}

function getSessionUser() {
  return getStoredJson("ssm-session-user", null);
}

function setSessionUser(user) {
  setStoredJson("ssm-session-user", user);
}

function getRegisteredUsers() {
  return getStoredJson("ssm-users", []);
}

function saveRegisteredUsers(users) {
  setStoredJson("ssm-users", users);
}

function getWishlist() {
  return getStoredJson("ssm-wishlist", []);
}

function saveWishlist(items) {
  setStoredJson("ssm-wishlist", items);
  updateWishlistCount();
}

function isWishlisted(productId) {
  return getWishlist().includes(productId);
}

function toggleWishlist(productId) {
  const wishlist = getWishlist();
  const exists = wishlist.includes(productId);
  const next = exists
    ? wishlist.filter((id) => id !== productId)
    : [...wishlist, productId];

  saveWishlist(next);
  toast(exists ? "Removed from wishlist" : "Added to wishlist");
  syncWishlistButtons();
}

function removeFromWishlist(productId, notify = true) {
  saveWishlist(getWishlist().filter((id) => id !== productId));
  if (notify) {
    toast("Removed from wishlist");
  }
  syncWishlistButtons();
}

function findProduct(productId) {
  return ALL_PRODUCTS.find((item) => item.id === productId);
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = count;
  });
}

function updateWishlistCount() {
  const count = getWishlist().length;
  document.querySelectorAll("[data-wishlist-count]").forEach((node) => {
    node.textContent = count;
  });
}

function updateUserGreeting() {
  const user = getSessionUser();
  document.querySelectorAll("[data-user-greeting]").forEach((node) => {
    node.textContent = user ? `Hi, ${user.name.split(" ")[0]}` : "Login";
  });
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart(cart);
  toast("Item added to cart");
}

function removeFromCart(productId) {
  saveCart(getCart().filter((item) => item.id !== productId));
  toast("Item removed");
}

function updateQuantity(productId, delta) {
  const cart = getCart()
    .map((item) => item.id === productId ? { ...item, quantity: item.quantity + delta } : item)
    .filter((item) => item.quantity > 0);
  saveCart(cart);
}

function cartItemsDetailed() {
  return getCart().map((item) => {
    const product = findProduct(item.id);
    return product ? { ...product, quantity: item.quantity } : null;
  }).filter(Boolean);
}

function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function checkoutTotal(items) {
  return subtotal(items) + (items.length ? 49 : 0);
}

function deriveOrderStatus(order, index = 0) {
  const orderId = order?.orderId || order?.order_code;
  if (orderId) {
    return initializeOrderTracking(order);
  }
  if (order && typeof order.status === "string" && order.status) {
    return order.status;
  }
  const stages = ["Placed", "Packed", "Shipped", "Delivered"];
  return stages[Math.max(0, Math.min(stages.length - 1, index))];
}

function renderOrderTimeline(status) {
  const steps = ["Placed", "Packed", "Shipped", "Delivered"];
  const activeIndex = Math.max(0, steps.indexOf(status));
  return `
    <div class="order-timeline" aria-label="Order tracking timeline">
      ${steps.map((step, index) => `
        <div class="timeline-step ${index <= activeIndex ? "active" : ""}">
          <span class="timeline-dot"></span>
          <strong>${step}</strong>
        </div>
      `).join("")}
    </div>
  `;
}

function bindTrackingActions(scope = document) {
  scope.querySelectorAll("[data-track-advance]").forEach((button) => {
    if (button.dataset.trackBound === "true") return;
    button.dataset.trackBound = "true";
    button.addEventListener("click", () => {
      const orderId = button.dataset.trackAdvance;
      const current = deriveOrderStatus({ orderId });
      const next = nextOrderStatus(current);
      if (next === current) {
        toast("Order already marked as delivered");
        return;
      }
      setOrderStatus(orderId, next);
      toast(`Order updated to ${next}`);
      renderOrderSuccessPage();
      renderOrdersPage();
    });
  });
}

function paymentMeta(method, amount, formData) {
  if (method === "Card Payment") {
    return {
      label: "Card Payment",
      details: `Card ending in ${String(formData.get("card_number") || "").replace(/\s+/g, "").slice(-4)}`,
      reference: `CARD-${Date.now().toString().slice(-8)}`,
      status: "Captured"
    };
  }
  if (method === "UPI") {
    return {
      label: "UPI",
      details: `UPI paid via ${String(formData.get("upi_reference") || "").trim()}`,
      reference: String(formData.get("upi_reference") || "").trim(),
      status: "Captured"
    };
  }
  return {
    label: method,
    details: "Cash will be collected on delivery",
    reference: "COD",
    status: "Pending on delivery"
  };
}

function generateUpiQrSvg(upiId, amount) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220">
      <rect width="220" height="220" rx="20" fill="#ffffff"/>
      <rect x="16" y="16" width="188" height="188" rx="16" fill="#0f172a"/>
      <rect x="32" y="32" width="44" height="44" fill="#ffffff"/>
      <rect x="36" y="36" width="36" height="36" fill="#0f172a"/>
      <rect x="44" y="44" width="20" height="20" fill="#ffffff"/>
      <rect x="144" y="32" width="44" height="44" fill="#ffffff"/>
      <rect x="148" y="36" width="36" height="36" fill="#0f172a"/>
      <rect x="156" y="44" width="20" height="20" fill="#ffffff"/>
      <rect x="32" y="144" width="44" height="44" fill="#ffffff"/>
      <rect x="36" y="148" width="36" height="36" fill="#0f172a"/>
      <rect x="44" y="156" width="20" height="20" fill="#ffffff"/>
      <g fill="#e2e8f0">
        <rect x="96" y="36" width="8" height="8"/><rect x="112" y="36" width="8" height="8"/><rect x="96" y="52" width="8" height="8"/><rect x="112" y="52" width="8" height="8"/>
        <rect x="88" y="88" width="8" height="8"/><rect x="104" y="88" width="8" height="8"/><rect x="120" y="88" width="8" height="8"/><rect x="136" y="88" width="8" height="8"/>
        <rect x="88" y="104" width="8" height="8"/><rect x="120" y="104" width="8" height="8"/><rect x="152" y="104" width="8" height="8"/>
        <rect x="88" y="120" width="8" height="8"/><rect x="104" y="120" width="8" height="8"/><rect x="136" y="120" width="8" height="8"/><rect x="152" y="120" width="8" height="8"/>
        <rect x="96" y="136" width="8" height="8"/><rect x="112" y="136" width="8" height="8"/><rect x="128" y="136" width="8" height="8"/>
        <rect x="88" y="152" width="8" height="8"/><rect x="120" y="152" width="8" height="8"/><rect x="136" y="152" width="8" height="8"/><rect x="152" y="152" width="8" height="8"/>
        <rect x="88" y="168" width="8" height="8"/><rect x="104" y="168" width="8" height="8"/><rect x="136" y="168" width="8" height="8"/><rect x="168" y="168" width="8" height="8"/>
      </g>
      <text x="110" y="208" text-anchor="middle" font-family="Segoe UI, Arial" font-size="10" fill="#ffffff">${upiId} | Rs ${amount}</text>
    </svg>
  `)}`;
}

function formatCardNumber(value) {
  return value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

function ratingValue(value) {
  return `${value.toFixed(1)}/5`;
}

function sortProducts(items, sortValue) {
  const list = [...items];
  switch (sortValue) {
    case "newest":
      return list.reverse();
    case "best-value":
      return list.sort((a, b) => {
        const discountA = (a.originalPrice || a.price) - a.price;
        const discountB = (b.originalPrice || b.price) - b.price;
        return discountB - discountA || a.price - b.price;
      });
    case "trending":
      return list.sort((a, b) => (b.reviewsCount + b.rating * 20) - (a.reviewsCount + a.rating * 20));
    case "price-low":
      return list.sort((a, b) => a.price - b.price);
    case "price-high":
      return list.sort((a, b) => b.price - a.price);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating);
    default:
      return list;
  }
}

function reviewStars(value) {
  const rating = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
  return `${"&#9733;".repeat(rating)}${"&#9734;".repeat(5 - rating)}`;
}

function renderProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}">
        <button class="wishlist-button ${isWishlisted(product.id) ? "active" : ""}" data-wishlist-toggle="${product.id}" type="button" aria-label="Toggle wishlist">
          <span>${isWishlisted(product.id) ? "Saved" : "Save"}</span>
        </button>
        <div class="product-badges">
          <span class="badge primary">${product.label}</span>
          ${product.tags[0] ? `<span class="badge warning">${product.tags[0]}</span>` : ""}
        </div>
      </div>
      <div class="product-content">
        <div class="product-topline">
          <span class="pill">${product.category}</span>
          <span class="rating">${ratingValue(product.rating)}</span>
        </div>
        <h3 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="meta-text">${product.shortDescription}</p>
        <div class="price-row">
          <div>
            <span class="price">${currency.format(product.price)}</span>
            <span class="old-price">${currency.format(product.originalPrice)}</span>
          </div>
          <strong>${product.reviewsCount}+ reviews</strong>
        </div>
        <div class="card-actions">
          <a class="btn-outline" href="product.html?id=${product.id}">View Details</a>
          <button class="btn" data-add-to-cart="${product.id}" type="button">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function syncWishlistButtons() {
  document.querySelectorAll("[data-wishlist-toggle]").forEach((button) => {
    const active = isWishlisted(button.dataset.wishlistToggle);
    button.classList.toggle("active", active);
    const label = button.querySelector("span");
    if (label) {
      label.textContent = active ? "Saved" : "Save";
    } else {
      button.textContent = active ? "Saved to Wishlist" : "Add to Wishlist";
    }
  });
}

function bindWishlistButtons() {
  document.querySelectorAll("[data-wishlist-toggle]").forEach((button) => {
    if (button.dataset.wishlistBound === "true") return;
    button.dataset.wishlistBound = "true";
    button.addEventListener("click", () => {
      toggleWishlist(button.dataset.wishlistToggle);
    });
  });
  syncWishlistButtons();
}

function bindAddToCart() {
  document.querySelectorAll("[data-add-to-cart]").forEach((button) => {
    if (button.dataset.cartBound === "true") return;
    button.dataset.cartBound = "true";
    button.addEventListener("click", () => addToCart(button.dataset.addToCart));
  });
}

function renderHomePage() {
  const dealsNode = document.querySelector("[data-student-deals]");
  const recommendedNode = document.querySelector("[data-ai-recommended]");
  if (!dealsNode && !recommendedNode) return;

  if (dealsNode) {
    dealsNode.innerHTML = STORE_PRODUCTS.slice(0, 4).map(renderProductCard).join("");
  }

  if (recommendedNode) {
    recommendedNode.innerHTML = STORE_PRODUCTS.slice(4, 8).map(renderProductCard).join("");
  }

  bindAddToCart();
  bindWishlistButtons();
}

function renderProductsPage() {
  const grid = document.querySelector("[data-products-grid]");
  if (!grid) return;

  const categoryNode = document.querySelector("[data-filter-category]");
  const priceNode = document.querySelector("[data-filter-price]");
  const sortNode = document.querySelector("[data-filter-sort]");
  const searchNode = document.querySelector("[data-products-search]");
  const summaryNode = document.querySelector("[data-products-summary]");

  const draw = () => {
    let filtered = [...STORE_PRODUCTS];
    const categoryValue = categoryNode ? categoryNode.value : "All";
    const priceValue = priceNode ? priceNode.value : "all";
    const sortValue = sortNode ? sortNode.value : "featured";
    const query = searchNode ? searchNode.value.trim().toLowerCase() : "";

    if (categoryValue !== "All") {
      filtered = filtered.filter((product) => product.category === categoryValue);
    }
    if (priceValue === "500") {
      filtered = filtered.filter((product) => product.price <= 500);
    }
    if (priceValue === "1000") {
      filtered = filtered.filter((product) => product.price <= 1000);
    }
    if (query) {
      filtered = filtered.filter((product) =>
        [product.name, product.category, product.description].join(" ").toLowerCase().includes(query)
      );
    }

    filtered = sortProducts(filtered, sortValue);
    grid.innerHTML = filtered.length
      ? filtered.map(renderProductCard).join("")
      : `<div class="empty-state">No products matched your filters. Try a different category, price, or search term.</div>`;

    if (summaryNode) {
      summaryNode.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"} found`;
    }

    bindAddToCart();
    bindWishlistButtons();
  };

  [categoryNode, priceNode, sortNode, searchNode].filter(Boolean).forEach((node) => {
    node.addEventListener("input", draw);
  });

  draw();
}

function renderProductDetailPage() {
  const detailRoot = document.querySelector("[data-product-detail]");
  if (!detailRoot) return;

  const params = new URLSearchParams(window.location.search);
  const product = findProduct(params.get("id")) || ALL_PRODUCTS[0];
  const related = ALL_PRODUCTS.filter((item) => item.id !== product.id && item.type === product.type).slice(0, 3);

  detailRoot.innerHTML = `
    <div class="detail-media">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="detail-card detail-info">
      <div class="detail-meta">
        <span class="pill">${product.category}</span>
        <span class="badge primary">${product.label}</span>
      </div>
      <h1 class="section-title">${product.name}</h1>
      <p class="section-copy">${product.description}</p>
      <div class="rating-row">
        <strong class="rating">${ratingValue(product.rating)}</strong>
        <span class="muted">${product.reviewsCount} verified student reviews</span>
      </div>
      <div class="price-row">
        <div>
          <span class="price">${currency.format(product.price)}</span>
          <span class="old-price">${currency.format(product.originalPrice)}</span>
        </div>
      </div>
      <div class="floating-panel">
        <strong>Why students like it</strong>
        <ul>${product.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
      </div>
      <div class="card-actions">
        <button class="btn" data-add-to-cart="${product.id}" type="button">Add to Cart</button>
        <button class="btn-outline" data-wishlist-toggle="${product.id}" type="button">${isWishlisted(product.id) ? "Saved to Wishlist" : "Add to Wishlist"}</button>
        <a class="btn-outline" href="${product.type === "sports" ? "sports.html" : "products.html"}">Continue Shopping</a>
      </div>
      <div class="floating-panel">
        <h3>Ratings and Reviews</h3>
        <div class="review-list">
          ${product.reviewBlurb.map((review) => `
            <div class="review">
              <div class="rating-row">
                <strong>${review.name}</strong>
                <span class="rating">${reviewStars(review.rating)} ${review.rating}/5</span>
              </div>
              <p class="muted">${review.text}</p>
            </div>
          `).join("")}
        </div>
      </div>
      ${related.length ? `
        <div class="floating-panel">
          <h3>You may also like</h3>
          <div class="mini-links">
            ${related.map((item) => `<a href="product.html?id=${item.id}">${item.name}</a>`).join("")}
          </div>
        </div>
      ` : ""}
    </div>
  `;

  bindAddToCart();
  bindWishlistButtons();
}

function renderCartPage() {
  const listNode = document.querySelector("[data-cart-items]");
  const summaryNode = document.querySelector("[data-cart-summary]");
  if (!listNode || !summaryNode) return;

  const items = cartItemsDetailed();
  if (!items.length) {
    listNode.innerHTML = `<div class="empty-state">Your cart is empty. Add some student essentials or sports gear to get started.</div>`;
    summaryNode.innerHTML = `
      <div class="summary-row"><span>Subtotal</span><strong>${currency.format(0)}</strong></div>
      <a class="btn-outline" href="products.html">Browse Products</a>
    `;
    return;
  }

  listNode.innerHTML = items.map((item) => `
    <div class="cart-item">
      <img class="cart-item-image" src="${item.image}" alt="${item.name}">
      <div>
        <div class="product-topline">
          <span class="pill">${item.category}</span>
          <span class="rating">${ratingValue(item.rating)}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="muted">${item.shortDescription}</p>
        <div class="cart-actions-wrap">
          <div class="qty-control">
            <button type="button" data-qty-change="${item.id}" data-delta="-1" aria-label="Decrease quantity">-</button>
            <span>${item.quantity}</span>
            <button type="button" data-qty-change="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="text-button" type="button" data-remove-item="${item.id}">Remove</button>
        </div>
      </div>
      <strong class="price">${currency.format(item.price * item.quantity)}</strong>
    </div>
  `).join("");

  summaryNode.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><strong>${currency.format(subtotal(items))}</strong></div>
    <div class="summary-row"><span>Platform fee</span><strong>${currency.format(49)}</strong></div>
    <div class="summary-row"><span>Total</span><strong>${currency.format(checkoutTotal(items))}</strong></div>
    <a class="btn" href="checkout.html">Continue to Checkout</a>
  `;

  document.querySelectorAll("[data-qty-change]").forEach((button) => {
    button.addEventListener("click", () => {
      updateQuantity(button.dataset.qtyChange, Number(button.dataset.delta));
      renderCartPage();
    });
  });

  document.querySelectorAll("[data-remove-item]").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(button.dataset.removeItem);
      renderCartPage();
    });
  });
}

function renderWishlistPage() {
  const listNode = document.querySelector("[data-wishlist-items]");
  const summaryNode = document.querySelector("[data-wishlist-summary]");
  if (!listNode || !summaryNode) return;

  const items = getWishlist()
    .map((id) => findProduct(id))
    .filter(Boolean);

  if (!items.length) {
    listNode.innerHTML = `<div class="empty-state">Your wishlist is empty. Save items from the product pages to see them here.</div>`;
    summaryNode.innerHTML = `
      <div class="summary-row"><span>Saved items</span><strong>0</strong></div>
      <a class="btn-outline" href="products.html">Browse Products</a>
    `;
    return;
  }

  listNode.innerHTML = items.map((item) => `
    <div class="cart-item wishlist-item">
      <img class="cart-item-image" src="${item.image}" alt="${item.name}">
      <div>
        <div class="product-topline">
          <span class="pill">${item.category}</span>
          <span class="rating">${ratingValue(item.rating)}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="muted">${item.shortDescription}</p>
        <div class="cart-actions-wrap">
          <button class="btn" type="button" data-move-to-cart="${item.id}">Move to Cart</button>
          <button class="text-button" type="button" data-remove-wishlist="${item.id}">Remove</button>
          <a class="btn-outline" href="product.html?id=${item.id}">View Details</a>
        </div>
      </div>
      <strong class="price">${currency.format(item.price)}</strong>
    </div>
  `).join("");

  summaryNode.innerHTML = `
    <div class="summary-row"><span>Saved items</span><strong>${items.length}</strong></div>
    <div class="summary-row"><span>Best value item</span><strong>${currency.format(Math.min(...items.map((item) => item.price)))}</strong></div>
    <div class="summary-row"><span>Top saved category</span><strong>${items[0].category}</strong></div>
    <a class="btn" href="cart.html">Go to Cart</a>
  `;

  document.querySelectorAll("[data-remove-wishlist]").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromWishlist(button.dataset.removeWishlist);
      renderWishlistPage();
    });
  });

  document.querySelectorAll("[data-move-to-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.moveToCart);
      removeFromWishlist(button.dataset.moveToCart, false);
      toast("Moved to cart");
      renderWishlistPage();
    });
  });
}

function renderCheckoutPage() {
  const summaryNode = document.querySelector("[data-checkout-summary]");
  const form = document.querySelector("[data-checkout-form]");
  const ordersNode = document.querySelector("[data-recent-orders]");
  if (!summaryNode || !form) return;

  const items = cartItemsDetailed();
  if (!items.length) {
    summaryNode.innerHTML = `<div class="empty-state">No items in cart yet. Add products before checkout.</div>`;
    return;
  }

  summaryNode.innerHTML = `
    ${items.map((item) => `
      <div class="summary-row">
        <span>${item.name} x ${item.quantity}</span>
        <strong>${currency.format(item.price * item.quantity)}</strong>
      </div>
    `).join("")}
    <div class="summary-row"><span>Platform fee</span><strong>${currency.format(49)}</strong></div>
    <div class="summary-row"><span>Payable total</span><strong>${currency.format(checkoutTotal(items))}</strong></div>
  `;

  if (ordersNode) {
    const recent = getOrders().slice(0, 3);
    ordersNode.innerHTML = recent.length
      ? recent.map((order) => `<div class="summary-row"><span>${order.orderId}</span><strong>${currency.format(order.total)}</strong></div>`).join("")
      : `<p class="muted">No previous orders yet.</p>`;
  }

  const paymentSelect = form.querySelector("[data-payment-method]");
  const cardPanel = form.querySelector("[data-card-panel]");
  const upiPanel = form.querySelector("[data-upi-panel]");
  const upiQr = form.querySelector("[data-upi-qr]");
  const upiIdNode = form.querySelector("[data-upi-id]");
  const upiAmountNode = form.querySelector("[data-upi-amount]");
  const generatedUpiId = `studentsmart${Math.floor(100 + Math.random() * 900)}@upi`;
  const payable = checkoutTotal(items);

  if (upiIdNode) upiIdNode.textContent = generatedUpiId;
  if (upiAmountNode) upiAmountNode.textContent = `Rs. ${payable}`;
  if (upiQr) upiQr.src = generateUpiQrSvg(generatedUpiId, payable);

  const togglePaymentPanels = () => {
    const method = paymentSelect ? paymentSelect.value : "";
    if (cardPanel) cardPanel.classList.toggle("hide", method !== "Card Payment");
    if (upiPanel) upiPanel.classList.toggle("hide", method !== "UPI");
  };

  if (paymentSelect) {
    paymentSelect.addEventListener("change", togglePaymentPanels);
    togglePaymentPanels();
  }

  const cardNumberInput = form.querySelector('input[name="card_number"]');
  const expiryInput = form.querySelector('input[name="card_expiry"]');
  const cvvInput = form.querySelector('input[name="card_cvv"]');
  if (cardNumberInput) {
    cardNumberInput.addEventListener("input", () => {
      cardNumberInput.value = formatCardNumber(cardNumberInput.value);
    });
  }
  if (expiryInput) {
    expiryInput.addEventListener("input", () => {
      expiryInput.value = formatExpiry(expiryInput.value);
    });
  }
  if (cvvInput) {
    cvvInput.addEventListener("input", () => {
      cvvInput.value = cvvInput.value.replace(/\D/g, "").slice(0, 3);
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const payment = String(formData.get("payment") || "").trim();

    if (name.length < 2) {
      toast("Please enter a valid full name");
      return;
    }
    if (address.length < 10) {
      toast("Please enter a complete address");
      return;
    }
    if (!payment) {
      toast("Please choose a payment method");
      return;
    }

    if (payment === "Card Payment") {
      const cardName = String(formData.get("card_name") || "").trim();
      const cardNumber = String(formData.get("card_number") || "").replace(/\s+/g, "");
      const cardExpiry = String(formData.get("card_expiry") || "").trim();
      const cardCvv = String(formData.get("card_cvv") || "").trim();
      if (cardName.length < 2) {
        toast("Please enter the card holder name");
        return;
      }
      if (cardNumber.length !== 16) {
        toast("Please enter a valid 16-digit card number");
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        toast("Please enter card expiry in MM/YY format");
        return;
      }
      if (!/^\d{3}$/.test(cardCvv)) {
        toast("Please enter a valid 3-digit CVV");
        return;
      }
    }

    if (payment === "UPI") {
      const upiReference = String(formData.get("upi_reference") || "").trim();
      if (upiReference.length < 6) {
        toast("Please enter the UPI transaction reference");
        return;
      }
    }

    const paymentInfo = paymentMeta(payment, payable, formData);

    const finishLocalCheckout = () => {
      const order = {
        orderId: `SSM-${Date.now().toString().slice(-6)}`,
        customerName: name,
        items,
        total: checkoutTotal(items),
        payment: paymentInfo.label,
        paymentDetails: paymentInfo.details,
        createdAt: new Date().toLocaleString("en-IN")
      };

      saveOrder(order);
      localStorage.removeItem("ssm-cart");
      updateCartCount();
      form.reset();
      localStorage.setItem("ssm-last-order", JSON.stringify(order));
      window.location.href = "order-success.html";
    };

    if (!backendReady) {
      finishLocalCheckout();
      return;
    }

    apiRequest("checkout.php", {
      method: "POST",
      body: JSON.stringify({ name, address, payment })
    }).then((data) => {
      const backendOrder = {
        ...data.order,
        payment: paymentInfo.label,
        paymentDetails: paymentInfo.details
      };
      setStoredJson("ssm-orders", [backendOrder, ...getOrders()]);
      localStorage.removeItem("ssm-cart");
      updateCartCount();
      form.reset();
      localStorage.setItem("ssm-last-order", JSON.stringify(backendOrder));
      window.location.href = "order-success.html";
    }).catch((error) => {
      toast(error.message);
    });
  });
}

function renderOrderSuccessPage() {
  const root = document.querySelector("[data-order-success]");
  if (!root) return;
  const order = getStoredJson("ssm-last-order", null);
  if (!order) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>No recent order found</h2>
        <p>Please complete checkout to see your order summary here.</p>
        <a class="btn" href="products.html">Start Shopping</a>
      </div>
    `;
    return;
  }

  const status = deriveOrderStatus(order);
  const orderId = order.orderId || order.order_code;

  root.innerHTML = `
    <div class="checkout-card">
      <span class="pill">Order Confirmed</span>
      <h1 class="section-title">Thanks for your order, ${order.customerName.split(" ")[0]}</h1>
      <p class="section-copy">Your order has been saved successfully and your tracking timeline is ready below.</p>
      <div class="summary-card" style="margin-top: 1.5rem;">
        <div class="summary-row"><span>Order ID</span><strong>${orderId}</strong></div>
        <div class="summary-row"><span>Placed on</span><strong>${order.createdAt}</strong></div>
        <div class="summary-row"><span>Payment</span><strong>${order.payment}</strong></div>
        <div class="summary-row"><span>Payment detail</span><strong>${order.paymentDetails || "Recorded successfully"}</strong></div>
        <div class="summary-row"><span>Tracking status</span><strong>${status}</strong></div>
        <div class="summary-row"><span>Total</span><strong>${currency.format(order.total)}</strong></div>
      </div>
      <div class="floating-panel" style="margin-top: 1.2rem;">
        <strong>Order tracking</strong>
        <p class="tracking-note">Latest update: ${status}</p>
        ${renderOrderTimeline(status)}
      </div>
      <div class="floating-panel" style="margin-top: 1.2rem;">
        <strong>Items</strong>
        ${order.items.map((item) => `<div class="summary-row"><span>${item.name} x ${item.quantity}</span><strong>${currency.format(item.price * item.quantity)}</strong></div>`).join("")}
      </div>
      <div class="receipt-actions tracking-actions">
        <button class="btn" type="button" data-download-receipt>Download Receipt</button>
        ${status !== "Delivered" ? `<button class="btn-outline" type="button" data-track-advance="${orderId}">Update to ${nextOrderStatus(status)}</button>` : `<span class="status-chip">Delivered</span>`}
      </div>
      <div class="hero-actions" style="margin-top: 1rem;">
        <a class="btn" href="products.html">Continue Shopping</a>
        <a class="btn-outline" href="orders.html">View Orders</a>
        <a class="btn-outline" href="sports.html">Visit Sports Zone</a>
      </div>
    </div>
  `;

  const downloadButton = root.querySelector("[data-download-receipt]");
  if (downloadButton) {
    downloadButton.addEventListener("click", () => downloadReceipt(order));
  }
  bindTrackingActions(root);
}

function downloadReceipt(order) {
  const receiptHtml = `
    <html>
      <head><meta charset="UTF-8"><title>Receipt ${order.orderId}</title></head>
      <body style="font-family:Segoe UI,Arial,sans-serif;padding:24px;color:#142133;">
        <h1>Student Smart Market Receipt</h1>
        <p><strong>Order ID:</strong> ${order.orderId}</p>
        <p><strong>Name:</strong> ${order.customerName}</p>
        <p><strong>Placed On:</strong> ${order.createdAt}</p>
        <p><strong>Payment:</strong> ${order.payment}</p>
        <p><strong>Payment Detail:</strong> ${order.paymentDetails || "Recorded successfully"}</p>
        <hr>
        ${order.items.map((item) => `<p>${item.name} x ${item.quantity} - ${currency.format(item.price * item.quantity)}</p>`).join("")}
        <hr>
        <p><strong>Total:</strong> ${currency.format(order.total)}</p>
      </body>
    </html>
  `;

  const blob = new Blob([receiptHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${order.orderId}-receipt.html`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function bindAuthForms() {
  const loginForm = document.querySelector("[data-login-form]");
  const registerForm = document.querySelector("[data-register-form]");
  const statusNode = document.querySelector("[data-auth-status]");
  if (!loginForm && !registerForm) return;

  const showStatus = () => {
    if (!statusNode) return;
    const sessionUser = getSessionUser();
    statusNode.textContent = sessionUser
      ? `Signed in as ${sessionUser.name} (${sessionUser.email})`
      : "You are not signed in yet. Use the forms below to continue.";
    document.querySelectorAll("[data-logout]").forEach((button) => {
      button.hidden = !sessionUser;
    });
  };

  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(registerForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim().toLowerCase();
      const password = String(formData.get("password") || "").trim();

      if (name.length < 2) {
        toast("Please enter your full name");
        return;
      }
      if (!email.includes("@")) {
        toast("Please enter a valid email");
        return;
      }
      if (password.length < 6) {
        toast("Password should be at least 6 characters");
        return;
      }

      if (backendReady) {
        apiRequest("register.php", {
          method: "POST",
          body: JSON.stringify({ name, email, password })
        }).then((data) => {
          setSessionUser(data.user);
          registerForm.reset();
          updateUserGreeting();
          showStatus();
          toast("Account created and signed in");
        }).catch((error) => toast(error.message));
        return;
      }

      const users = getRegisteredUsers();
      if (users.some((user) => user.email === email)) {
        toast("This email is already registered");
        return;
      }

      const user = { name, email, password };
      users.push(user);
      saveRegisteredUsers(users);
      setSessionUser({ name, email });
      registerForm.reset();
      updateUserGreeting();
      showStatus();
      toast("Account created and signed in");
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(loginForm);
      const email = String(formData.get("email") || "").trim().toLowerCase();
      const password = String(formData.get("password") || "").trim();
      if (backendReady) {
        apiRequest("login.php", {
          method: "POST",
          body: JSON.stringify({ email, password })
        }).then((data) => {
          setSessionUser(data.user);
          loginForm.reset();
          updateUserGreeting();
          showStatus();
          toast("Signed in successfully");
        }).catch((error) => toast(error.message));
        return;
      }

      const user = getRegisteredUsers().find((entry) => entry.email === email && entry.password === password);

      if (!user) {
        toast("Login failed. Register first or use the correct password.");
        return;
      }

      setSessionUser({ name: user.name, email: user.email });
      loginForm.reset();
      updateUserGreeting();
      showStatus();
      toast("Signed in successfully");
    });
  }

  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", () => {
      const finishLogout = () => {
        localStorage.removeItem("ssm-session-user");
        updateUserGreeting();
        showStatus();
        toast("Signed out");
      };

      if (!backendReady) {
        finishLogout();
        return;
      }

      apiRequest("logout.php", { method: "POST" })
        .then(finishLogout)
        .catch((error) => toast(error.message));
    });
  });

  showStatus();
}

function toast(message) {
  let node = document.querySelector("[data-toast]");
  if (!node) {
    node = document.createElement("div");
    node.dataset.toast = "true";
    node.className = "toast";
    document.body.appendChild(node);
  }
  node.textContent = message;
  node.classList.add("show");
  clearTimeout(node.hideTimer);
  node.hideTimer = setTimeout(() => node.classList.remove("show"), 2200);
}

function addAiMessage(container, role, text) {
  const item = document.createElement("div");
  item.className = `ai-message ${role}`;
  item.textContent = text;
  container.appendChild(item);
  container.scrollTop = container.scrollHeight;
}

function formatProductList(items) {
  return items.map((item) => `${item.name} (${currency.format(item.price)})`).join(", ");
}

function recommendProductsForQuery(query) {
  const lower = query.toLowerCase();
  return {
    budget: STORE_PRODUCTS.filter((product) => product.price <= 500).slice(0, 3),
    hostel: STORE_PRODUCTS.filter((product) => product.category === "Hostel Items").slice(0, 3),
    gadgets: STORE_PRODUCTS.filter((product) => product.category === "Gadgets").slice(0, 3),
    study: STORE_PRODUCTS.filter((product) => product.category === "Books" || product.category === "Notes").slice(0, 3),
    sports: SPORTS_PRODUCTS.filter((product) => lower.includes(product.category.toLowerCase()) || lower.includes("sports")).slice(0, 3),
    top: [...ALL_PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 3)
  };
}

function handleAiPrompt(query, container) {
  addAiMessage(container, "user", query);
  const lower = query.toLowerCase();
  const rec = recommendProductsForQuery(lower);
  let response = "I can help with product suggestions, sports gear, hostel setup, and exam prep ideas.";

  if (lower.includes("budget") || lower.includes("cheap") || lower.includes("under")) {
    response = `For budget shopping, try ${formatProductList(rec.budget)}. These are strong low-cost picks.`;
  } else if (lower.includes("hostel")) {
    response = `For hostel life, the most useful options are ${formatProductList(rec.hostel)}.`;
  } else if (lower.includes("sport") || lower.includes("cricket") || lower.includes("football") || lower.includes("gym") || lower.includes("shoe")) {
    response = `For Sports Zone, I recommend ${formatProductList(rec.sports.length ? rec.sports : SPORTS_PRODUCTS.slice(0, 3))}.`;
  } else if (lower.includes("gadget") || lower.includes("calculator") || lower.includes("lamp") || lower.includes("power")) {
    response = `For study gadgets, check out ${formatProductList(rec.gadgets)}.`;
  } else if (lower.includes("book") || lower.includes("note") || lower.includes("exam") || lower.includes("study")) {
    response = `For exam prep, I recommend ${formatProductList(rec.study)}.`;
  } else if (lower.includes("best") || lower.includes("top") || lower.includes("recommend")) {
    response = `My top picks right now are ${formatProductList(rec.top)}.`;
  }

  setTimeout(() => addAiMessage(container, "bot", response), 220);
}

function createAiAssistant() {
  if (document.querySelector("[data-ai-assistant]")) return;

  const assistant = document.createElement("section");
  assistant.className = "ai-assistant";
  assistant.dataset.aiAssistant = "true";
  assistant.innerHTML = `
    <button class="ai-toggle" type="button" data-ai-toggle>
      <span>AI Assistant</span>
      <span>Ask Smart</span>
    </button>
    <div class="ai-panel hide" data-ai-panel>
      <div class="ai-header">
        <h3>Student Smart AI</h3>
        <p>Ask for budget picks, sports gear, study notes, or hostel essentials.</p>
      </div>
      <div class="ai-messages" data-ai-messages></div>
      <div class="ai-quick-actions">
        <button class="ai-chip" type="button" data-ai-chip="Show budget picks">Budget picks</button>
        <button class="ai-chip" type="button" data-ai-chip="Suggest sports items">Sports items</button>
        <button class="ai-chip" type="button" data-ai-chip="Best gadgets for students">Best gadgets</button>
      </div>
      <form class="ai-form" data-ai-form>
        <input type="text" data-ai-input placeholder="Ask for affordable study items..." required>
        <button class="btn" type="submit">Send</button>
      </form>
    </div>
  `;
  document.body.appendChild(assistant);

  const toggle = assistant.querySelector("[data-ai-toggle]");
  const panel = assistant.querySelector("[data-ai-panel]");
  const messages = assistant.querySelector("[data-ai-messages]");
  const form = assistant.querySelector("[data-ai-form]");
  const input = assistant.querySelector("[data-ai-input]");

  addAiMessage(messages, "bot", "Hi, I'm Student Smart AI. I can suggest affordable products, sports gear, and student-friendly picks.");

  toggle.addEventListener("click", () => panel.classList.toggle("hide"));

  assistant.querySelectorAll("[data-ai-chip]").forEach((chip) => {
    chip.addEventListener("click", () => {
      input.value = chip.dataset.aiChip;
      handleAiPrompt(input.value, messages);
      input.value = "";
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) return;
    handleAiPrompt(query, messages);
    input.value = "";
  });
}

function initNavigation() {
  const topbar = document.querySelector(".topbar");
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");

  if (topbar) {
    const syncTopbar = () => topbar.classList.toggle("scrolled", window.scrollY > 8);
    syncTopbar();
    window.addEventListener("scroll", syncTopbar);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", () => menu.classList.toggle("open"));
  }

  document.querySelectorAll("[data-search-target]").forEach((input) => {
    input.addEventListener("focus", () => {
      const target = input.dataset.searchTarget;
      if (target) window.location.href = target;
    });
  });
}

function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  items.forEach((item) => observer.observe(item));
}

function initMotionAccents() {
  document.querySelectorAll(".product-grid, .sports-grid, .category-grid, .testimonial-grid, .hero-visual-grid").forEach((group) => {
    Array.from(group.children).forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 70, 320)}ms`;
    });
  });
}

function initBudgetMatch() {
  const priceSelect = document.querySelector("[data-budget-match-price]");
  const categorySelect = document.querySelector("[data-budget-match-category]");
  const result = document.querySelector("[data-budget-match-result]");
  if (!priceSelect || !categorySelect || !result) return;

  const render = () => {
    const budget = Number(priceSelect.value);
    const category = categorySelect.value;
    const matched = STORE_PRODUCTS
      .filter((product) => product.price <= budget)
      .filter((product) => category === "All" ? true : product.category === category)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);

    result.innerHTML = matched.length
      ? `<strong>Best matches for your budget</strong><p class="muted">${matched.map((item) => `${item.name} - ${currency.format(item.price)}`).join(" | ")}</p>`
      : `<strong>No close matches</strong><p class="muted">Try a slightly higher budget or choose a broader category.</p>`;
  };

  [priceSelect, categorySelect].forEach((element) => element.addEventListener("input", render));
  render();
}

function trackSportsInterest(product) {
  const store = getStoredJson("ssm-sports-interest", {});
  store[product.category] = (store[product.category] || 0) + 1;
  setStoredJson("ssm-sports-interest", store);
}

function topInterestedSportsCategory() {
  const store = getStoredJson("ssm-sports-interest", {});
  const pairs = Object.entries(store).sort((a, b) => b[1] - a[1]);
  return pairs.length ? pairs[0][0] : "Cricket";
}

function renderSportsCard(product) {
  return `
    <article class="product-card sports-card" data-tilt-card="${product.id}">
      <div class="product-media sports-media">
        <img src="${product.image}" alt="${product.name}">
        <div class="sports-glow"></div>
        <div class="product-badges">
          <span class="badge primary">${product.label}</span>
          ${product.tags[0] ? `<span class="badge success">${product.tags[0]}</span>` : ""}
        </div>
      </div>
      <div class="product-content">
        <div class="product-topline">
          <span class="pill">${product.category}</span>
          <span class="rating">${ratingValue(product.rating)}</span>
        </div>
        <h3 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="meta-text">${product.shortDescription}</p>
        <div class="price-row">
          <div>
            <span class="price">${currency.format(product.price)}</span>
            <span class="old-price">${currency.format(product.originalPrice)}</span>
          </div>
        </div>
        <div class="card-actions">
          <button class="btn-outline" data-sports-quick-view="${product.id}" type="button">Quick View</button>
          <button class="btn sports-add-btn" data-sports-add="${product.id}" type="button">Add to Cart</button>
        </div>
      </div>
    </article>
  `;
}

function sportsSkeleton(count = 4) {
  return Array.from({ length: count }).map(() => `
    <article class="product-card sports-card skeleton-card">
      <div class="product-media skeleton-block"></div>
      <div class="product-content">
        <div class="skeleton-line short"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-line short"></div>
      </div>
    </article>
  `).join("");
}

function openSportsQuickView(productId) {
  const product = findProduct(productId);
  const modal = document.querySelector("[data-sports-modal]");
  const content = document.querySelector("[data-sports-modal-content]");
  if (!product || !modal || !content) return;

  trackSportsInterest(product);
  renderSportsRecommendations();
  content.innerHTML = `
    <div class="sports-modal-visual">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="sports-modal-copy">
      <span class="pill">${product.category}</span>
      <h2>${product.name}</h2>
      <p class="muted">${product.description}</p>
      <div class="price-row">
        <span class="price">${currency.format(product.price)}</span>
        <span class="old-price">${currency.format(product.originalPrice)}</span>
      </div>
      <div class="floating-panel sports-feature-list">
        <strong>Highlights</strong>
        <ul>${product.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
      </div>
      <div class="card-actions">
        <button class="btn" data-sports-modal-add="${product.id}" type="button">Add to Cart</button>
        <a class="btn-outline" href="product.html?id=${product.id}">Full Details</a>
      </div>
    </div>
  `;
  modal.classList.add("open");

  const addButton = content.querySelector("[data-sports-modal-add]");
  if (addButton) {
    addButton.addEventListener("click", () => {
      addToCart(addButton.dataset.sportsModalAdd);
      modal.classList.remove("open");
    });
  }
}

function initSportsModal() {
  const modal = document.querySelector("[data-sports-modal]");
  if (!modal) return;

  modal.addEventListener("click", (event) => {
    if (event.target.matches("[data-sports-modal]") || event.target.matches("[data-sports-close]")) {
      modal.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      modal.classList.remove("open");
    }
  });
}

function initTiltCards() {
  document.querySelectorAll("[data-tilt-card]").forEach((card) => {
    if (card.dataset.tiltBound === "true") return;
    card.dataset.tiltBound = "true";
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
      card.style.transform = `perspective(1200px) rotateX(${y}deg) rotateY(${x}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function bindSportsActions() {
  document.querySelectorAll("[data-sports-add]").forEach((button) => {
    if (button.dataset.sportsAddBound === "true") return;
    button.dataset.sportsAddBound = "true";
    button.addEventListener("click", () => {
      const product = findProduct(button.dataset.sportsAdd);
      if (!product) return;
      trackSportsInterest(product);
      addToCart(product.id);
      renderSportsRecommendations();
    });
  });

  document.querySelectorAll("[data-sports-quick-view]").forEach((button) => {
    if (button.dataset.sportsQuickBound === "true") return;
    button.dataset.sportsQuickBound = "true";
    button.addEventListener("click", () => openSportsQuickView(button.dataset.sportsQuickView));
  });
}

function renderSportsRecommendations() {
  const node = document.querySelector("[data-sports-recommended]");
  if (!node) return;

  const favoredCategory = topInterestedSportsCategory();
  const picks = SPORTS_PRODUCTS
    .filter((item) => item.category === favoredCategory)
    .concat(SPORTS_PRODUCTS.filter((item) => item.category !== favoredCategory))
    .slice(0, 4);

  node.innerHTML = picks.map(renderSportsCard).join("");
  bindSportsActions();
  initTiltCards();
}

function renderSportsStore() {
  const grid = document.querySelector("[data-sports-grid]");
  if (!grid) return;

  const categoryNode = document.querySelector("[data-sports-category]");
  const sortNode = document.querySelector("[data-sports-sort]");
  const searchNode = document.querySelector("[data-sports-search]");
  const trendingNode = document.querySelector("[data-sports-trending]");
  const heroNode = document.querySelector("[data-sports-hero-focus]");
  const summaryNode = document.querySelector("[data-sports-summary]");

  if (heroNode) {
    heroNode.innerHTML = `
      <div class="sports-orbit-card visual">
        <img src="assets/sports/cricket.svg" alt="Cricket gear">
        <div>
          <span class="pill">Live Energy</span>
          <strong>Cricket. Football. Fitness.</strong>
        </div>
      </div>
      <div class="sports-orbit-card alt visual">
        <img src="assets/sports/football.svg" alt="Football gear">
        <div>
          <span class="pill">Fast Picks</span>
          <strong>Trending shoes and training gear</strong>
        </div>
      </div>
    `;
  }

  if (trendingNode) {
    trendingNode.innerHTML = SPORTS_PRODUCTS.slice(0, 5).map((item) => `
      <article class="sports-slide">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <span class="pill">${item.category}</span>
          <h3>${item.name}</h3>
          <p class="muted">${currency.format(item.price)}</p>
        </div>
      </article>
    `).join("");
  }

  grid.innerHTML = sportsSkeleton(8);

  const draw = () => {
    let filtered = [...SPORTS_PRODUCTS];
    const categoryValue = categoryNode ? categoryNode.value : "All";
    const sortValue = sortNode ? sortNode.value : "featured";
    const query = searchNode ? searchNode.value.trim().toLowerCase() : "";

    if (categoryValue !== "All") {
      filtered = filtered.filter((item) => item.category === categoryValue);
    }
    if (query) {
      filtered = filtered.filter((item) =>
        [item.name, item.category, item.description].join(" ").toLowerCase().includes(query)
      );
    }

    filtered = sortProducts(filtered, sortValue);
    grid.innerHTML = filtered.length
      ? filtered.map(renderSportsCard).join("")
      : `<div class="empty-state">No sports items matched your search. Try another category.</div>`;

    if (summaryNode) {
      summaryNode.textContent = `${filtered.length} sports item${filtered.length === 1 ? "" : "s"} found`;
    }

    bindSportsActions();
    initTiltCards();
  };

  setTimeout(draw, 400);
  [categoryNode, sortNode, searchNode].filter(Boolean).forEach((node) => {
    node.addEventListener("input", draw);
  });

  initSportsModal();
  renderSportsRecommendations();
}

function renderOrdersPage() {
  const root = document.querySelector("[data-orders-list]");
  if (!root) return;

  const render = (orders) => {
    if (!orders || !orders.length) {
      root.innerHTML = '<div class="empty-state">No orders yet. Complete checkout to see your purchase history here.</div>';
      return;
    }

    root.innerHTML = orders.map((order, index) => {
      const status = deriveOrderStatus(order, index);
      const orderId = order.orderId || order.order_code;
      return `
        <div class="order-card">
          <div class="summary-row">
            <span>${orderId}</span>
            <strong>${currency.format(Number(order.total || 0))}</strong>
          </div>
          <div class="summary-row">
            <span>${order.payment || order.payment_method || 'Payment pending'}</span>
            <span class="muted">${order.createdAt || order.created_at || ''}</span>
          </div>
          <div class="summary-row">
            <span class="status-chip">${status}</span>
            <span class="muted">${order.customerName || order.customer_name || 'Student order'}</span>
          </div>
          <p class="tracking-note">Current update: ${status}</p>
          ${renderOrderTimeline(status)}
          <div class="tracking-actions">
            ${status !== "Delivered" ? `<button class="btn-outline" type="button" data-track-advance="${orderId}">Move to ${nextOrderStatus(status)}</button>` : `<span class="status-chip">Delivered</span>`}
          </div>
        </div>
      `;
    }).join('');

    bindTrackingActions(root);
  };

  if (!backendReady) {
    render(getOrders());
    return;
  }

  apiRequest('orders.php')
    .then((data) => render(data.orders || []))
    .catch(() => render(getOrders()));
}
function initPageTransitions() {
  document.body.classList.add("page-ready");
  document.querySelectorAll("a[href$='.html'], a[href*='.html?']").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;
      event.preventDefault();
      document.body.classList.add("page-leave");
      setTimeout(() => {
        window.location.href = href;
      }, 150);
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  });
}

function initThemeToggle() {
  const savedTheme = localStorage.getItem("ssm-theme") || "light";
  applyTheme(savedTheme);

  document.querySelectorAll(".nav-actions").forEach((actions) => {
    if (actions.querySelector("[data-theme-toggle]")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.setAttribute("data-theme-toggle", "true");
    actions.prepend(button);
  });

  applyTheme(savedTheme);

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("ssm-theme", nextTheme);
      applyTheme(nextTheme);
    });
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await hydrateFromBackend();
  initThemeToggle();
  updateCartCount();
  updateWishlistCount();
  updateUserGreeting();
  initPageTransitions();
  initNavigation();
  initRevealAnimations();
  initMotionAccents();
  renderHomePage();
  renderProductsPage();
  renderProductDetailPage();
  renderCartPage();
  renderWishlistPage();
  renderCheckoutPage();
  renderOrderSuccessPage();
  renderOrdersPage();
  bindAuthForms();
  createAiAssistant();
  initBudgetMatch();
  renderSportsStore();
});





























