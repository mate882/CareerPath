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
      { name: "University of Oxford", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/1636px-Oxford-University-Circlet.svg.png" },
      { name: "Stanford University", country: "USA", image: "https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.pnghttps://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png" },
      { name: "ETH Zurich", country: "Switzerland", image: "https://images.seeklogo.com/logo-png/47/2/eth-zurich-logo-png_seeklogo-472961.png" },
      { name: "University of Tokyo", country: "Japan", image: "https://lh3.googleusercontent.com/ci/AL18g_R0dCoaqxKXdAjhvzgz1eZJhQTXzDpAdYrXS4VJL30cfYvzfc4WJYrgoo5W0bKZSUBNX7xT96c" }
    ]
  },
  {
    id: 2,
    name: "Medicine",
    degree: "MD",
    skills: [
      { name: "Anatomy", image: "https://www.shutterstock.com/image-vector/anatomy-line-logo-icon-design-600nw-2274020993.jpg" },
      { name: "Biology", image: "https://static.vecteezy.com/system/resources/previews/052/212/067/non_2x/the-logo-for-biology-free-vector.jpg" },
      { name: "Pathology", image: "https://static.vecteezy.com/system/resources/thumbnails/021/741/289/small/the-logo-for-a-science-laboratory-is-called-a-microscope-vector.jpg" },
      { name: "Pharmacology", image: "https://www.shutterstock.com/image-vector/bio-drug-care-technology-logo-260nw-2392630529.jpg" }
    ],
    universities: [
      { name: "Harvard Medical School", country: "USA", image: "https://identityguide.hms.harvard.edu/sites/default/files/assets/logo_page/framed_hms_logo.png" },
      { name: "Seoul National University", country: "South Korea", image: "https://upload.wikimedia.org/wikipedia/en/thumb/7/77/Seoul_national_university_emblem.svg/1160px-Seoul_national_university_emblem.svg.png" },
      { name: "Johns Hopkins University", country: "USA", image: "https://crystalpng.com/wp-content/uploads/2025/01/johns-hopkins-university-logo-in-circle.png" },
      { name: "University of Oxford", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/1636px-Oxford-University-Circlet.svg.png" },
      { name: "University of Tokyo", country: "Japan", image: "https://lh3.googleusercontent.com/ci/AL18g_R0dCoaqxKXdAjhvzgz1eZJhQTXzDpAdYrXS4VJL30cfYvzfc4WJYrgoo5W0bKZSUBNX7xT96c" }
    ]
  },
  {
    id: 3,
    name: "Mechanical Engineering",
    degree: "BEng",
    skills: [
      { name: "Thermodynamics", image: "https://cdn-icons-png.flaticon.com/512/6813/6813621.png" },
      { name: "CAD Design", image: "https://www.shutterstock.com/image-vector/3d-modeling-icon-premium-style-600nw-1242328957.jpg" },
      { name: "Fluid Mechanics", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGDBWZuvBqVBIW4ObHqo-uDC-5Rsvf8Er3rw&s" },
      { name: "Control Systems", image: "https://www.lucymaddison.com/wp-content/uploads/2018/03/control-systems-logos2.jpg" }
    ],
    universities: [
      { name: "ETH Zurich", country: "Switzerland", image: "https://images.seeklogo.com/logo-png/47/2/eth-zurich-logo-png_seeklogo-472961.png" },
      { name: "Stanford University", country: "USA", image: "https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.pnghttps://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "University of Michigan", country: "USA", image: "https://brand.umich.edu/assets/brand/style-guide/logo-guidelines/U-M_Logo-Hex.png" },
      { name: "Technical University of Munich", country: "Germany", image: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Logo_of_the_Technical_University_of_Munich.svg" }
    ]
  },
  {
    id: 4,
    name: "Law",
    degree: "LLB",
    skills: [
      { name: "Legal Research", image: "https://img.freepik.com/premium-vector/legal-research-icon-vector-image-can-be-used-legal-services_120816-309706.jpg" },
      { name: "Critical Thinking", image: "https://cdn-icons-png.flaticon.com/512/9631/9631082.png" },
      { name: "Negotiation", image: "https://www.shutterstock.com/image-vector/negotiation-vector-icon-jpeg-eps-260nw-457481341.jpg" },
      { name: "Constitutional Law", image: "https://thumbs.dreamstime.com/b/constitutional-law-icon-trendy-modern-flat-linear-vector-consti-white-background-thin-line-justice-collection-editable-130954508.jpg" }
    ],
    universities: [
      { name: "Yale Law School", country: "USA", image: "https://upload.wikimedia.org/wikipedia/en/e/e6/Yale_Law_School_%28coat_of_arms%29.png" },
      { name: "Cambridge University", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/University_of_Cambridge_logo.png" },
      { name: "Harvard Law School", country: "USA", image: "https://upload.wikimedia.org/wikipedia/en/7/79/Harvard_Law_School_shield_2021.svg" },
      { name: "University of Oxford", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/1636px-Oxford-University-Circlet.svg.png" },
      { name: "National University of Singapore", country: "Singapore", image: "https://nus.edu.sg/images/default-source/identity-images/NUS_logo_full-horizontal.jpg" }
    ]
  },
  {
    id: 5,
    name: "Architecture",
    degree: "BArch",
    skills: [
      { name: "Design Thinking", image: "https://www.shutterstock.com/image-vector/creative-idea-flat-line-icon-600nw-2470397429.jpg" },
      { name: "3D Modeling", image: "https://www.shutterstock.com/image-vector/3d-modeling-icon-premium-style-600nw-1242328957.jpg" },
      { name: "Urban Planning", image: "https://img.freepik.com/premium-vector/urban-planning-city-park-town-logo-design-template_523404-555.jpg?semt=ais_hybrid&w=740&q=80" },
      { name: "Structural Design", image: "https://www.shutterstock.com/image-vector/black-white-modern-buildings-vector-260nw-1739916557.jpg" }
    ],
    universities: [
      { name: "Politecnico di Milano", country: "Italy", image: "https://upload.wikimedia.org/wikipedia/en/b/be/Logo_Politecnico_Milano.png" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "Delft University of Technology", country: "Netherlands", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi_LayEoUAHkoNZoNkVR7rIpdMBySVXOU2nQ&s" },
      { name: "ETH Zurich", country: "Switzerland", image: "https://images.seeklogo.com/logo-png/47/2/eth-zurich-logo-png_seeklogo-472961.png" },
      { name: "University of Tokyo", country: "Japan", image: "https://lh3.googleusercontent.com/ci/AL18g_R0dCoaqxKXdAjhvzgz1eZJhQTXzDpAdYrXS4VJL30cfYvzfc4WJYrgoo5W0bKZSUBNX7xT96c" }
    ]
  },
  {
    id: 6,
    name: "Civil Engineering",
    degree: "BEng",
    skills: [
      { name: "Structural Analysis", image: "https://st2.depositphotos.com/1439888/11199/i/450/depositphotos_111995944-stock-photo-structural-analysis-concept-on-the.jpg" },
      { name: "Project Management", image: "https://media.istockphoto.com/id/1286858263/vector/project-management-icon-clipboard-with-gear-isolated-icon-vector-illustration.jpg?s=612x612&w=0&k=20&c=2YrEtPB8_6-r-HJmiskFY9OVAI2T8XcH43nMKjjfD7c=" },
      { name: "Geotechnical Engineering", image: "https://becomeacivilengineer.com/wp-content/uploads/2017/09/engineering-geotechnical1.jpg" },
      { name: "Transportation Engineering", image: "https://becomeacivilengineer.com/wp-content/uploads/2017/09/engineering-transportation1.jpg" }
    ],
    universities: [
      { name: "Imperial College London", country: "UK", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyCoSjqCokGRUkmQlPkrbz8VaSJzFNlU5zaA&s" },
      { name: "University of Tokyo", country: "Japan", image: "https://lh3.googleusercontent.com/ci/AL18g_R0dCoaqxKXdAjhvzgz1eZJhQTXzDpAdYrXS4VJL30cfYvzfc4WJYrgoo5W0bKZSUBNX7xT96c" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "University of California, Berkeley", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Seal_of_University_of_California%2C_Berkeley.svg/1200px-Seal_of_University_of_California%2C_Berkeley.svg.png" },
      { name: "Delft University of Technology", country: "Netherlands", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi_LayEoUAHkoNZoNkVR7rIpdMBySVXOU2nQ&s" }
    ]
  },
  {
    id: 7,
    name: "Psychology",
    degree: "BA",
    skills: [
      { name: "Behavioral Science", image: "https://cdn.dribbble.com/userupload/23078661/file/still-a67861da9b6eed7e6e9e8096f80b9a75.gif?resize=400x0" },
      { name: "Counseling", image: "https://img.freepik.com/premium-vector/logo-typeface-counseling-vector-illustration_1249925-5645.jpg?w=360" },
      { name: "Cognitive Psychology", image: "https://www.creativefabrica.com/wp-content/uploads/2022/03/06/Cognitive-Psychology-icon-Graphics-26544336-1.jpg" },
      { name: "Research Methods", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-8SfdWa6PnyJOOerao7Y0xEcM2N3ShH6Khw&s" }
    ],
    universities: [
      { name: "University of Toronto", country: "Canada", image: "https://upload.wikimedia.org/wikipedia/en/thumb/0/04/Utoronto_coa.svg/1200px-Utoronto_coa.svg.png" },
      { name: "University College London", country: "UK", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0yiRvwmIWo2Ryt-t9IBafaFFTfG1Df_n3cg&s" },
      { name: "Harvard University", country: "USA", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ43CTWbPBcK3eN9o9fN4UNw87KOG01EWNOmA&s" },
      { name: "Stanford University", country: "USA", image: "https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.pnghttps://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png" },
      { name: "University of Cambridge", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/University_of_Cambridge_logo.png" }
    ]
  },
  {
    id: 8,
    name: "Economics",
    degree: "BSc",
    skills: [
      { name: "Data Analysis", image: "https://img.freepik.com/free-vector/creative-data-logo-template_23-2149217525.jpg?semt=ais_hybrid&w=740&q=80" },
      { name: "Microeconomics", image: "https://thumbs.dreamstime.com/b/microeconomics-stamp-seal-watermark-distress-style-blue-vector-rubber-print-tag-retro-texture-scratched-textured-138355831.jpg" },
      { name: "Macroeconomics", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT0CTxsZRk-xtR9VmDKL9_qgDHHNtVLnsM9g&s" },
      { name: "Econometrics", image: "https://thumbs.dreamstime.com/b/econometrics-text-red-round-grungy-stamp-texture-218430631.jpg" }
    ],
    universities: [
      { name: "London School of Economics", country: "UK", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/LSE_Logo.svg/1200px-LSE_Logo.svg.png" },
      { name: "University of Chicago", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/c/cd/University_of_Chicago_Coat_of_arms.png" },
      { name: "Harvard University", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/2/25/Harvard_University_shield.png" },
      { name: "Stanford University", country: "USA", image: "https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.pnghttps://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" }
    ]
  },
  {
    id: 9,
    name: "Electrical Engineering",
    degree: "BEng",
    skills: [
      { name: "Circuit Design", image: "https://static.vecteezy.com/system/resources/previews/002/498/924/non_2x/circuit-logo-design-free-vector.jpg" },
      { name: "Electromagnetics", image: "https://www.shutterstock.com/image-vector/electromagnetism-glyph-icon-electromagnetic-force-260nw-1511379080.jpg" },
      { name: "Signal Processing", image: "https://signalprocessingsociety.org/sites/default/files/uploads/images/logos/New_SPS_Logos/Color/RGB/SPS_Logo_Color_RGB.jpg" },
      { name: "Control Systems", image: "https://www.lucymaddison.com/wp-content/uploads/2018/03/control-systems-logos2.jpg" }
    ],
    universities: [
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "Tsinghua University", country: "China", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Tsinghua_University_Logo.svg/2048px-Tsinghua_University_Logo.svg.png" },
      { name: "Stanford University", country: "USA", image: "https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.pnghttps://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png" },
      { name: "ETH Zurich", country: "Switzerland", image: "https://images.seeklogo.com/logo-png/47/2/eth-zurich-logo-png_seeklogo-472961.png" },
      { name: "University of Tokyo", country: "Japan", image: "https://lh3.googleusercontent.com/ci/AL18g_R0dCoaqxKXdAjhvzgz1eZJhQTXzDpAdYrXS4VJL30cfYvzfc4WJYrgoo5W0bKZSUBNX7xT96c" }
    ]
  },
  {
    id: 10,
    name: "Aerospace Engineering",
    degree: "BEng",
    skills: [
      { name: "Aerodynamics", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvcdWhusoVdv0Fw2hf8iG36Ls72J3PcoSw8w&s" },
      { name: "Propulsion", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSq1qxeIDWp1KJ-Y8caLMrIiW26nPBO3peYMw&s" },
      { name: "Flight Mechanics", image: "https://img.freepik.com/premium-vector/aircraft-mechanic-svg-design_858431-4370.jpg?semt=ais_hybrid&w=740&q=80" },
      { name: "Space Systems", image: "https://spacesystems.uk/wp-content/uploads/2023/12/output-onlinepngtools.png" }
    ],
    universities: [
      { name: "Caltech", country: "USA", image: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a4/Seal_of_the_California_Institute_of_Technology.svg/250px-Seal_of_the_California_Institute_of_Technology.svg.png" },
      { name: "TU Delft", country: "Netherlands", image: "https://www.mediamatic.net/en/media/inline/2016/12/14/undefined-624542607.png" },
      { name: "MIT", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/MIT_logo.svg" },
      { name: "Georgia Tech", country: "USA", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Georgia_Tech_Yellow_Jackets_logo.svg/1200px-Georgia_Tech_Yellow_Jackets_logo.svg.png" },
      { name: "University of Tokyo", country: "Japan", image: "https://lh3.googleusercontent.com/ci/AL18g_R0dCoaqxKXdAjhvzgz1eZJhQTXzDpAdYrXS4VJL30cfYvzfc4WJYrgoo5W0bKZSUBNX7xT96c" }
    ]
  },
];
