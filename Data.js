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
      { name: "Oxford", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/958px-Oxford-University-Circlet.svg.png" },
      { name: "Stanford University", country: "USA", image: "https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png" },
      { name: "ETH Zurich", country: "Switzerland", image: "https://upload.wikimedia.org/wikipedia/en/5/5a/University_of_Zurich_seal.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://lh3.googleusercontent.com/ci/AL18g_R0dCoaqxKXdAjhvzgz1eZJhQTXzDpAdYrXS4VJL30cfYvzfc4WJYrgoo5W0bKZSUBNX7xT96c" }
    ]
  },
  {
    id: 2,
    name: "Medicine",
    degree: "MD",
    skills: [
      { name: "Anatomy", image: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Heart_diagram-en.svg" },
      { name: "Biology", image: "https://upload.wikimedia.org/wikipedia/commons/e/e5/DNA_icon.svg" },
      { name: "Pathology", image: "https://upload.wikimedia.org/wikipedia/commons/8/82/Microscope_icon.svg" },
      { name: "Pharmacology", image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Prescription_Pill_Bottle.svg" }
    ],
    universities: [
      { name: "Harvard Medical School", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Harvard_shield-Medical_School.svg" },
      { name: "Seoul National University", country: "South Korea", image: "https://upload.wikimedia.org/wikipedia/en/c/cf/Seoul_national_university_emblem.svg" },
      { name: "Johns Hopkins University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Johns_Hopkins_University_seal.svg" },
      { name: "University of Oxford", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/University_of_Oxford_coat_of_arms.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Emblem_of_the_University_of_Tokyo.svg" }
    ]
  },
  {
    id: 3,
    name: "Mechanical Engineering",
    degree: "BEng",
    skills: [
      { name: "Thermodynamics", image: "https://upload.wikimedia.org/wikipedia/commons/9/92/Temperature_icon.svg" },
      { name: "CAD Design", image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/3D_modeling_icon.svg" },
      { name: "Fluid Mechanics", image: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Fluid_dynamics_icon.svg" },
      { name: "Control Systems", image: "https://upload.wikimedia.org/wikipedia/commons/6/60/Control_system_icon.svg" }
    ],
    universities: [
      { name: "ETH Zurich", country: "Switzerland", image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/ETH_Z%C3%BCrich_Logo_black.svg" },
      { name: "Stanford University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "University of Michigan", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/9/93/Seal_of_the_University_of_Michigan.svg" },
      { name: "Technical University of Munich", country: "Germany", image: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Logo_of_the_Technical_University_of_Munich.svg" }
    ]
  },
  {
    id: 4,
    name: "Law",
    degree: "LLB",
    skills: [
      { name: "Legal Research", image: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Scale_of_justice_icon.svg" },
      { name: "Critical Thinking", image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Brain_icon.svg" },
      { name: "Negotiation", image: "https://upload.wikimedia.org/wikipedia/commons/5/52/Handshake_icon.svg" },
      { name: "Constitutional Law", image: "https://upload.wikimedia.org/wikipedia/commons/2/24/Gavel_icon.svg" }
    ],
    universities: [
      { name: "Yale Law School", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/07/Yale_University_Shield_1.svg" },
      { name: "Cambridge University", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/University_of_Cambridge_coat_of_arms.svg" },
      { name: "Harvard Law School", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Harvard_shield-Law_School.svg" },
      { name: "University of Oxford", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/University_of_Oxford_coat_of_arms.svg" },
      { name: "National University of Singapore", country: "Singapore", image: "https://upload.wikimedia.org/wikipedia/en/b/b9/NUS_coat_of_arms.svg" }
    ]
  },
  {
    id: 5,
    name: "Architecture",
    degree: "BArch",
    skills: [
      { name: "Design Thinking", image: "https://upload.wikimedia.org/wikipedia/commons/8/87/Lightbulb_icon.svg" },
      { name: "3D Modeling", image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/3D_cube_icon.svg" },
      { name: "Urban Planning", image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/City_icon.svg" },
      { name: "Structural Design", image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Building_icon.svg" }
    ],
    universities: [
      { name: "Politecnico di Milano", country: "Italy", image: "https://upload.wikimedia.org/wikipedia/en/6/65/Politecnico_di_Milano_logo.svg" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "Delft University of Technology", country: "Netherlands", image: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Delft_University_of_Technology_logo.svg" },
      { name: "ETH Zurich", country: "Switzerland", image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/ETH_Z%C3%BCrich_Logo_black.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Emblem_of_the_University_of_Tokyo.svg" }
    ]
  },
  {
    id: 6,
    name: "Civil Engineering",
    degree: "BEng",
    skills: [
      { name: "Structural Analysis", image: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Bridge_icon.svg" },
      { name: "Project Management", image: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Checklist_icon.svg" },
      { name: "Geotechnical Engineering", image: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Soil_layers_icon.svg" },
      { name: "Transportation Engineering", image: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Road_icon.svg" }
    ],
    universities: [
      { name: "Imperial College London", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/9/95/Imperial_College_London_crest.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Emblem_of_the_University_of_Tokyo.svg" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "University of California, Berkeley", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Seal_of_University_of_California%2C_Berkeley.svg" },
      { name: "Delft University of Technology", country: "Netherlands", image: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Delft_University_of_Technology_logo.svg" }
    ]
  },
  {
    id: 7,
    name: "Psychology",
    degree: "BA",
    skills: [
      { name: "Behavioral Science", image: "https://upload.wikimedia.org/wikipedia/commons/3/39/Psychology_icon.svg" },
      { name: "Counseling", image: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Counseling_icon.svg" },
      { name: "Cognitive Psychology", image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Brain_icon.svg" },
      { name: "Research Methods", image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Science_icon.svg" }
    ],
    universities: [
      { name: "University of Toronto", country: "Canada", image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Coat_of_arms_of_the_University_of_Toronto.svg" },
      { name: "University College London", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/1/1f/UCL_logo.svg" },
      { name: "Harvard University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Harvard_shield-wreath.svg" },
      { name: "Stanford University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg" },
      { name: "University of Cambridge", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/University_of_Cambridge_coat_of_arms.svg" }
    ]
  },
  {
    id: 8,
    name: "Economics",
    degree: "BSc",
    skills: [
      { name: "Data Analysis", image: "https://upload.wikimedia.org/wikipedia/commons/3/38/Chart_icon.svg" },
      { name: "Microeconomics", image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Supply_demand_icon.svg" },
      { name: "Macroeconomics", image: "https://upload.wikimedia.org/wikipedia/commons/8/82/Globe_icon.svg" },
      { name: "Econometrics", image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Statistics_icon.svg" }
    ],
    universities: [
      { name: "London School of Economics", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/e/e4/LSE_Logo.svg" },
      { name: "University of Chicago", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/7/79/University_of_Chicago_shield.svg" },
      { name: "Harvard University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Harvard_shield-wreath.svg" },
      { name: "Stanford University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" }
    ]
  },
  {
    id: 9,
    name: "Electrical Engineering",
    degree: "BEng",
    skills: [
      { name: "Circuit Design", image: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Circuit_icon.svg" },
      { name: "Electromagnetics", image: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Electromagnetic_wave_icon.svg" },
      { name: "Signal Processing", image: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Waveform_icon.svg" },
      { name: "Control Systems", image: "https://upload.wikimedia.org/wikipedia/commons/6/60/Control_system_icon.svg" }
    ],
    universities: [
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "Tsinghua University", country: "China", image: "https://upload.wikimedia.org/wikipedia/en/e/e5/Tsinghua_University_Logo.svg" },
      { name: "Stanford University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg" },
      { name: "ETH Zurich", country: "Switzerland", image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/ETH_Z%C3%BCrich_Logo_black.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Emblem_of_the_University_of_Tokyo.svg" }
    ]
  },
  {
    id: 10,
    name: "Aerospace Engineering",
    degree: "BEng",
    skills: [
      { name: "Aerodynamics", image: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Airplane_icon.svg" },
      { name: "Propulsion", image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Rocket_icon.svg" },
      { name: "Flight Mechanics", image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Aircraft_icon.svg" },
      { name: "Space Systems", image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Satellite_icon.svg" }
    ],
    universities: [
      { name: "Caltech", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/3/34/Caltech_logo.svg" },
      { name: "TU Delft", country: "Netherlands", image: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Delft_University_of_Technology_logo.svg" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "Georgia Tech", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Georgia_Tech_seal.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Emblem_of_the_University_of_Tokyo.svg" }
    ]
  },
  {
    id: 11,
    name: "Pharmacy",
    degree: "MPharm",
    skills: [
      { name: "Pharmacology", image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Prescription_Pill_Bottle.svg" },
      { name: "Chemistry", image: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Chemical_flask_icon.svg" },
      { name: "Drug Formulation", image: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Mortar_and_pestle_icon.svg" },
      { name: "Toxicology", image: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Warning_icon.svg" }
    ],
    universities: [
      { name: "UCL School of Pharmacy", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/1/1f/UCL_logo.svg" },
      { name: "Monash University", country: "Australia", image: "https://upload.wikimedia.org/wikipedia/en/d/d6/Monash_University_logo.svg" },
      { name: "University of Toronto", country: "Canada", image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Coat_of_arms_of_the_University_of_Toronto.svg" },
      { name: "University of Copenhagen", country: "Denmark", image: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Seal_of_the_University_of_Copenhagen.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Emblem_of_the_University_of_Tokyo.svg" }
    ]
  },
  {
    id: 12,
    name: "Business Administration",
    degree: "BBA",
    skills: [
      { name: "Leadership", image: "https://upload.wikimedia.org/wikipedia/commons/a/a7/Leadership_icon.svg" },
      { name: "Finance", image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Dollar_sign_icon.svg" },
      { name: "Marketing", image: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Megaphone_icon.svg" },
      { name: "Strategic Management", image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Chess_piece_icon.svg" }
    ],
    universities: [
      { name: "Harvard Business School", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Harvard_shield-Business_School.svg" },
      { name: "INSEAD", country: "France", image: "https://upload.wikimedia.org/wikipedia/commons/1/1c/INSEAD_logo.svg" },
      { name: "London Business School", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/2/25/London_Business_School_logo.svg" },
      { name: "Stanford Graduate School of Business", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg" },
      { name: "Wharton School (University of Pennsylvania)", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/University_of_Pennsylvania_coat_of_arms.svg" }
    ]
  },
  {
    id: 13,
    name: "Fine Arts",
    degree: "BFA",
    skills: [
      { name: "Painting", image: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Paintbrush_icon.svg" },
      { name: "Sculpture", image: "https://upload.wikimedia.org/wikipedia/commons/d/df/Sculpture_icon.svg" },
      { name: "Art History", image: "https://upload.wikimedia.org/wikipedia/commons/5/57/Museum_icon.svg" },
      { name: "Digital Art", image: "https://upload.wikimedia.org/wikipedia/commons/2/20/Digital_art_icon.svg" }
    ],
    universities: [
      { name: "Rhode Island School of Design", country: "USA", image: "https://upload.wikimedia.org/wikipedia/en/3/37/Rhode_Island_School_of_Design_seal.svg" },
      { name: "Royal College of Art", country: "UK", image: "https://upload.wikimedia.org/wikipedia/en/d/d5/Royal_College_of_Art_logo.svg" },
      { name: "Parsons School of Design", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/9/9d/The_New_School_Logo.svg" },
      { name: "School of the Art Institute of Chicago", country: "USA", image: "https://upload.wikimedia.org/wikipedia/en/4/4d/School_of_the_Art_Institute_of_Chicago_logo.svg" },
      { name: "Central Saint Martins (UAL)", country: "UK", image: "https://upload.wikimedia.org/wikipedia/en/8/8f/University_of_the_Arts_London_logo.svg" }
    ]
  },
  {
    id: 14,
    name: "Nursing",
    degree: "BSN",
    skills: [
      { name: "Patient Care", image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Medical_cross_icon.svg" },
      { name: "Clinical Practice", image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Stethoscope_icon.svg" },
      { name: "Pharmacology", image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Prescription_Pill_Bottle.svg" },
      { name: "Health Assessment", image: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Clipboard_icon.svg" }
    ],
    universities: [
      { name: "Johns Hopkins University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Johns_Hopkins_University_seal.svg" },
      { name: "University of Melbourne", country: "Australia", image: "https://upload.wikimedia.org/wikipedia/en/0/0e/University_of_Melbourne_Coat_of_Arms.svg" },
      { name: "University of Toronto", country: "Canada", image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Coat_of_arms_of_the_University_of_Toronto.svg" },
      { name: "University of Washington", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Seal_of_the_University_of_Washington.svg" },
      { name: "King's College London", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/King%27s_College_London_logo.svg" }
    ]
  },
  {
    id: 15,
    name: "Environmental Science",
    degree: "BSc",
    skills: [
      { name: "Ecology", image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Leaf_icon.svg" },
      { name: "Sustainability", image: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Recycle_icon.svg" },
      { name: "Climate Modeling", image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Earth_icon.svg" },
      { name: "GIS (Geographic Info Systems)", image: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Map_icon.svg" }
    ],
    universities: [
      { name: "UC Berkeley", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Seal_of_University_of_California%2C_Berkeley.svg" },
      { name: "University of Copenhagen", country: "Denmark", image: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Seal_of_the_University_of_Copenhagen.svg" },
      { name: "ETH Zurich", country: "Switzerland", image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/ETH_Z%C3%BCrich_Logo_black.svg" },
      { name: "University of Cambridge", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/University_of_Cambridge_coat_of_arms.svg" },
      { name: "University of Tokyo", country: "Japan", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Emblem_of_the_University_of_Tokyo.svg" }
    ]
  },
  {
    id: 16,
    name: "Education",
    degree: "BEd",
    skills: [
      { name: "Teaching Methods", image: "https://upload.wikimedia.org/wikipedia/commons/2/22/Classroom_icon.svg" },
      { name: "Pedagogy", image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Book_icon.svg" },
      { name: "Curriculum Design", image: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Document_icon.svg" },
      { name: "Assessment Techniques", image: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Test_icon.svg" }
    ],
    universities: [
      { name: "University of Cambridge", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/University_of_Cambridge_coat_of_arms.svg" },
      { name: "University of Sydney", country: "Australia", image: "https://upload.wikimedia.org/wikipedia/en/3/37/University_of_Sydney_coat_of_arms.svg" },
      { name: "Harvard University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Harvard_shield-wreath.svg" },
      { name: "University of Toronto", country: "Canada", image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Coat_of_arms_of_the_University_of_Toronto.svg" },
      { name: "Stanford University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg" }
    ]
  },
  {
    id: 17,
    name: "Linguistics",
    degree: "BA",
    skills: [
      { name: "Phonetics", image: "https://upload.wikimedia.org/wikipedia/commons/d/de/Phonetics_icon.svg" },
      { name: "Syntax", image: "https://upload.wikimedia.org/wikipedia/commons/6/69/Grammar_icon.svg" },
      { name: "Semantics", image: "https://upload.wikimedia.org/wikipedia/commons/7/79/Language_icon.svg" },
      { name: "Sociolinguistics", image: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Communication_icon.svg" }
    ],
    universities: [
      { name: "Stanford University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg" },
      { name: "Leiden University", country: "Netherlands", image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Leiden_University_seal.svg" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "University of Cambridge", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/University_of_Cambridge_coat_of_arms.svg" },
      { name: "University of Chicago", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/7/79/University_of_Chicago_shield.svg" }
    ]
  },
  {
    id: 18,
    name: "Political Science",
    degree: "BA",
    skills: [
      { name: "Policy Analysis", image: "https://upload.wikimedia.org/wikipedia/commons/f/f5/Policy_document_icon.svg" },
      { name: "International Relations", image: "https://upload.wikimedia.org/wikipedia/commons/8/82/Globe_icon.svg" },
      { name: "Comparative Politics", image: "https://upload.wikimedia.org/wikipedia/commons/3/34/Flag_icon.svg" },
      { name: "Political Theory", image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Book_icon.svg" }
    ],
    universities: [
      { name: "Sciences Po", country: "France", image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Sciences_Po_signature.svg" },
      { name: "Georgetown University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Georgetown_University_seal.svg" },
      { name: "Harvard University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Harvard_shield-wreath.svg" },
      { name: "London School of Economics", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/e/e4/LSE_Logo.svg" },
      { name: "Stanford University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Seal_of_Leland_Stanford_Junior_University.svg" }
    ]
  }
];
