
export type AcademicDocument = {
  label: string;
  images: string[];
  download?: string;
};

export type SubjectMark = {
  subject: string;
  obtained: number;
  maximum: number;
};

export type SemesterResult = {
  name: string;
  exam: string;
  percentage: string;
  sgpa: string;
  cgpa: string;
};

export type AcademicCategory = {
  category: string;
  subjects: string[];
};

export type Education = {
  id: string;
  short: string;
  degree: string;

  institution: string;
  board: string;
  duration: string;

  result: {
    value: string;
    label: string;
    marksheetTotal?: string;
    classification?: string;
  };

  academicProfile: {
    subjects: string[];
    categories?: AcademicCategory[];
  };

  performance: {
    achievements: string[];
    highlights: string[];
    marks?: SubjectMark[];
    semesters?: SemesterResult[];
  };

  learningOutcomes: string[];

  document: AcademicDocument;
};

const privacyNote =
  "Government IDs, register numbers, date of birth, parents' names, photograph and QR codes are redacted in this public copy.";

export const education: Education[] = [
  {
    id: "sslc",
    short: "SSLC",
    degree: "Secondary School Leaving Certificate",

    institution: "Surya Narayana High School, Bisalakoppa, Sirsi",
    board: "Karnataka State Board",
    duration: "2018–2021",

    result: {
      value: "93.76%",
      label: "Percentage",
      marksheetTotal: "586 / 625",
      },

    academicProfile: {
      subjects: [
        "Kannada",
        "English",
        "Hindi",
        "Mathematics",
        "Science",
        "Social Science",
      ],
    },

    performance: {
      achievements: [
        "Scored 98/100 in Hindi.",
        "Scored 96/100 in English.",
      ],

      highlights: [
        "Studied six core subjects across languages, mathematics, science and social sciences.",
        "Developed foundational knowledge in quantitative reasoning, communication and general sciences.",
      ],

      marks: [
        { subject: "Kannada", obtained: 118, maximum: 125 },
        { subject: "English", obtained: 96, maximum: 100 },
        { subject: "Hindi", obtained: 98, maximum: 100 },
        { subject: "Mathematics", obtained: 88, maximum: 100 },
        { subject: "Science", obtained: 94, maximum: 100 },
        { subject: "Social Science", obtained: 92, maximum: 100 },
      ],
    },

    learningOutcomes: [
      "Established a foundation in mathematics and scientific concepts.",
      "Developed written and language communication skills.",
      "Gained foundational knowledge of social sciences and general studies.",
    ],

    document: {
      label: "SSLC Marks Statement",
      images: ["/images/docs/SSLC.png"],
      download: "/docs/SSLC_Marksheet.pdf",
    },
  },

  {
    id: "puc",
    short: "PUC",
    degree: "Pre-University Course",

    institution: "Shree Marikamba Government PU College, Sirsi",
    board: "Karnataka State Board",
    duration: "2021–2023",

    result: {
      value: "88.33%",
      label: "Percentage",
      marksheetTotal: "530 / 600",
      },

    academicProfile: {
      subjects: [
        "Kannada",
        "English",
        "Economics",
        "Business Studies",
        "Accountancy",
        "Computer Science",
      ],

      categories: [
        {
          category: "Languages",
          subjects: ["Kannada", "English"],
        },
        {
          category: "Commerce",
          subjects: [
            "Economics",
            "Business Studies",
            "Accountancy",
          ],
        },
        {
          category: "Computer Science",
          subjects: ["Computer Science"],
        },
      ],
    },

    performance: {
      achievements: [
        "Scored 96/100 in Accountancy.",
        "Scored 93/100 in Economics.",
        "Scored 91/100 in Computer Science.",
      ],

      highlights: [
        "Studied commerce subjects alongside computer science.",
        "Built an academic foundation combining business concepts, accounting and computing.",
      ],

      marks: [
        { subject: "Kannada", obtained: 82, maximum: 100 },
        { subject: "English", obtained: 83, maximum: 100 },
        { subject: "Economics", obtained: 93, maximum: 100 },
        { subject: "Business Studies", obtained: 85, maximum: 100 },
        { subject: "Accountancy", obtained: 96, maximum: 100 },
        { subject: "Computer Science", obtained: 91, maximum: 100 },
      ],
    },

    learningOutcomes: [
      "Developed foundational understanding of accounting and financial concepts.",
      "Studied economic principles and business operations.",
      "Gained initial academic exposure to computer science.",
      "Built an interdisciplinary foundation in commerce and technology.",
    ],

    document: {
      label: "PUC Marks Statement",
      images: ["/images/docs/PUC.png"],
      download: "/docs/PUC_Marksheet.pdf",
    },
  },

  {
    id: "bca",
    short: "BCA",
    degree: "Bachelor of Computer Applications",

    institution: "JMJ BCA College, Chipgi, Sirsi",
    board: "Karnataka University, Dharwad",
    duration: "2023–2026",

    result: {
      value: "9.02 / 10",
      label: "Cumulative Grade Point Average (CGPA)",
      classification: "Distinction",
    },

    academicProfile: {
      subjects: [
        "Data Structures and Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering",
        "Object-Oriented Programming",
        "Web Technologies",
        "Computer Organization and Architecture",
        "Python Programming",
        "Java Programming",
        "PHP and MySQL",
        "Cloud Computing",
        "Cyber Security",
        "Artificial Intelligence and Applications",
        "Data Science Fundamentals",
      ],

      categories: [
        {
          category: "Programming and Software Development",
          subjects: [
            "Python Programming",
            "Java Programming",
            "Object-Oriented Programming",
            "PHP and MySQL",
            "Web Technologies",
          ],
        },
        {
          category: "Computer Science Fundamentals",
          subjects: [
            "Data Structures and Algorithms",
            "Operating Systems",
            "Computer Networks",
            "Computer Organization and Architecture",
          ],
        },
        {
          category: "Databases and Software Engineering",
          subjects: [
            "Database Management Systems",
            "Software Engineering",
          ],
        },
        {
          category: "Emerging Technologies",
          subjects: [
            "Cloud Computing",
            "Cyber Security",
            "Artificial Intelligence and Applications",
            "Data Science Fundamentals",
          ],
        },
      ],
    },

    performance: {
      achievements: [
        "Graduated with an overall CGPA of 9.02/10.",
        "Achieved Distinction classification.",
        "Secured an SGPA of 9.56 in the final semester.",
        "Scored 100/100 in PHP and MySQL in Semester VI.",
      ],

      highlights: [
        "Maintained consistent academic performance across six semesters.",
        "Achieved the highest recorded semester SGPA of 9.56 in Semester VI.",
        "Demonstrated strong academic performance in programming and database-related coursework.",
      ],

      semesters: [
        {
          name: "Semester I",
          exam: "February 2024",
          percentage: "86.00%",
          sgpa: "8.76",
          cgpa: "8.76",
        },
        {
          name: "Semester II",
          exam: "July 2024",
          percentage: "85.47%",
          sgpa: "8.77",
          cgpa: "8.76",
        },
        {
          name: "Semester III",
          exam: "January 2025",
          percentage: "87.00%",
          sgpa: "9.02",
          cgpa: "8.85",
        },
        {
          name: "Semester IV",
          exam: "July 2025",
          percentage: "86.13%",
          sgpa: "8.94",
          cgpa: "8.87",
        },
        {
          name: "Semester V",
          exam: "January 2026",
          percentage: "89.85%",
          sgpa: "9.13",
          cgpa: "8.92",
        },
        {
          name: "Semester VI",
          exam: "June 2026",
          percentage: "93.67%",
          sgpa: "9.56",
          cgpa: "9.02",
        },
      ],
    },

    learningOutcomes: [
      "Programming fundamentals using Python, Java, c, R and PHP.",
      "Developing user friendly and responsive website using HTML,CSS and Javascript.",
      "Understanding of object-oriented programming and software development concepts.",
      "Database design, data management and SQL fundamentals using DBMS and MySQL.",
      "Knowledge of data structures, algorithms and problem-solving approaches.",
      "Understanding of operating systems, computer networks and computer architecture.",
      "Exposure to software engineering principles and web application development.",
      "Academic introduction to cloud computing, cybersecurity, artificial intelligence and data science.",
    ],

    document: {
      label: "BCA Semester-wise Statements of Marks (I–VI)",
      images: [1, 2, 3, 4, 5, 6].map(
        (n) => `/images/docs/BCA-${n}.png`,
      ),
      download: "/docs/BCA_Marksheet.pdf",
    },
  },
];
