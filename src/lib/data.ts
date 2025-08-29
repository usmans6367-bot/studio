export type Subject = {
  name: string;
  chapters: {
    name: string;
    completed: number;
  }[];
};

export const syllabus: Subject[] = [
  {
    name: "Mathematics",
    chapters: [
      { name: "Algebra", completed: 85 },
      { name: "Geometry", completed: 60 },
      { name: "Trigonometry", completed: 45 },
      { name: "Calculus", completed: 20 },
    ],
  },
  {
    name: "Physics",
    chapters: [
      { name: "Mechanics", completed: 95 },
      { name: "Optics", completed: 75 },
      { name: "Thermodynamics", completed: 50 },
      { name: "Electromagnetism", completed: 30 },
    ],
  },
  {
    name: "Chemistry",
    chapters: [
      { name: "Organic Chemistry", completed: 70 },
      { name: "Inorganic Chemistry", completed: 80 },
      { name: "Physical Chemistry", completed: 55 },
    ],
  },
  {
    name: "Computer Science",
    chapters: [
      { name: "Data Structures", completed: 100 },
      { name: "Algorithms", completed: 90 },
      { name: "Database Systems", completed: 88 },
      { name: "Operating Systems", completed: 75 },
    ],
  },
];

export const reetMainsSciMathsSyllabus: Subject[] = [
  {
    name: "Physics",
    chapters: [
        { name: "Light", completed: 0 },
        { name: "Force & Laws of Motion", completed: 0 },
        { name: "Work & Energy", completed: 0 },
        { name: "Gravitation", completed: 0 },
        { name: "Electricity & Magnetism", completed: 0 },
        { name: "Sound", completed: 0 },
        { name: "Universe", completed: 0 },
    ]
  },
  {
    name: "Chemistry",
    chapters: [
        { name: "Chemical Reactions, Equations & Types", completed: 0 },
        { name: "Acids, Bases & Salts", completed: 0 },
        { name: "Metals & Non-Metals", completed: 0 },
        { name: "Carbon & its Compounds", completed: 0 },
        { name: "Structure of Atom", completed: 0 },
    ]
  },
  {
    name: "Biology",
    chapters: [
        { name: "Tissues", completed: 0 },
        { name: "Control & Coordination", completed: 0 },
        { name: "Reproduction in Organisms", completed: 0 },
        { name: "Heredity & Evolution", completed: 0 },
        { name: "Life Processes", completed: 0 },
        { name: "Natural Resources", completed: 0 },
        { name: "Human-Health & Diseases", completed: 0 },
    ]
  },
  {
    name: "Maths",
    chapters: [
        { name: "Indices", completed: 0 },
        { name: "Algebra Expressions", completed: 0 },
        { name: "Factors", completed: 0 },
        { name: "Equations", completed: 0 },
        { name: "Square & Square Root", completed: 0 },
        { name: "Cube & Cube Root", completed: 0 },
        { name: "Simple Interest", completed: 0 },
        { name: "Compound Interest", completed: 0 },
        { name: "Ratio And Proportion", completed: 0 },
        { name: "Percentage", completed: 0 },
        { name: "Lines And Angles", completed: 0 },
        { name: "Plane Figures", completed: 0 },
        { name: "Area & Perimeter", completed: 0 },
        { name: "Surface Area &Volume", completed: 0 },
        { name: "Statics", completed: 0 },
        { name: "Graphs", completed: 0 },
        { name: "Probability", completed: 0 },
        { name: "Pedagogy", completed: 0 },
    ]
  }
];

export const dailyUpdates = [
  {
    title: "New Quiz on Algebra",
    description: "A new quiz has been added to the Mathematics section. Test your skills!",
    time: "2h ago",
  },
  {
    title: "Video Lecture on Optics",
    description: "A detailed video lecture on wave optics is now available in the Physics section.",
    time: "1d ago",
  },
  {
    title: "Notes for Organic Chemistry Updated",
    description: "The notes for the 'Hydrocarbons' chapter have been updated with more examples.",
    time: "2d ago",
  },
];

export const progressData = [
  { subject: 'Mathematics', completed: 52, },
  { subject: 'Physics', completed: 62, },
  { subject: 'Chemistry', completed: 68, },
  { subject: 'Computer Sci', completed: 88, },
];

export const contentFilters = {
  subjects: ["Mathematics", "Physics", "Chemistry", "Computer Science"],
  topics: {
    "Mathematics": ["Algebra", "Geometry", "Calculus"],
    "Physics": ["Mechanics", "Optics", "Thermodynamics"],
    "Chemistry": ["Organic", "Inorganic", "Physical"],
    "Computer Science": ["Data Structures", "Algorithms", "Databases"],
  },
  difficulty: ["Beginner", "Intermediate", "Advanced"],
};
