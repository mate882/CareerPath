const professions = [
  {
    name: "Computer Science",
    degree: "BSc",
    skills: [
      { name: "Programming", image: "prog.png" },
      { name: "Algorithms", image: "algo.png" }
    ],
    universities: [
      { name: "MIT", country: "USA", image: "mit.png", top: "51%", left: "24%" },
      { name: "Oxford", country: "UK", image: "oxford.png", top: "43%", left: "46.3%" }
    ],
    links: {
      link: "BScMap.html"
    }
  },
  {
    name: "Medicine",
    degree: "MD",
    skills: [
      { name: "Anatomy", image: "anat.png" },
      { name: "Biology", image: "bio.png" }
    ],
    universities: [
      { name: "Harvard Medical School", country: "USA", image: "harvard.png", top: "51%", left: "24%" },
      { name: "Seoul National University", country: "South Korea", image: "snu.png", top: "52%", left: "81%" }
    ],
    links: {
      link: "MedicineMap.html"
    }
  },
  {
    name: "Mechanical Engineering",
    degree: "BEng",
    skills: [
      { name: "Thermodynamics", image: "thermo.png" },
      { name: "CAD Design", image: "cad.png" }
    ],
    universities: [
      { name: "ETH Zurich", country: "Switzerland", image: "eth.png", top: "45%", left: "50%" },
      { name: "Stanford University", country: "USA", image: "stanford.png", top: "51%", left: "24%" }
    ],
    links: {
      link: "MechanicalMap.html"
    }
  },
  {
    name: "Law",
    degree: "LLB",
    skills: [
      { name: "Legal Research", image: "law.png" },
      { name: "Critical Thinking", image: "crit.png" }
    ],
    universities: [
      { name: "Yale Law School", country: "USA", image: "yale.png", top: "51%", left: "24%" },
      { name: "Cambridge University", country: "UK", image: "cambridge.png", top: "43%", left: "46.3%" }
    ],
    links: {
      link: "LawMap.html"
    }
  },
  {
    name: "Architecture",
    degree: "BArch",
    skills: [
      { name: "Design Thinking", image: "design.png" },
      { name: "3D Modeling", image: "3d.png" }
    ],
    universities: [
      { name: "Politecnico di Milano", country: "Italy", image: "polimi.png", top: "49%", left: "52%" },
      { name: "MIT", country: "USA", image: "mit.png", top: "51%", left: "24%" }
    ],
    links: {
      link: "ArchitectureMap.html"
    }
  },
  {
    name: "Civil Engineering",
    degree: "BEng",
    skills: [
      { name: "Structural Analysis", image: "struct.png" },
      { name: "Project Management", image: "proj.png" }
    ],
    universities: [
      { name: "Imperial College London", country: "UK", image: "imperial.png", top: "43%", left: "46.3%" },
      { name: "University of Tokyo", country: "Japan", image: "tokyo.png", top: "52%", left: "84%" }
    ],
    links: {
      link: "CivilMap.html"
    }
  },
  {
    name: "Psychology",
    degree: "BA",
    skills: [
      { name: "Behavioral Science", image: "beh.png" },
      { name: "Counseling", image: "counsel.png" }
    ],
    universities: [
      { name: "University of Toronto", country: "Canada", image: "utoronto.png", top: "47%", left: "29%" },
      { name: "University College London", country: "UK", image: "ucl.png", top: "43%", left: "46.3%" }
    ],
    links: {
      link: "PsychologyMap.html"
    }
  },
  {
    name: "Economics",
    degree: "BSc",
    skills: [
      { name: "Data Analysis", image: "data.png" },
      { name: "Microeconomics", image: "micro.png" }
    ],
    universities: [
      { name: "London School of Economics", country: "UK", image: "lse.png", top: "43%", left: "46.3%" },
      { name: "University of Chicago", country: "USA", image: "uchicago.png", top: "51%", left: "24%" }
    ],
    links: {
      link: "EconomicsMap.html"
    }
  },
  {
    name: "Electrical Engineering",
    degree: "BEng",
    skills: [
      { name: "Circuit Design", image: "circuit.png" },
      { name: "Electromagnetics", image: "em.png" }
    ],
    universities: [
      { name: "MIT", country: "USA", image: "mit.png", top: "51%", left: "24%" },
      { name: "Tsinghua University", country: "China", image: "tsinghua.png", top: "49%", left: "78%" }
    ],
    links: {
      link: "ElectricalMap.html"
    }
  },
  {
    name: "Aerospace Engineering",
    degree: "BEng",
    skills: [
      { name: "Aerodynamics", image: "aero.png" },
      { name: "Propulsion", image: "prop.png" }
    ],
    universities: [
      { name: "Caltech", country: "USA", image: "caltech.png", top: "51%", left: "24%" },
      { name: "TU Delft", country: "Netherlands", image: "tudelft.png", top: "45%", left: "49%" }
    ],
    links: {
      link: "AerospaceMap.html"
    }
  },
  {
    name: "Pharmacy",
    degree: "MPharm",
    skills: [
      { name: "Pharmacology", image: "pharma.png" },
      { name: "Chemistry", image: "chem.png" }
    ],
    universities: [
      { name: "UCL School of Pharmacy", country: "UK", image: "uclpharm.png", top: "43%", left: "46.3%" },
      { name: "Monash University", country: "Australia", image: "monash.png", top: "67%", left: "86%" }
    ],
    links: {
      link: "PharmacyMap.html"
    }
  },
  {
    name: "Business Administration",
    degree: "BBA",
    skills: [
      { name: "Leadership", image: "lead.png" },
      { name: "Finance", image: "fin.png" }
    ],
    universities: [
      { name: "Harvard Business School", country: "USA", image: "harvardbiz.png", top: "51%", left: "24%" },
      { name: "INSEAD", country: "France", image: "insead.png", top: "47%", left: "49%" }
    ],
    links: {
      link: "BusinessMap.html"
    }
  },
  {
    name: "Fine Arts",
    degree: "BFA",
    skills: [
      { name: "Painting", image: "paint.png" },
      { name: "Sculpture", image: "sculpt.png" }
    ],
    universities: [
      { name: "Rhode Island School of Design", country: "USA", image: "risd.png", top: "51%", left: "24%" },
      { name: "Royal College of Art", country: "UK", image: "rca.png", top: "43%", left: "46.3%" }
    ],
    links: {
      link: "FineArtsMap.html"
    }
  },
  {
    name: "Nursing",
    degree: "BSN",
    skills: [
      { name: "Patient Care", image: "care.png" },
      { name: "Clinical Practice", image: "clinic.png" }
    ],
    universities: [
      { name: "Johns Hopkins University", country: "USA", image: "jhu.png", top: "51%", left: "24%" },
      { name: "University of Melbourne", country: "Australia", image: "melbourne.png", top: "67%", left: "86%" }
    ],
    links: {
      link: "NursingMap.html"
    }
  },
  {
    name: "Environmental Science",
    degree: "BSc",
    skills: [
      { name: "Ecology", image: "eco.png" },
      { name: "Sustainability", image: "sustain.png" }
    ],
    universities: [
      { name: "UC Berkeley", country: "USA", image: "berkeley.png", top: "51%", left: "24%" },
      { name: "University of Copenhagen", country: "Denmark", image: "copenhagen.png", top: "43%", left: "50%" }
    ],
    links: {
      link: "EnvironmentMap.html"
    }
  },
  {
    name: "Education",
    degree: "BEd",
    skills: [
      { name: "Teaching Methods", image: "teach.png" },
      { name: "Pedagogy", image: "pedagogy.png" }
    ],
    universities: [
      { name: "University of Cambridge", country: "UK", image: "cambridge.png", top: "43%", left: "46.3%" },
      { name: "University of Sydney", country: "Australia", image: "sydney.png", top: "67%", left: "86%" }
    ],
    links: {
      link: "EducationMap.html"
    }
  },
  {
    name: "Linguistics",
    degree: "BA",
    skills: [
      { name: "Phonetics", image: "phon.png" },
      { name: "Syntax", image: "syntax.png" }
    ],
    universities: [
      { name: "Stanford University", country: "USA", image: "stanford.png", top: "51%", left: "24%" },
      { name: "Leiden University", country: "Netherlands", image: "leiden.png", top: "45%", left: "49%" }
    ],
    links: {
      link: "LinguisticsMap.html"
    }
  },
  {
    name: "Political Science",
    degree: "BA",
    skills: [
      { name: "Master", image: "policy.png" },
      { name: "International Relations", image: "intl.png" }
    ],
    universities: [
      { name: "Sciences Po", country: "France", image: "sciencespo.png", top: "47%", left: "49%" },
      { name: "Georgetown University", country: "USA", image: "georgetown.png", top: "51%", left: "24%" }
    ],
    links: {
      link: "PoliticalMap.html"
    }
  }
];

