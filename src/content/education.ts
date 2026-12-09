export type Doc = { label: string; images: string[]; download?: string; note?: string };
export type Education = {
  id: string; short: string; degree: string; institution: string; board: string; duration: string;
  score: string; scoreLabel: string; verifiedNote?: string;
  subjects: string[]; achievements: string[]; outcomes: string[];
  semesters?: { name: string; exam: string; percentage: string; sgpa: string; cgpa: string }[];
  marks?: { subject: string; obtained: number; max: number }[];
  document: Doc;
};

const redacted = "Government IDs, register numbers, date of birth, parents' names, photo and QR codes are blacked out in this public copy.";

export const education: Education[] = [
  {
    id: "sslc", short: "SSLC", degree: "Secondary School Leaving Certificate",
    institution: "Surya Narayana High School, Bisalakoppa, Sirsi", board: "Karnataka State Board",
    duration: "2018–2021", score: "93%", scoreLabel: "Percentage",
    verifiedNote: "Marksheet total: 586 of 625 (93.76%).",
    subjects: ["Kannada", "English", "Hindi", "Mathematics", "Science", "Social Science"],
    marks: [
      { subject: "Kannada", obtained: 118, max: 125 }, { subject: "English", obtained: 96, max: 100 },
      { subject: "Hindi", obtained: 98, max: 100 }, { subject: "Mathematics", obtained: 88, max: 100 },
      { subject: "Science", obtained: 94, max: 100 }, { subject: "Social Science", obtained: 92, max: 100 },
    ],
    achievements: ["Scored 98/100 in Hindi and 96/100 in English."],
    outcomes: ["A broad school foundation across mathematics, science, social science and three languages."],
    document: { label: "SSLC marks statement", images: ["/images/docs/sslc-1.webp"], download: "/docs/sslc-marksheet-redacted.pdf", note: redacted },
  },
  {
    id: "puc", short: "PUC", degree: "Pre-University Course",
    institution: "Shree Marikamba Government PU College, Sirsi", board: "Karnataka State Board",
    duration: "2021–2023", score: "87.3%", scoreLabel: "Percentage",
    verifiedNote: "Marksheet total: 530 of 600 (88.33%).",
    subjects: ["Kannada", "English", "Economics", "Business Studies", "Accountancy", "Computer Science"],
    marks: [
      { subject: "Kannada", obtained: 82, max: 100 }, { subject: "English", obtained: 83, max: 100 },
      { subject: "Economics", obtained: 93, max: 100 }, { subject: "Business Studies", obtained: 85, max: 100 },
      { subject: "Accountancy", obtained: 96, max: 100 }, { subject: "Computer Science", obtained: 91, max: 100 },
    ],
    achievements: ["Scored 96/100 in Accountancy and 91/100 in Computer Science."],
    outcomes: ["Commerce fundamentals alongside a first formal course in computer science."],
    document: { label: "PUC marks statement", images: ["/images/docs/puc-1.webp"], download: "/docs/puc-marksheet-redacted.pdf", note: redacted },
  },
  {
    id: "bca", short: "BCA", degree: "Bachelor of Computer Applications",
    institution: "JMJ BCA College, Chipgi, Sirsi", board: "Karnataka University, Dharwad",
    duration: "2023–2026", score: "9.02/10", scoreLabel: "CGPA",
    subjects: ["Data Structures and Algorithms", "DBMS", "Operating Systems", "Computer Networks", "Software Engineering", "OOP", "Web Technologies", "Computer Organization and Architecture", "Python Programming", "Java", "PHP and MySQL", "Cloud Computing", "Cyber Security", "Artificial Intelligence and Applications", "Data Science fundamentals"],
    semesters: [
      { name: "Semester I", exam: "Feb 2024", percentage: "86.00%", sgpa: "8.76", cgpa: "8.76" },
      { name: "Semester II", exam: "Jul 2024", percentage: "85.47%", sgpa: "8.77", cgpa: "8.76" },
      { name: "Semester III", exam: "Jan 2025", percentage: "87.00%", sgpa: "9.02", cgpa: "—" },
      { name: "Semester IV", exam: "Jul 2025", percentage: "86.13%", sgpa: "8.94", cgpa: "8.87" },
      { name: "Semester V", exam: "Jan 2026", percentage: "89.85%", sgpa: "9.13", cgpa: "8.92" },
      { name: "Semester VI", exam: "Jun 2026", percentage: "93.67%", sgpa: "9.56", cgpa: "9.02" },
    ],
    achievements: ["Graduated with a CGPA of 9.02/10, classed as Distinction.", "SGPA rose to 9.56 in the final semester.", "100/100 in PHP and MySQL (Semester VI)."],
    outcomes: ["Programming in Python, Java and PHP.", "Database design with DBMS and MySQL.", "Software engineering, algorithms, operating systems and networking fundamentals."],
    document: { label: "BCA statements of marks, semesters I–VI", images: [1, 2, 3, 4, 5, 6].map((n) => `/images/docs/bca-${n}.webp`), download: "/docs/bca-marksheet-redacted.pdf", note: redacted },
  },
];
