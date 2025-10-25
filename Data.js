const professions = [
  {
    id: 1,
    name: "Computer Science",
    degree: "BSc",
    skills: [
      { name: "Programming", image: "https://images.vexels.com/media/users/3/224169/isolated/preview/dbfe1f493ad01117fa4ec5ba10150e4d-computer-programming-logo.png" },
      { name: "Algorithms", image: "https://cdn-icons-png.flaticon.com/512/10061/10061724.png" },
      { name: "Data Structures", image: "https://cdn-icons-png.flaticon.com/512/9118/9118438.png" },
      { name: "Machine Learning", image: "https://i0.wp.com/www.wi6labs.com/wp-content/uploads/2019/12/Machine-learning-logo-1.png?ssl=1" }
    ],
    universities: [
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "University of Oxford", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/958px-Oxford-University-Circlet.svg.pnghttps://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/958px-Oxford-University-Circlet.svg.png" },
      { name: "Stanford University", country: "USA", image: "https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.pnghttps://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png" },
      { name: "ETH Zurich", country: "Switzerland", image: "ttps://upload.wikimedia.org/wikipedia/en/5/5a/University_of_Zurich_seal.svghttps://upload.wikimedia.org/wikipedia/en/5/5a/University_of_Zurich_seal.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://lh3.googleusercontent.com/ci/AL18g_R0dCoaqxKXdAjhvzgz1eZJhQTXzDpAdYrXS4VJL30cfYvzfc4WJYrgoo5W0bKZSUBNX7xT96c" }
    ]
  },
  {
    id: 2,
    name: "Medicine",
    degree: "MD",
    skills: [
      { name: "Anatomy", image: "" },
      { name: "Biology", image: "" },
      { name: "Pathology", image: "" },
      { name: "Pharmacology", image: "" }
    ],
    universities: [
      { name: "Harvard Medical School", country: "USA", image: "" },
      { name: "Seoul National University", country: "South Korea", image: "" },
      { name: "Johns Hopkins University", country: "USA", image: "" },
      { name: "University of Oxford", country: "UK", image: "" },
      { name: "University of Tokyo", country: "Japan", image: "" }
    ]
  },
  {
    id: 3,
    name: "Mechanical Engineering",
    degree: "BEng",
    skills: [
      { name: "Thermodynamics", image: "" },
      { name: "CAD Design", image: "" },
      { name: "Fluid Mechanics", image: "" },
      { name: "Control Systems", image: "" }
    ],
    universities: [
      { name: "ETH Zurich", country: "Switzerland", image: "" },
      { name: "Stanford University", country: "USA", image: "" },
      { name: "MIT", country: "USA", image: "" },
      { name: "University of Michigan", country: "USA", image: "" },
      { name: "Technical University of Munich", country: "Germany", image: "" }
    ]
  },
  {
    id: 4,
    name: "Law",
    degree: "LLB",
    skills: [
      { name: "Legal Research", image: "" },
      { name: "Critical Thinking", image: "" },
      { name: "Negotiation", image: "" },
      { name: "Constitutional Law", image: "" }
    ],
    universities: [
      { name: "Yale Law School", country: "USA", image: "" },
      { name: "Cambridge University", country: "UK", image: "" },
      { name: "Harvard Law School", country: "USA", image: "" },
      { name: "University of Oxford", country: "UK", image: "" },
      { name: "National University of Singapore", country: "Singapore", image: "" }
    ]
  },
  {
    id: 5,
    name: "Architecture",
    degree: "BArch",
    skills: [
      { name: "Design Thinking", image: "" },
      { name: "3D Modeling", image: "" },
      { name: "Urban Planning", image: "" },
      { name: "Structural Design", image: "" }
    ],
    universities: [
      { name: "Politecnico di Milano", country: "Italy", image: "" },
      { name: "MIT", country: "USA", image: "" },
      { name: "Delft University of Technology", country: "Netherlands", image: "" },
      { name: "ETH Zurich", country: "Switzerland", image: "" },
      { name: "University of Tokyo", country: "Japan", image: "" }
    ]
  },
  {
    id: 6,
    name: "Civil Engineering",
    degree: "BEng",
    skills: [
      { name: "Structural Analysis", image: "" },
      { name: "Project Management", image: "" },
      { name: "Geotechnical Engineering", image: "" },
      { name: "Transportation Engineering", image: "" }
    ],
    universities: [
      { name: "Imperial College London", country: "UK", image: "" },
      { name: "University of Tokyo", country: "Japan", image: "" },
      { name: "MIT", country: "USA", image: "" },
      { name: "University of California, Berkeley", country: "USA", image: "" },
      { name: "Delft University of Technology", country: "Netherlands", image: "" }
    ]
  },
  {
    id: 7,
    name: "Psychology",
    degree: "BA",
    skills: [
      { name: "Behavioral Science", image: "" },
      { name: "Counseling", image: "" },
      { name: "Cognitive Psychology", image: "" },
      { name: "Research Methods", image: "" }
    ],
    universities: [
      { name: "University of Toronto", country: "Canada", image: "" },
      { name: "University College London", country: "UK", image: "" },
      { name: "Harvard University", country: "USA", image: "" },
      { name: "Stanford University", country: "USA", image: "" },
      { name: "University of Cambridge", country: "UK", image: "" }
    ]
  },
  {
    id: 8,
    name: "Economics",
    degree: "BSc",
    skills: [
      { name: "Data Analysis", image: "" },
      { name: "Microeconomics", image: "" },
      { name: "Macroeconomics", image: "" },
      { name: "Econometrics", image: "" }
    ],
    universities: [
      { name: "London School of Economics", country: "UK", image: "" },
      { name: "University of Chicago", country: "USA", image: "" },
      { name: "Harvard University", country: "USA", image: "" },
      { name: "Stanford University", country: "USA", image: "" },
      { name: "MIT", country: "USA", image: "" }
    ]
  },
  {
    id: 9,
    name: "Electrical Engineering",
    degree: "BEng",
    skills: [
      { name: "Circuit Design", image: "" },
      { name: "Electromagnetics", image: "" },
      { name: "Signal Processing", image: "" },
      { name: "Control Systems", image: "" }
    ],
    universities: [
      { name: "MIT", country: "USA", image: "" },
      { name: "Tsinghua University", country: "China", image: "" },
      { name: "Stanford University", country: "USA", image: "" },
      { name: "ETH Zurich", country: "Switzerland", image: "" },
      { name: "University of Tokyo", country: "Japan", image: "" }
    ]
  },
  {
    id: 10,
    name: "Aerospace Engineering",
    degree: "BEng",
    skills: [
      { name: "Aerodynamics", image: "" },
      { name: "Propulsion", image: "" },
      { name: "Flight Mechanics", image: "" },
      { name: "Space Systems", image: "" }
    ],
    universities: [
      { name: "Caltech", country: "USA", image: "" },
      { name: "TU Delft", country: "Netherlands", image: "" },
      { name: "MIT", country: "USA", image: "" },
      { name: "Georgia Tech", country: "USA", image: "" },
      { name: "University of Tokyo", country: "Japan", image: "" }
    ]
  },
  {
    id: 11,
    name: "Pharmacy",
    degree: "MPharm",
    skills: [
      { name: "Pharmacology", image: "" },
      { name: "Chemistry", image: "" },
      { name: "Drug Formulation", image: "" },
      { name: "Toxicology", image: "" }
    ],
    universities: [
      { name: "UCL School of Pharmacy", country: "UK", image: "" },
      { name: "Monash University", country: "Australia", image: "" },
      { name: "University of Toronto", country: "Canada", image: "" },
      { name: "University of Copenhagen", country: "Denmark", image: "" },
      { name: "University of Tokyo", country: "Japan", image: "" }
    ]
  },
  {
    id: 12,
    name: "Business Administration",
    degree: "BBA",
    skills: [
      { name: "Leadership", image: "" },
      { name: "Finance", image: "" },
      { name: "Marketing", image: "" },
      { name: "Strategic Management", image: "" }
    ],
    universities: [
      { name: "Harvard Business School", country: "USA", image: "" },
      { name: "INSEAD", country: "France", image: "" },
      { name: "London Business School", country: "UK", image: "" },
      { name: "Stanford Graduate School of Business", country: "USA", image: "" },
      { name: "Wharton School (University of Pennsylvania)", country: "USA", image: "" }
    ]
  },
  {
    id: 13,
    name: "Fine Arts",
    degree: "BFA",
    skills: [
      { name: "Painting", image: "" },
      { name: "Sculpture", image: "" },
      { name: "Art History", image: "" },
      { name: "Digital Art", image: "" }
    ],
    universities: [
      { name: "Rhode Island School of Design", country: "USA", image: "" },
      { name: "Royal College of Art", country: "UK", image: "" },
      { name: "Parsons School of Design", country: "USA", image: "" },
      { name: "School of the Art Institute of Chicago", country: "USA", image: "" },
      { name: "Central Saint Martins (UAL)", country: "UK", image: "" }
    ]
  },
  {
    id: 14,
    name: "Nursing",
    degree: "BSN",
    skills: [
      { name: "Patient Care", image: "" },
      { name: "Clinical Practice", image: "" },
      { name: "Pharmacology", image: "" },
      { name: "Health Assessment", image: "" }
    ],
    universities: [
      { name: "Johns Hopkins University", country: "USA", image: "" },
      { name: "University of Melbourne", country: "Australia", image: "" },
      { name: "University of Toronto", country: "Canada", image: "" },
      { name: "University of Washington", country: "USA", image: "" },
      { name: "King's College London", country: "UK", image: "" }
    ]
  },
  {
    id: 15,
    name: "Environmental Science",
    degree: "BSc",
    skills: [
      { name: "Ecology", image: "" },
      { name: "Sustainability", image: "" },
      { name: "Climate Modeling", image: "" },
      { name: "GIS (Geographic Info Systems)", image: "" }
    ],
    universities: [
      { name: "UC Berkeley", country: "USA", image: "" },
      { name: "University of Copenhagen", country: "Denmark", image: "" },
      { name: "ETH Zurich", country: "Switzerland", image: "" },
      { name: "University of Cambridge", country: "UK", image: "" },
      { name: "University of Tokyo", country: "Japan", image: "" }
    ]
  },
  {
    id: 16,
    name: "Education",
    degree: "BEd",
    skills: [
      { name: "Teaching Methods", image: "" },
      { name: "Pedagogy", image: "" },
      { name: "Curriculum Design", image: "" },
      { name: "Assessment Techniques", image: "" }
    ],
    universities: [
      { name: "University of Cambridge", country: "UK", image: "" },
      { name: "University of Sydney", country: "Australia", image: "" },
      { name: "Harvard University", country: "USA", image: "" },
      { name: "University of Toronto", country: "Canada", image: "" },
      { name: "Stanford University", country: "USA", image: "" }
    ]
  },
  {
    id: 17,
    name: "Linguistics",
    degree: "BA",
    skills: [
      { name: "Phonetics", image: "" },
      { name: "Syntax", image: "" },
      { name: "Semantics", image: "" },
      { name: "Sociolinguistics", image: "" }
    ],
    universities: [
      { name: "Stanford University", country: "USA", image: "" },
      { name: "Leiden University", country: "Netherlands", image: "" },
      { name: "MIT", country: "USA", image: "" },
      { name: "University of Cambridge", country: "UK", image: "" },
      { name: "University of Chicago", country: "USA", image: "" }
    ]
  },
  {
    id: 18,
    name: "Political Science",
    degree: "BA",
    skills: [
      { name: "Policy Analysis", image: "" },
      { name: "International Relations", image: "" },
      { name: "Comparative Politics", image: "" },
      { name: "Political Theory", image: "" }
    ],
    universities: [
      { name: "Sciences Po", country: "France", image: "" },
      { name: "Georgetown University", country: "USA", image: "" },
      { name: "Harvard University", country: "USA", image: "" },
      { name: "London School of Economics", country: "UK", image: "" },
      { name: "Stanford University", country: "USA", image: "" }
    ]
  }
];
