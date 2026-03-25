const SITE_NAME = "Strategic Scholar";
const LOGO_FILE = "strategic-scholar-logo.svg";

const RESOURCES = {
  starfall: {
    name: "Starfall",
    url: "https://www.starfall.com/",
    trust: "Learning platform",
    description: "Early-reading and early-math practice built for young learners."
  },
  pbsKids: {
    name: "PBS Kids Games",
    url: "https://pbskids.org/games/",
    trust: "Public media",
    description: "Kid-friendly games that reinforce reading, math, science, and social skills."
  },
  khan: {
    name: "Khan Academy",
    url: "https://www.khanacademy.org/",
    trust: "Nonprofit",
    description: "Free lessons, videos, and practice across math, science, humanities, and test prep."
  },
  storyline: {
    name: "Storyline Online",
    url: "https://storylineonline.net/",
    trust: "Literacy nonprofit",
    description: "Read-aloud videos that strengthen comprehension, fluency, and vocabulary."
  },
  mathPlayground: {
    name: "Math Playground",
    url: "https://www.mathplayground.com/",
    trust: "Math practice",
    description: "Problem-solving games and visual puzzles for grades K-6."
  },
  readWriteThink: {
    name: "ReadWriteThink",
    url: "https://www.readwritethink.org/",
    trust: "NCTE resource",
    description: "Reading and writing lessons, graphic organizers, and student interactives."
  },
  nasa: {
    name: "NASA Space Place",
    url: "https://spaceplace.nasa.gov/",
    trust: "NASA",
    description: "Student-friendly explanations of space, Earth science, weather, and engineering."
  },
  smithsonian: {
    name: "Smithsonian Science Education Center",
    url: "https://ssec.si.edu/",
    trust: "Smithsonian",
    description: "Reliable science learning materials from a major museum and research network."
  },
  natGeoAnimals: {
    name: "National Geographic Kids: Animals",
    url: "https://kids.nationalgeographic.com/animals/",
    trust: "National Geographic",
    description: "Short articles and visuals that make animal science easy to explore."
  },
  natGeoHistory: {
    name: "National Geographic Kids: History",
    url: "https://kids.nationalgeographic.com/history/",
    trust: "National Geographic",
    description: "Kid-friendly history articles, biographies, and primary-source style context."
  },
  loc: {
    name: "Library of Congress Discovery Sets",
    url: "https://www.loc.gov/programs/teachers/getting-started-with-primary-sources/student-discovery-sets/",
    trust: "Library of Congress",
    description: "Guided collections of primary sources that help students investigate real history."
  },
  ck12: {
    name: "CK-12",
    url: "https://www.ck12.org/",
    trust: "Nonprofit STEM",
    description: "Free digital STEM books, concepts, explanations, and practice questions."
  },
  purdue: {
    name: "Purdue OWL",
    url: "https://owl.purdue.edu/",
    trust: "University",
    description: "Writing, grammar, citation, and research help from Purdue University."
  },
  schoolhouse: {
    name: "Schoolhouse",
    url: "https://schoolhouse.world/",
    trust: "Nonprofit tutoring",
    description: "Free live tutoring and peer-led academic support, including SAT help."
  },
  deltaMath: {
    name: "DeltaMath",
    url: "https://www.deltamath.com/about/",
    trust: "Math practice",
    description: "Teacher-built math practice with targeted problem sets and immediate feedback."
  },
  tutorDotCom: {
    name: "Tutor.com",
    url: "https://www.tutor.com/about-us",
    trust: "Tutoring service",
    description: "On-demand online tutoring and homework help across math and many other subjects."
  },
  brainfuse: {
    name: "Brainfuse",
    url: "https://home.brainfuse.com/",
    trust: "Tutoring platform",
    description: "Live online tutoring and academic support used by schools, libraries, and colleges."
  }
};

const BAND_PRESETS = {
  early: {
    bandTitle: "Early Foundations",
    bandSummary: "Focus on confidence, curiosity, and simple routines that make learning feel safe and exciting.",
    routine: [
      "Read or listen to one short text, then talk about a new word or idea.",
      "Use objects, pictures, or movement to practice math instead of only worksheets.",
      "End each study session with one question about the world to keep curiosity growing."
    ],
    subjects: [
      {
        title: "Reading Readiness",
        blurb: "Build phonics, sight words, listening stamina, and story retelling.",
        skills: [
          "Match letters and sounds",
          "Retell the beginning, middle, and end of a story"
        ],
        resources: ["starfall", "storyline", "pbsKids"]
      },
      {
        title: "Math Sense",
        blurb: "Strengthen counting, shapes, comparisons, addition, and subtraction through play.",
        skills: [
          "Count and compare groups",
          "Solve simple problems with drawings or objects"
        ],
        resources: ["pbsKids", "mathPlayground", "khan"]
      },
      {
        title: "Science Wonder",
        blurb: "Observe animals, weather, motion, and patterns in nature.",
        skills: [
          "Notice changes and ask questions",
          "Describe what you see using clear details"
        ],
        resources: ["nasa", "smithsonian", "natGeoAnimals"]
      },
      {
        title: "History",
        blurb: "Learn about people, places, helpers, and the world beyond the classroom.",
        skills: [
          "Connect stories to real life",
          "Talk about people and events from the past"
        ],
        resources: ["storyline", "natGeoHistory", "pbsKids"]
      }
    ]
  },
  elementary: {
    bandTitle: "Elementary Builders",
    bandSummary: "Move from basic skills into stronger comprehension, reasoning, note-taking, and independent practice.",
    routine: [
      "Preview the goal for the day so the learner knows exactly what success looks like.",
      "Practice one core skill, then apply it in a short task, game, or response.",
      "Write down one thing learned and one thing to review tomorrow."
    ],
    subjects: [
      {
        title: "Reading and Writing",
        blurb: "Grow comprehension, vocabulary, paragraph writing, and evidence-based explanation.",
        skills: [
          "Find main ideas and supporting details",
          "Write complete responses using text evidence"
        ],
        resources: ["readWriteThink", "storyline", "khan"]
      },
      {
        title: "Math Reasoning",
        blurb: "Practice fact fluency, multi-step thinking, fractions, and visual problem solving.",
        skills: [
          "Explain how you solved a problem",
          "Use models, charts, and number patterns"
        ],
        resources: ["mathPlayground", "khan", "ck12"]
      },
      {
        title: "Science Investigation",
        blurb: "Ask questions, observe systems, and connect science ideas to everyday life.",
        skills: [
          "Track patterns over time",
          "Use cause-and-effect reasoning"
        ],
        resources: ["nasa", "smithsonian", "natGeoAnimals"]
      },
      {
        title: "History and Research",
        blurb: "Read informational text, explore timelines, and begin using reliable sources.",
        skills: [
          "Summarize facts from nonfiction",
          "Compare events, people, or places"
        ],
        resources: ["natGeoHistory", "loc", "readWriteThink"]
      }
    ]
  },
  middle: {
    bandTitle: "Middle School Stretch",
    bandSummary: "This stage is all about evidence, deeper analysis, stronger organization, and steady academic independence.",
    routine: [
      "Skim first, then read closely and annotate in your own words.",
      "Practice with one text set, problem set, or lab idea instead of only rereading notes.",
      "Close with a quick reflection: what is clear now, and what still needs work?"
    ],
    subjects: [
      {
        title: "Reading Analysis",
        blurb: "Track claims, themes, symbols, tone, and how authors build meaning.",
        skills: [
          "Explain why a detail matters",
          "Support an answer with direct evidence"
        ],
        resources: ["readWriteThink", "purdue", "khan"]
      },
      {
        title: "Math Strategy",
        blurb: "Build confidence with ratios, equations, geometry, and multi-step reasoning.",
        skills: [
          "Show every step clearly",
          "Check whether the answer makes sense"
        ],
        resources: ["khan", "mathPlayground", "ck12"]
      },
      {
        title: "Science Concepts",
        blurb: "Connect vocabulary, models, evidence, and real systems in life and physical science.",
        skills: [
          "Explain processes in order",
          "Use diagrams and examples to make ideas stick"
        ],
        resources: ["ck12", "nasa", "smithsonian"]
      },
      {
        title: "Research and Evidence",
        blurb: "Learn how to judge sources, organize notes, and write from reliable information.",
        skills: [
          "Separate strong evidence from weak support",
          "Cite the source of an idea clearly"
        ],
        resources: ["purdue", "loc", "schoolhouse"]
      }
    ]
  },
  high: {
    bandTitle: "High School Launch",
    bandSummary: "Prepare for advanced classes, research, and postsecondary work with strong habits and trustworthy sources.",
    routine: [
      "Start with active recall before rereading notes so learning stays effortful and memorable.",
      "Focus on evidence, vocabulary, and complex reasoning instead of only finishing assignments.",
      "Wrap up with a written summary, solved example, or short explanation you could teach to someone else."
    ],
    subjects: [
      {
        title: "Literary and Rhetorical Analysis",
        blurb: "Move beyond summary into argument, rhetoric, theme, structure, and author choices.",
        skills: [
          "Analyze how language shapes meaning",
          "Defend interpretations with precise evidence"
        ],
        resources: ["purdue", "readWriteThink", "schoolhouse"]
      },
      {
        title: "Math and Science Mastery",
        blurb: "Use guided practice, concept review, and worked examples to tackle advanced content.",
        skills: [
          "Break large problems into smaller moves",
          "Use diagrams, formulas, and models purposefully"
        ],
        resources: ["khan", "ck12", "schoolhouse"]
      },
      {
        title: "Research and Citation",
        blurb: "Strengthen source evaluation, note organization, and citation habits for essays and projects.",
        skills: [
          "Track where every fact comes from",
          "Synthesize information from multiple sources"
        ],
        resources: ["purdue", "loc", "khan"]
      },
      {
        title: "Independent Enrichment",
        blurb: "Stretch learning with tutoring, museum resources, and official science materials.",
        skills: [
          "Set study goals and follow through",
          "Ask better questions when a topic gets difficult"
        ],
        resources: ["smithsonian", "nasa", "schoolhouse"]
      }
    ]
  }
};

const GRADES = [
  {
    file: "kindergarten.html",
    label: "Kindergarten",
    shortLabel: "K",
    band: "early",
    summary: "Start with sounds, counting, patterns, and joyful curiosity so learning feels exciting from day one.",
    focus: [
      "Letter sounds and early word recognition",
      "Counting, sorting, shapes, and patterns",
      "Listening carefully and retelling what happened",
      "Asking simple questions about animals, weather, and community"
    ],
    challenge: "Ask your scholar to draw or explain one new idea after every session. That habit builds confidence fast.",
    internalLinks: []
  },
  {
    file: "1st grade.html",
    label: "1st Grade",
    shortLabel: "1st",
    band: "early",
    summary: "Build fluency, stronger number sense, and the confidence to read, explain, and solve simple problems independently.",
    focus: [
      "Reading simple texts with more flow",
      "Addition and subtraction foundations",
      "Writing complete thoughts about a topic",
      "Observing the world and describing what changes"
    ],
    challenge: "Keep study sessions short and consistent. Ten calm, focused minutes beats a long frustrated session every time.",
    internalLinks: []
  },
  {
    file: "2nd Grade.html",
    label: "2nd Grade",
    shortLabel: "2nd",
    band: "early",
    summary: "Use growing fluency and stronger math foundations to help scholars become more independent learners.",
    focus: [
      "Reading with expression and understanding",
      "Place value, time, money, and basic operations",
      "Writing short explanations with details",
      "Using observation to notice patterns in science"
    ],
    challenge: "Invite your learner to explain the answer out loud before writing it down. Speaking first often makes the thinking clearer.",
    internalLinks: []
  },
  {
    file: "3rd Grade.html",
    label: "3rd Grade",
    shortLabel: "3rd",
    band: "elementary",
    summary: "This is a strong bridge year for reading comprehension, multiplication, and writing with clearer organization.",
    focus: [
      "Main idea, sequence, and character thinking",
      "Multiplication, division, and problem-solving steps",
      "Short paragraph writing and note-taking",
      "Hands-on observation and explanation in science"
    ],
    challenge: "Try a read-solve-explain routine: read carefully, solve with steps, then explain why the answer works.",
    internalLinks: []
  },
  {
    file: "4th Grade.html",
    label: "4th Grade",
    shortLabel: "4th",
    band: "elementary",
    summary: "Grow deeper comprehension, stronger fractions work, and more independent reading across subjects.",
    focus: [
      "Theme, vocabulary, and text evidence",
      "Fractions, multi-step word problems, and visual models",
      "State and national history topics",
      "Earth systems, energy, and observation-based science"
    ],
    challenge: "When a task feels hard, slow down and highlight the important words first. That habit reduces careless mistakes.",
    internalLinks: []
  },
  {
    file: "5th Grade.html",
    label: "5th Grade",
    shortLabel: "5th",
    band: "elementary",
    summary: "Use evidence, stronger number sense, and research habits to prepare for middle school expectations.",
    focus: [
      "Supporting answers with proof from the text",
      "Decimals, fractions, and multi-step reasoning",
      "Life, Earth, and physical science vocabulary",
      "Organizing notes from reliable informational sources"
    ],
    challenge: "Have scholars keep one notebook for key ideas, vocabulary, and questions. A simple system makes review much easier.",
    internalLinks: []
  },
  {
    file: "6th Grade.html",
    label: "6th Grade",
    shortLabel: "6th",
    band: "middle",
    summary: "Middle school starts asking for stronger explanations, cleaner organization, and real evidence behind every answer.",
    focus: [
      "Summarizing and analyzing more complex texts",
      "Ratios, variables, and reasoning with numbers",
      "Reading diagrams and science models",
      "Tracking ideas in notes instead of copying everything"
    ],
    challenge: "Before checking the answer, ask: Can I explain my thinking clearly to someone else? That is the real test of understanding.",
    internalLinks: ["Reading topics.html", "Science topics.html", "Math topics.html", "History topics.html"]
  },
  {
    file: "7th Grade.html",
    label: "7th Grade",
    shortLabel: "7th",
    band: "middle",
    summary: "This year is a great time to sharpen argument skills, multi-step reasoning, and source evaluation.",
    focus: [
      "Arguments, claims, reasons, and evidence",
      "Proportional relationships and logical math steps",
      "Systems thinking in life and physical science",
      "Separating strong sources from weak ones"
    ],
    challenge: "When reading nonfiction, label the claim, the evidence, and the explanation. That simple move clears up a lot.",
    internalLinks: ["Reading topics.html", "Science topics.html", "Math topics.html", "History topics.html"]
  },
  {
    file: "8th Grade.html",
    label: "8th Grade",
    shortLabel: "8th",
    band: "middle",
    summary: "This page connects strong study paths so scholars can move between reading analysis, science ideas, and reliable research.",
    focus: [
      "Citing evidence and explaining how details matter",
      "Preparing for algebra-level reasoning",
      "Studying science concepts with models and processes",
      "Using dependable sources instead of random websites"
    ],
    challenge: "Work in short cycles: preview, practice, explain. If you can explain it cleanly, you probably know it.",
    internalLinks: ["Reading topics.html", "Science topics.html", "Math topics.html", "History topics.html"]
  },
  {
    file: "9th Grade.html",
    label: "9th Grade",
    shortLabel: "9th",
    band: "high",
    summary: "Freshman year is a reset point for stronger habits: close reading, organized notes, and steady support when a course feels tough.",
    focus: [
      "Close reading of literature and nonfiction",
      "Algebra, biology, and multi-step science reasoning",
      "Writing with clearer structure and evidence",
      "Starting high school research habits the right way"
    ],
    challenge: "Do not wait until the night before a quiz. Ten to fifteen minutes of review most days makes a huge difference.",
    internalLinks: ["Reading topics.html", "Science topics.html", "Math topics.html", "History topics.html"]
  },
  {
    file: "10th Grade.html",
    label: "10th Grade",
    shortLabel: "10th",
    band: "high",
    summary: "Sophomore year often raises the level of rhetoric, synthesis, geometry or chemistry, and longer writing tasks.",
    focus: [
      "Tracking rhetoric, structure, and purpose",
      "Geometry, chemistry, and precision with vocabulary",
      "Combining evidence from multiple texts or sources",
      "Writing explanations that are clear, specific, and organized"
    ],
    challenge: "When studying, mix old material with new material. Spaced review keeps earlier units from disappearing.",
    internalLinks: ["Math topics.html", "History topics.html", "Atomic structure.html", "Argument Evaluation.html"]
  },
  {
    file: "11th Grade.html",
    label: "11th Grade",
    shortLabel: "11th",
    band: "high",
    summary: "Junior year asks for stamina, stronger argument, and more independent preparation for college-level reading or testing.",
    focus: [
      "Argument, rhetoric, and author choices",
      "Primary sources, data, and historical context",
      "SAT or college-readiness style reading and math review",
      "Research writing with cleaner citation habits"
    ],
    challenge: "Use timed practice sometimes, but also spend time slowing down and studying mistakes. Both matter.",
    internalLinks: ["Reading topics.html", "History topics.html", "Math topics.html", "Using Evidence in History.html"]
  },
  {
    file: "12th Grade.html",
    label: "12th Grade",
    shortLabel: "12th",
    band: "high",
    summary: "Senior year is about finishing strong with independent research, clear communication, and durable study systems you can keep using.",
    focus: [
      "Independent reading and self-directed review",
      "Capstone or project-based research habits",
      "Citation, synthesis, and polished writing",
      "Study systems that transfer into college or career learning"
    ],
    challenge: "Build a repeatable system now: plan, gather evidence, explain clearly, and revise with purpose.",
    internalLinks: ["Reading topics.html", "History topics.html", "Math topics.html", "Using Evidence in History.html"]
  }
];

const GRADE_CURRICULUM = {
  "kindergarten.html": [
    {
      title: "Reading and Language",
      text: "Kindergarten curriculum usually builds early literacy through sounds, letters, speaking, and simple story understanding.",
      list: [
        "Identify uppercase and lowercase letters",
        "Match many letters to their sounds",
        "Retell key parts of a read-aloud with support"
      ]
    },
    {
      title: "Math Foundations",
      text: "Math work in kindergarten focuses on number sense, counting, shapes, and simple addition and subtraction with objects.",
      list: [
        "Count groups and compare which set has more or less",
        "Recognize basic two-dimensional and three-dimensional shapes",
        "Use drawings or objects to model simple addition and subtraction"
      ]
    },
    {
      title: "Science Discovery",
      text: "Science often centers on observation, weather, living things, and asking simple questions about the world.",
      list: [
        "Use the five senses to notice details",
        "Talk about plants, animals, and basic needs",
        "Describe weather and seasonal changes"
      ]
    },
    {
      title: "History and Community",
      text: "Early social studies usually introduces family, school, helpers, rules, and the difference between past and present.",
      list: [
        "Name community helpers and what they do",
        "Talk about rules and responsibilities",
        "Recognize simple map and calendar ideas"
      ]
    }
  ],
  "1st grade.html": [
    {
      title: "Reading and Writing",
      text: "1st grade usually strengthens phonics, fluency, comprehension, and sentence writing.",
      list: [
        "Read short texts with improving accuracy and expression",
        "Answer questions about characters, setting, and events",
        "Write complete sentences to share ideas and facts"
      ]
    },
    {
      title: "Math Learning",
      text: "1st grade math commonly develops addition, subtraction, place value, and measurement basics.",
      list: [
        "Solve addition and subtraction within 20",
        "Understand place value with tens and ones",
        "Tell time to the hour and compare simple measurements"
      ]
    },
    {
      title: "Science Observation",
      text: "Science often focuses on plants, animals, weather, light, sound, and noticing how things change.",
      list: [
        "Describe animal and plant needs",
        "Observe weather patterns and seasons",
        "Explore how light and sound are used in everyday life"
      ]
    },
    {
      title: "History and Citizenship",
      text: "Social studies in 1st grade often emphasizes communities, national symbols, maps, and classroom citizenship.",
      list: [
        "Recognize important symbols and holidays",
        "Use simple maps and directions",
        "Explain fair rules and good citizenship"
      ]
    }
  ],
  "2nd Grade.html": [
    {
      title: "Reading and Language",
      text: "2nd grade curriculum typically builds stronger fluency, vocabulary, comprehension, and paragraph-level writing.",
      list: [
        "Find main ideas and important details in short texts",
        "Use context to figure out unfamiliar words",
        "Write short informative, opinion, and narrative pieces"
      ]
    },
    {
      title: "Math Skills",
      text: "2nd grade math often expands place value, addition and subtraction, time, money, and early data skills.",
      list: [
        "Add and subtract within 1,000 using place value strategies",
        "Read clocks, count money, and work with measurement",
        "Use picture graphs and bar graphs to read data"
      ]
    },
    {
      title: "Science Investigation",
      text: "Science work usually includes habitats, life cycles, materials, weather, and simple investigations.",
      list: [
        "Compare living things and their habitats",
        "Describe changes in solids and liquids",
        "Record observations during a simple experiment"
      ]
    },
    {
      title: "History and Geography",
      text: "2nd grade social studies often introduces geography, government roles, and how communities change over time.",
      list: [
        "Read basic maps and landforms",
        "Explain how communities meet needs",
        "Compare past life to life today"
      ]
    }
  ],
  "3rd Grade.html": [
    {
      title: "Reading (Literary and Informational)",
      text: "3rd grade reading asks students to look more closely at stories and informational texts by tracking character thinking, main ideas, and the details that support understanding.",
      list: [
        "Analyze character traits and how characters respond to events",
        "Identify the main idea and the supporting details in a text",
        "Distinguish literal language from non-literal language such as similes"
      ]
    },
    {
      title: "Writing",
      text: "Writing in 3rd grade usually focuses on building clear ideas across three main genres so students can explain, persuade, and tell a story with better structure.",
      list: [
        "Write opinion essays that state a point and support it with reasons",
        "Create informative or explanatory writing with facts and details",
        "Build narratives with a clear sequence of events"
      ]
    },
    {
      title: "Language and Grammar",
      text: "Language work helps students strengthen how they speak and write by using grammar, sentence connections, and punctuation more accurately.",
      list: [
        "Use nouns, pronouns, verbs, adjectives, and adverbs correctly",
        "Connect ideas with coordinating and subordinating conjunctions",
        "Use possessives and quotation marks correctly"
      ]
    },
    {
      title: "Foundational Skills",
      text: "3rd grade still includes steady work on phonics, decoding, and fluency so students can read with more confidence and understand what they read more clearly.",
      list: [
        "Practice phonics patterns and word decoding strategies",
        "Read with stronger pace, accuracy, and expression",
        "Use fluency to support better comprehension"
      ]
    },
    {
      title: "Math Reasoning",
      text: "Math in 3rd grade usually centers on multiplication, division, fractions, and problem solving.",
      list: [
        "Build multiplication and division facts and strategies",
        "Understand fractions as equal parts of a whole",
        "Solve area, perimeter, and word problems"
      ]
    },
    {
      title: "Science and Engineering",
      text: "Science often includes forces, motion, weather, ecosystems, and simple engineering thinking.",
      list: [
        "Observe patterns in weather and climate",
        "Explain how plants and animals survive in habitats",
        "Test ideas and describe what happened"
      ]
    },
    {
      title: "History and Geography",
      text: "Social studies usually develops map reading, timelines, communities, and early civics and economics ideas.",
      list: [
        "Use maps, legends, and timelines",
        "Compare communities and regions",
        "Explain simple economic and civic roles"
      ]
    }
  ],
  "4th Grade.html": [
    {
      title: "Reading and Writing",
      text: "4th grade curriculum often deepens inference, theme, text structure, and evidence-based writing.",
      list: [
        "Quote or paraphrase details from a text",
        "Explain theme, point of view, and text structure",
        "Write longer responses with reasons and support"
      ]
    },
    {
      title: "Math and Problem Solving",
      text: "4th grade math commonly adds multi-digit operations, fractions, decimals, and geometry ideas.",
      list: [
        "Multiply larger numbers and divide with place value strategies",
        "Compare and simplify fractions and decimals",
        "Solve multi-step word problems with clear work"
      ]
    },
    {
      title: "Science Systems",
      text: "Science usually explores energy, Earth processes, organisms, and planning fair investigations.",
      list: [
        "Describe how energy can move or change",
        "Study rocks, landforms, and Earth changes",
        "Use observations and evidence during investigations"
      ]
    },
    {
      title: "History and State Studies",
      text: "Many 4th grade programs include state history, regional geography, and using primary sources.",
      list: [
        "Study state or regional history topics",
        "Connect geography to how people live",
        "Use maps, timelines, and historical documents"
      ]
    }
  ],
  "5th Grade.html": [
    {
      title: "Reading and Research",
      text: "5th grade usually emphasizes comparing texts, summarizing accurately, and writing with stronger evidence.",
      list: [
        "Compare themes or ideas across texts",
        "Cite details accurately in written responses",
        "Organize notes for short research tasks"
      ]
    },
    {
      title: "Math Concepts",
      text: "5th grade math often focuses on fraction operations, decimals, volume, and coordinate thinking.",
      list: [
        "Add, subtract, multiply, and divide fractions",
        "Work with decimals to the hundredths",
        "Find volume and graph points on a coordinate plane"
      ]
    },
    {
      title: "Science Study",
      text: "Science commonly brings together life, Earth, and physical science with more precise vocabulary and explanation.",
      list: [
        "Explore ecosystems, matter, and energy",
        "Study Earth, space, and natural cycles",
        "Use models and evidence to explain science ideas"
      ]
    },
    {
      title: "History and Civics",
      text: "Social studies in 5th grade often includes United States history, government ideas, and geography connections.",
      list: [
        "Trace important events and time periods in US history",
        "Explain the purpose of key government ideas",
        "Use maps and sources to understand events"
      ]
    }
  ],
  "6th Grade.html": [
    {
      title: "Reading Analysis",
      text: "6th grade reading usually moves into deeper analysis of central idea, evidence, vocabulary, and author choices.",
      list: [
        "Determine central idea and supporting details",
        "Explain figurative language and word choice",
        "Compare how texts present similar topics"
      ]
    },
    {
      title: "Math Foundations",
      text: "6th grade math often introduces ratios, expressions, equations, decimals, fractions, and data reasoning.",
      list: [
        "Work with ratios, rates, and unit rates",
        "Use expressions, variables, and basic equations",
        "Apply fraction, decimal, and percent reasoning"
      ]
    },
    {
      title: "Science Concepts",
      text: "Science commonly includes cells, body systems, matter, forces, and Earth systems with more formal lab work.",
      list: [
        "Describe structures and functions in living things",
        "Study matter, motion, and energy ideas",
        "Read diagrams, models, and experiment results"
      ]
    },
    {
      title: "History and World Geography",
      text: "6th grade social studies often covers ancient civilizations, geography, maps, and cause-and-effect thinking.",
      list: [
        "Study early civilizations and their contributions",
        "Use maps to connect place and culture",
        "Analyze how geography affects human life"
      ]
    }
  ],
  "7th Grade.html": [
    {
      title: "Reading and Argument",
      text: "7th grade curriculum often sharpens theme, claims, evidence, author's purpose, and argumentative response writing.",
      list: [
        "Trace claims, reasons, and evidence in nonfiction",
        "Analyze theme and character development",
        "Write stronger responses with clear support"
      ]
    },
    {
      title: "Math Reasoning",
      text: "7th grade math usually centers on proportional relationships, integers, equations, geometry, and probability.",
      list: [
        "Solve problems with ratios, rates, and proportions",
        "Work with positive and negative numbers",
        "Use equations and geometry to solve multi-step problems"
      ]
    },
    {
      title: "Science Investigation",
      text: "Science often includes ecology, heredity, chemical changes, and designing or analyzing investigations.",
      list: [
        "Explain interactions in ecosystems",
        "Study genetics and life processes",
        "Describe chemical and physical changes with evidence"
      ]
    },
    {
      title: "History and Civics",
      text: "7th grade social studies often explores major civilizations, revolutions, government ideas, and source evaluation.",
      list: [
        "Study important events and turning points in history",
        "Compare governments, societies, and belief systems",
        "Use evidence from sources to support historical claims"
      ]
    }
  ],
  "8th Grade.html": [
    {
      title: "Reading Skills",
      text: "8th grade reading usually emphasizes evidence, theme, central idea, author's craft, and comparing texts and media.",
      list: [
        "Cite evidence and explain how it supports an answer",
        "Analyze theme, central idea, and point of view",
        "Compare information across texts, visuals, and media"
      ]
    },
    {
      title: "Math Curriculum",
      text: "8th grade math often prepares students for algebra through linear relationships, functions, geometry, and data.",
      list: [
        "Work with irrational numbers and exponents",
        "Solve linear equations, systems, and functions",
        "Use geometry, the Pythagorean theorem, and data analysis"
      ]
    },
    {
      title: "Science Study",
      text: "Science often focuses on physical science ideas, lab analysis, models, and evidence-based explanation.",
      list: [
        "Study forces, motion, waves, and energy",
        "Analyze models, graphs, and experimental results",
        "Explain how science ideas connect to real systems"
      ]
    },
    {
      title: "History and Research",
      text: "8th grade social studies often blends history, civics, and stronger use of primary and secondary sources.",
      list: [
        "Trace causes and effects across major events",
        "Use primary sources to study perspective and evidence",
        "Write organized historical explanations"
      ]
    }
  ],
  "9th Grade.html": [
    {
      title: "Reading and Literary Analysis",
      text: "9th grade reading usually moves students into closer literary and informational analysis, with more attention to theme, symbolism, tone, central idea, and how authors build meaning.",
      list: [
        "Analyze theme, central idea, symbolism, tone, and author choices",
        "Cite strong textual evidence from literature and nonfiction",
        "Compare how ideas develop across texts, arguments, or media"
      ]
    },
    {
      title: "Writing and Research",
      text: "Writing in 9th grade usually focuses on more organized analytical, argumentative, informative, and narrative pieces so students can explain ideas with clearer structure and support.",
      list: [
        "Write claims and organize essays with stronger introductions, body paragraphs, and conclusions",
        "Use evidence and explanation instead of summary alone",
        "Build research habits by gathering, organizing, and citing information"
      ]
    },
    {
      title: "Language and Vocabulary",
      text: "Language work helps freshmen strengthen grammar, sentence control, academic vocabulary, and revision so their reading and writing become more precise and mature.",
      list: [
        "Use grammar, punctuation, and sentence structure more accurately",
        "Grow academic vocabulary through reading, context, and discussion",
        "Revise writing for clarity, tone, and stronger word choice"
      ]
    },
    {
      title: "Math and Algebra Skills",
      text: "9th grade math commonly centers on Algebra 1 or a similar pathway with equations, inequalities, functions, and interpreting relationships between quantities.",
      list: [
        "Solve linear equations, inequalities, and systems",
        "Graph functions and interpret slope, intercepts, and patterns",
        "Model relationships using formulas, tables, graphs, and data"
      ]
    },
    {
      title: "Math Problem Solving and Modeling",
      text: "Students are also expected to explain their reasoning more clearly, move between different math representations, and solve real-world problems with careful steps.",
      list: [
        "Move between equations, tables, graphs, and verbal descriptions",
        "Show clear work in multi-step problems",
        "Check whether an answer makes sense in context"
      ]
    },
    {
      title: "Science and Lab Skills",
      text: "9th grade science often includes biology, integrated science, or physical science with more independent lab work, technical vocabulary, and evidence-based explanation.",
      list: [
        "Study cells, ecosystems, genetics, matter, energy, or physical systems",
        "Read diagrams, lab procedures, scientific models, and data tables carefully",
        "Use observations and evidence from investigations to explain conclusions"
      ]
    },
    {
      title: "History and Social Studies",
      text: "9th grade history often includes world history, geography, civics, or broader social studies with stronger source analysis and evidence-based writing.",
      list: [
        "Place events in historical context and explain cause and effect",
        "Analyze documents, maps, timelines, and data for perspective and meaning",
        "Write organized responses using historical evidence"
      ]
    }
  ],
  "10th Grade.html": [
    {
      title: "English and Composition",
      text: "10th grade often raises expectations in rhetoric, theme analysis, synthesis, and longer writing pieces.",
      list: [
        "Track how authors build arguments and ideas",
        "Compare themes and perspectives across texts",
        "Write organized essays with stronger analysis"
      ]
    },
    {
      title: "Math Coursework",
      text: "10th grade math may include geometry, Algebra 2, or an equivalent pathway with proofs and modeling.",
      list: [
        "Use geometric relationships and formal reasoning",
        "Solve problems with functions and equations",
        "Explain work clearly in multi-step problems"
      ]
    },
    {
      title: "Science Study",
      text: "Science often focuses on chemistry, biology, or integrated science with careful vocabulary and lab interpretation.",
      list: [
        "Study atoms, reactions, systems, or advanced life science",
        "Interpret experiments, models, and formulas",
        "Use evidence to explain scientific conclusions"
      ]
    },
    {
      title: "History and Global Studies",
      text: "10th grade social studies often emphasizes world history, global connections, and document-based thinking.",
      list: [
        "Analyze major historical movements and turning points",
        "Compare societies, systems, and perspectives",
        "Use sources to support historical arguments"
      ]
    }
  ],
  "11th Grade.html": [
    {
      title: "Reading, Rhetoric, and Writing",
      text: "11th grade English often centers on argument, rhetoric, research, and college-ready literary analysis.",
      list: [
        "Evaluate rhetoric and author's choices in nonfiction",
        "Analyze complex texts with deeper precision",
        "Write arguments with strong evidence and citation"
      ]
    },
    {
      title: "Math and Modeling",
      text: "11th grade math may include Algebra 2, precalculus, statistics, or another advanced pathway.",
      list: [
        "Work with advanced functions and equations",
        "Use data, graphs, and models to solve problems",
        "Explain quantitative reasoning clearly"
      ]
    },
    {
      title: "Science Inquiry",
      text: "Science commonly includes chemistry, physics, or advanced lab work with analysis and evidence-based explanation.",
      list: [
        "Interpret formulas, diagrams, and multi-step procedures",
        "Analyze lab data with more independence",
        "Support conclusions using scientific evidence"
      ]
    },
    {
      title: "History and Government",
      text: "11th grade social studies often includes US history, government, economics, and primary-source writing.",
      list: [
        "Analyze primary sources and historical arguments",
        "Connect events to civic ideas and institutions",
        "Write evidence-based responses about history and policy"
      ]
    }
  ],
  "12th Grade.html": [
    {
      title: "Advanced English",
      text: "12th grade English usually focuses on independent reading, synthesis, polished writing, and presentation skills.",
      list: [
        "Read complex texts with independence",
        "Synthesize ideas from multiple sources",
        "Revise essays and presentations for clarity and purpose"
      ]
    },
    {
      title: "Math and Quantitative Reasoning",
      text: "12th grade math may include statistics, precalculus, consumer math, or another capstone-level course.",
      list: [
        "Interpret data and real-world quantitative information",
        "Solve advanced or applied multi-step problems",
        "Use mathematical reasoning in practical situations"
      ]
    },
    {
      title: "Science and Applied Inquiry",
      text: "Science in 12th grade often includes advanced electives, lab work, and applying evidence to complex questions.",
      list: [
        "Use scientific models and evidence with independence",
        "Complete labs or projects with stronger precision",
        "Explain findings clearly in writing or discussion"
      ]
    },
    {
      title: "History and Readiness",
      text: "12th grade social studies often connects government, economics, current issues, and postsecondary readiness.",
      list: [
        "Study civic systems, public issues, and policy questions",
        "Analyze sources and arguments about current events",
        "Practice research, discussion, and real-world communication"
      ]
    }
  ]
};

const READING_TOPICS = [
  {
    file: "Allusion.html",
    category: "reading",
    title: "Allusion",
    summary: "A brief reference to a person, event, text, or idea outside the passage.",
    importance: [
      "It adds extra meaning without a long explanation.",
      "It can deepen tone, theme, or characterization quickly.",
      "It connects a text to history, myths, culture, or other literature."
    ],
    signals: [
      "A short reference that the author expects you to recognize",
      "Names, events, or phrases with a bigger cultural meaning",
      "Moments where one detail seems to point beyond the text itself"
    ],
    example: "Saying a challenge is \"David versus Goliath\" alludes to a well-known story to show the struggle feels uneven.",
    practice: [
      "Name the outside reference.",
      "Explain what readers are supposed to remember about it.",
      "Connect that meaning back to the character, tone, or theme."
    ],
    pitfalls: [
      "Identifying the reference but not explaining its effect",
      "Treating every name drop like an allusion when the reference is fully explained inside the text"
    ],
    related: ["Symbolism.html", "Theme analysis.html", "Author's purpose.html"],
    tags: ["reference", "theme", "tone"]
  },
  {
    file: "Analogy.html",
    category: "reading",
    title: "Analogy",
    summary: "A comparison between unlike things that helps explain an idea or relationship.",
    importance: [
      "It makes difficult ideas easier to understand.",
      "It shows how two situations are similar in structure or effect.",
      "It can strengthen an argument or explanation."
    ],
    signals: [
      "An author compares one concept to another to clarify it",
      "The comparison explains a process, relationship, or big idea",
      "The point is understanding, not just decorative language"
    ],
    example: "A teacher might say that evidence in an essay is like bricks in a wall because each piece helps the whole structure hold up.",
    practice: [
      "Identify the two things being compared.",
      "Describe the relationship the analogy is trying to explain.",
      "Decide whether the comparison really helps the reader understand."
    ],
    pitfalls: [
      "Calling every figurative comparison an analogy",
      "Repeating the comparison without naming the idea it clarifies"
    ],
    related: ["Figurative Language.html", "Context Clues.html", "Central Idea.html"],
    tags: ["comparison", "explanation", "reasoning"]
  },
  {
    file: "Argument Evaluation.html",
    category: "reading",
    title: "Argument Evaluation",
    summary: "Judging whether a claim is well supported by strong evidence and sound reasoning.",
    importance: [
      "It helps you decide if an argument is convincing.",
      "It teaches you to separate facts from weak support or bias.",
      "It strengthens your own writing because you start noticing what good evidence looks like."
    ],
    signals: [
      "A clear claim or position",
      "Reasons and evidence offered in support",
      "Opportunities to question whether the proof is relevant, sufficient, and credible"
    ],
    example: "If an author claims school should start later but only uses one student's opinion, the evidence is too weak to fully support the claim.",
    practice: [
      "Find the claim first.",
      "List the evidence and ask whether it directly supports the claim.",
      "Look for missing facts, bias, or weak reasoning."
    ],
    pitfalls: [
      "Confusing a strong opinion with strong evidence",
      "Saying an argument is good or bad without explaining why"
    ],
    related: ["Citing Evidence.html", "Author's perspective.html", "Text structure.html"],
    tags: ["claim", "evidence", "reasoning"]
  },
  {
    file: "Author's perspective.html",
    category: "reading",
    title: "Author's Perspective",
    summary: "The viewpoint or lens the author brings because of beliefs, experiences, and position.",
    importance: [
      "It shapes how the topic is presented.",
      "It can influence what details are included or left out.",
      "It helps readers notice bias, emphasis, and tone."
    ],
    signals: [
      "Loaded or strongly positive or negative language",
      "Details selected to support one side of a topic",
      "Clues about the author's background, role, or assumptions"
    ],
    example: "A scientist and a business owner might describe the same environmental issue differently because their perspectives are not the same.",
    practice: [
      "Notice the author's attitude toward the topic.",
      "Find details that reveal what the author values or believes.",
      "Explain how that perspective shapes the text."
    ],
    pitfalls: [
      "Confusing the author's perspective with the narrator's point of view",
      "Naming a perspective without using textual evidence"
    ],
    related: ["Author's purpose.html", "Point of View.html", "Argument Evaluation.html"],
    tags: ["viewpoint", "bias", "analysis"]
  },
  {
    file: "Author's purpose.html",
    category: "reading",
    title: "Author's Purpose",
    summary: "The reason the author created the text, such as to inform, persuade, entertain, or explain.",
    importance: [
      "It helps readers understand why the text is organized the way it is.",
      "It guides how details, tone, and evidence are used.",
      "It helps you respond more accurately to what the text is trying to do."
    ],
    signals: [
      "A clear goal like explaining a process or persuading an audience",
      "Language choices that match informing, entertaining, or persuading",
      "A structure built around that goal"
    ],
    example: "A public service article about sleep habits may be written to inform readers and also persuade them to build healthier routines.",
    practice: [
      "Ask what the author wants the audience to know, think, or do.",
      "Find details that support that purpose.",
      "Explain how tone and structure fit the purpose."
    ],
    pitfalls: [
      "Choosing a purpose that is too general, like just saying \"to write\"",
      "Ignoring how evidence and word choice support the purpose"
    ],
    related: ["Central Idea.html", "Text structure.html", "Author's perspective.html"],
    tags: ["purpose", "tone", "structure"]
  },
  {
    file: "Central Idea.html",
    category: "reading",
    title: "Central Idea",
    summary: "The main overall point or message of a nonfiction text.",
    importance: [
      "It helps readers sort important information from extra details.",
      "It keeps note-taking focused.",
      "It supports stronger summaries and evidence-based responses."
    ],
    signals: [
      "Ideas repeated across multiple paragraphs or sections",
      "Supporting details that all point to one big message",
      "Headings, examples, and explanations working toward the same point"
    ],
    example: "If a passage describes how recycling saves energy, reduces waste, and protects habitats, the central idea may be that recycling benefits both people and the environment.",
    practice: [
      "Track what details repeat.",
      "Group supporting details under one larger point.",
      "State the central idea in one clear sentence."
    ],
    pitfalls: [
      "Listing the topic instead of the central idea",
      "Using a tiny detail as if it were the main point"
    ],
    related: ["Text structure.html", "Citing Evidence.html", "Author's purpose.html"],
    tags: ["main idea", "summary", "nonfiction"]
  },
  {
    file: "Objective Summary.html",
    category: "reading",
    title: "Objective Summary",
    summary: "A brief explanation of a text that includes the most important ideas without personal opinions or unnecessary details.",
    importance: [
      "Objective summaries help students prove they understood the text as a whole.",
      "They are important in both literature and informational reading.",
      "They build strong note-taking and response-writing habits."
    ],
    signals: [
      "Questions asking for a summary or main points",
      "A need to explain the text without adding opinions",
      "A focus on important ideas instead of every detail"
    ],
    example: "An objective summary of an article about recycling would explain the main claim and major supporting points without saying whether the reader agrees.",
    practice: [
      "Identify the text's most important ideas first.",
      "Leave out opinions, side comments, and tiny details.",
      "Write the summary in a neutral tone using your own words."
    ],
    pitfalls: [
      "Including personal reactions instead of sticking to the text",
      "Listing random details without showing the main point clearly"
    ],
    related: ["Central Idea.html", "Theme analysis.html", "Citing Evidence.html"],
    tags: ["summary", "main points", "neutral tone"]
  },
  {
    file: "Character Development.html",
    category: "reading",
    title: "Character Development",
    summary: "The way a character is revealed, grows, changes, or stays the same across a text.",
    importance: [
      "It helps explain how events affect a character.",
      "It supports theme analysis because character change often reveals the message.",
      "It deepens understanding of motivation and conflict."
    ],
    signals: [
      "Changes in choices, beliefs, or behavior",
      "Dialogue and actions that reveal personality",
      "Moments where conflict pushes growth or exposes a flaw"
    ],
    example: "A character who begins selfish but later sacrifices for others shows development through action, not just description.",
    practice: [
      "Track key decisions and reactions.",
      "Compare the character at the beginning and end.",
      "Use evidence to explain what caused the change."
    ],
    pitfalls: [
      "Describing traits without explaining growth or development",
      "Assuming a character changed when the text only reveals more about them"
    ],
    related: ["Theme analysis.html", "Point of View.html", "Tone and Mood.html"],
    tags: ["character", "change", "evidence"]
  },
  {
    file: "Dialogue and Incidents.html",
    category: "reading",
    title: "Dialogue and Incidents",
    summary: "Looking at how what characters say and what happens to them help move the plot, reveal traits, and develop themes.",
    importance: [
      "Dialogue and incidents often show character more clearly than direct description.",
      "They help readers track conflict, motivation, and change.",
      "They also reveal how details connect to theme and plot development."
    ],
    signals: [
      "Important conversations between characters",
      "Events that change the direction of the story",
      "Moments that reveal motives, conflicts, or relationships"
    ],
    example: "A short argument between two characters may reveal a deeper conflict that later drives the whole story forward.",
    practice: [
      "Notice what a line of dialogue reveals about the speaker.",
      "Track how a key event changes the story's direction.",
      "Explain how those details matter to plot or theme."
    ],
    pitfalls: [
      "Repeating the dialogue without analyzing what it shows",
      "Describing an incident without explaining why it matters"
    ],
    related: ["Character Development.html", "Theme analysis.html", "Point of View.html"],
    tags: ["plot", "dialogue", "character"]
  },
  {
    file: "Connections Among Ideas and Events.html",
    category: "reading",
    title: "Connections Among Ideas and Events",
    summary: "Studying how individuals, ideas, and events influence one another in an informational text.",
    importance: [
      "This skill helps students track cause, influence, and interaction in nonfiction.",
      "It builds stronger understanding of how a text develops its ideas.",
      "It supports better summaries and deeper analysis."
    ],
    signals: [
      "People, events, or ideas that affect one another",
      "Nonfiction passages with linked developments over time",
      "Questions about relationships, influence, or consequences"
    ],
    example: "A text about a historical protest may show how one leader, one decision, and one major event all shaped each other.",
    practice: [
      "List the main people, ideas, or events first.",
      "Ask how each one affects the others.",
      "Explain the connection using text evidence."
    ],
    pitfalls: [
      "Listing details separately without showing the relationship",
      "Confusing sequence with actual influence or connection"
    ],
    related: ["Central Idea.html", "Text structure.html", "Argument Evaluation.html"],
    tags: ["informational text", "relationships", "development"]
  },
  {
    file: "Citing Evidence.html",
    category: "reading",
    title: "Citing Evidence",
    summary: "Using specific details or quotations from the text to support an answer or claim.",
    importance: [
      "It proves that your thinking comes from the text.",
      "It makes responses more convincing and precise.",
      "It is one of the most important habits in reading and writing."
    ],
    signals: [
      "Questions that ask you to explain, analyze, or justify",
      "A need to point to exact words, details, or events",
      "Claims that must be backed up rather than guessed"
    ],
    example: "Instead of saying a character feels lonely, cite the line that shows the character eating lunch alone and avoiding conversation.",
    practice: [
      "Answer the question in your own words first.",
      "Choose the best detail or quote that proves your point.",
      "Explain how that evidence supports the answer."
    ],
    pitfalls: [
      "Dropping in a quote without explaining it",
      "Choosing evidence that is related but not the strongest proof"
    ],
    related: ["Inference.html", "Central Idea.html", "Argument Evaluation.html"],
    tags: ["proof", "quotes", "analysis"]
  },
  {
    file: "Connotation vs. Denotation.html",
    category: "reading",
    title: "Connotation vs. Denotation",
    summary: "Denotation is a word's literal meaning; connotation is the feeling or association attached to it.",
    importance: [
      "It helps readers notice how word choice shapes tone.",
      "It explains why two similar words can feel very different.",
      "It supports better vocabulary interpretation in context."
    ],
    signals: [
      "Two words with similar dictionary meanings but different emotional effects",
      "Language choices that change how a person, place, or event feels",
      "Questions about tone, mood, or word choice"
    ],
    example: "\"Slim\" and \"skinny\" can describe the same body shape, but the connotations are not the same.",
    practice: [
      "Name the literal meaning first.",
      "Describe the feeling or association the word carries.",
      "Explain why the author likely chose that word instead of another."
    ],
    pitfalls: [
      "Only giving the dictionary meaning",
      "Explaining a feeling without connecting it to the text's tone or effect"
    ],
    related: ["Tone and Mood.html", "Context Clues.html", "Figurative Language.html"],
    tags: ["word choice", "tone", "vocabulary"]
  },
  {
    file: "Context Clues.html",
    category: "reading",
    title: "Context Clues",
    summary: "Hints in the surrounding text that help readers figure out the meaning of an unfamiliar word or phrase.",
    importance: [
      "It keeps reading moving even when a word is new.",
      "It builds independence because you do not need to stop for every unknown term.",
      "It helps readers use the sentence, paragraph, and idea around the word."
    ],
    signals: [
      "Definitions or restatements nearby",
      "Examples or contrasts that reveal meaning",
      "Words or phrases that show cause, comparison, or tone"
    ],
    example: "If a text says the desert was arid, with almost no rain for months, the context suggests arid means very dry.",
    practice: [
      "Read the sentence before and after the unfamiliar word.",
      "Look for examples, restatements, or contrasts.",
      "Test a possible meaning and see whether it fits."
    ],
    pitfalls: [
      "Guessing from only one word instead of the full context",
      "Ignoring tone or comparison clues that would refine the meaning"
    ],
    related: ["Inference.html", "Connotation vs. Denotation.html", "Analogy.html"],
    tags: ["vocabulary", "meaning", "clues"]
  },
  {
    file: "Figurative Language.html",
    category: "reading",
    title: "Figurative Language",
    summary: "Language that is not meant to be taken literally, such as metaphor, simile, hyperbole, or personification.",
    importance: [
      "It makes writing more vivid and expressive.",
      "It can reveal tone, mood, and character feelings.",
      "It often adds layers of meaning beyond the literal words."
    ],
    signals: [
      "A description that cannot happen literally",
      "Comparisons, exaggeration, or human traits given to nonhuman things",
      "Language that creates strong imagery or emotion"
    ],
    example: "Saying the classroom was a zoo does not mean animals were present; it suggests chaos and noise.",
    practice: [
      "Identify the figurative phrase.",
      "Translate it into literal language.",
      "Explain the effect of that language on the reader."
    ],
    pitfalls: [
      "Stopping at the label without explaining meaning",
      "Treating figurative language as decorative even when it shapes tone or theme"
    ],
    related: ["Analogy.html", "Symbolism.html", "Tone and Mood.html"],
    tags: ["metaphor", "imagery", "nonliteral"]
  },
  {
    file: "Inference.html",
    category: "reading",
    title: "Inference",
    summary: "A conclusion you reach by combining text clues with what you already know.",
    importance: [
      "Many important ideas are implied, not stated directly.",
      "Inference helps with character analysis, theme, and vocabulary.",
      "It trains readers to think beyond surface-level details."
    ],
    signals: [
      "The author hints rather than says something directly",
      "Small details that point toward a larger conclusion",
      "Questions that ask what can be understood or concluded"
    ],
    example: "If a character shivers, pulls on a coat, and sees breath in the air, you can infer that it is cold.",
    practice: [
      "Collect the clues first.",
      "Add background knowledge carefully.",
      "State the inference and then point to the evidence behind it."
    ],
    pitfalls: [
      "Turning a guess into an inference without proof",
      "Using outside knowledge that the text does not support"
    ],
    related: ["Citing Evidence.html", "Context Clues.html", "Point of View.html"],
    tags: ["clues", "reasoning", "conclusion"]
  },
  {
    file: "Irony.html",
    category: "reading",
    title: "Irony",
    summary: "A contrast between what is expected and what actually happens, is said, or is understood.",
    importance: [
      "It can create humor, surprise, or tension.",
      "It often helps reveal theme or critique a situation.",
      "It pushes readers to notice the gap between appearance and reality."
    ],
    signals: [
      "An outcome that clashes with expectation",
      "Words that mean something different from what is literally said",
      "A reader knowing something a character does not"
    ],
    example: "It is ironic when a fire station catches fire because the event contradicts what you would expect.",
    practice: [
      "State what would normally be expected.",
      "Describe what actually happens.",
      "Explain why that contrast matters."
    ],
    pitfalls: [
      "Calling any coincidence irony",
      "Not naming the expected outcome clearly enough"
    ],
    related: ["Tone and Mood.html", "Theme analysis.html", "Point of View.html"],
    tags: ["contrast", "surprise", "theme"]
  },
  {
    file: "Point of View.html",
    category: "reading",
    title: "Point of View",
    summary: "The position from which a story is told, such as first person, third person limited, or third person omniscient.",
    importance: [
      "It affects what the reader knows.",
      "It shapes bias, tone, and access to characters' thoughts.",
      "It can change how readers judge events."
    ],
    signals: [
      "Pronouns like I, we, he, she, or they",
      "Limits on what the narrator can see or know",
      "Differences between narrator knowledge and reader knowledge"
    ],
    example: "A first-person narrator may only tell the story through personal experience, which can narrow what the reader understands.",
    practice: [
      "Identify who is telling the story.",
      "Decide what that narrator can and cannot know.",
      "Explain how the point of view shapes the reader's experience."
    ],
    pitfalls: [
      "Confusing point of view with author's perspective",
      "Naming the point of view without explaining its effect"
    ],
    related: ["Author's perspective.html", "Character Development.html", "Tone and Mood.html"],
    tags: ["narrator", "perspective", "storytelling"]
  },
  {
    file: "Symbolism.html",
    category: "reading",
    title: "Symbolism",
    summary: "When an object, image, color, or action stands for a larger idea beyond its literal meaning.",
    importance: [
      "It helps authors express themes in a deeper way.",
      "It can repeat across a text to build meaning.",
      "It gives readers a way to connect details to larger ideas."
    ],
    signals: [
      "A repeated object or image that seems important",
      "A detail with meaning beyond its literal function",
      "Connections between concrete details and abstract ideas"
    ],
    example: "A broken chain can symbolize freedom or the end of oppression, depending on the text.",
    practice: [
      "Notice repeated details.",
      "Ask what larger idea the detail might represent.",
      "Use the surrounding context to explain the symbol accurately."
    ],
    pitfalls: [
      "Assigning random meanings to details with no support",
      "Explaining the object but not the larger idea it represents"
    ],
    related: ["Allusion.html", "Theme analysis.html", "Figurative Language.html"],
    tags: ["symbol", "theme", "imagery"]
  },
  {
    file: "Text structure.html",
    category: "reading",
    title: "Text Structure",
    summary: "The way a text is organized, such as cause and effect, compare and contrast, problem and solution, or chronological order.",
    importance: [
      "It helps readers follow the author's thinking.",
      "It supports better summaries and note-taking.",
      "It reveals how information is being developed."
    ],
    signals: [
      "Signal words like because, similarly, first, or however",
      "Paragraphs organized around a clear pattern",
      "A structure that fits the author's purpose"
    ],
    example: "A passage that explains a drought and then shows its effects on crops uses a cause-and-effect structure.",
    practice: [
      "Look for signal words and paragraph patterns.",
      "Match the structure to the author's goal.",
      "Explain how the structure helps the reader understand."
    ],
    pitfalls: [
      "Naming the wrong structure because of one signal word",
      "Ignoring how the whole passage is organized"
    ],
    related: ["Central Idea.html", "Author's purpose.html", "Argument Evaluation.html"],
    tags: ["organization", "signal words", "nonfiction"]
  },
  {
    file: "Comparing Text and Multimedia.html",
    category: "reading",
    title: "Comparing Text and Multimedia",
    summary: "Analyzing how a written text compares with a video, film, audio version, or other multimedia presentation of the same subject.",
    importance: [
      "This skill helps students notice how different forms shape meaning.",
      "It strengthens analysis beyond the printed page.",
      "It shows how tone, detail, and emphasis can change across mediums."
    ],
    signals: [
      "A written passage and a video or performance about the same topic",
      "Questions asking what one version includes, changes, or emphasizes",
      "Attention to visuals, sound, or pacing"
    ],
    example: "A film version of a scene may use music and camera angles to create tension that the written text builds through word choice and description.",
    practice: [
      "Compare what both versions include first.",
      "Notice what is emphasized or left out in each version.",
      "Explain how those differences affect meaning or tone."
    ],
    pitfalls: [
      "Only saying the versions are different without explaining how",
      "Focusing on preference instead of analysis"
    ],
    related: ["Point of View.html", "Tone and Mood.html", "Author's purpose.html"],
    tags: ["media", "comparison", "analysis"]
  },
  {
    file: "Theme analysis.html",
    category: "reading",
    title: "Theme Analysis",
    summary: "Studying the message or insight about life that a text develops through characters, conflict, and details.",
    importance: [
      "It moves readers beyond plot summary into deeper meaning.",
      "It connects details across the whole text.",
      "It helps explain what the story says about people, choices, or society."
    ],
    signals: [
      "Patterns in conflict, character change, or repeated ideas",
      "Important lessons revealed through events",
      "Symbols, dialogue, and choices that point toward a message"
    ],
    example: "If a story repeatedly shows the cost of hiding the truth, the theme may involve honesty, trust, or consequences.",
    practice: [
      "Track repeated ideas and conflicts.",
      "Notice what characters learn or fail to learn.",
      "State the theme as a message, not just a topic."
    ],
    pitfalls: [
      "Confusing the theme with the topic",
      "Giving a theme statement without evidence from the text"
    ],
    related: ["Character Development.html", "Symbolism.html", "Allusion.html"],
    tags: ["message", "pattern", "literature"]
  },
  {
    file: "Conflicting Information Across Texts.html",
    category: "reading",
    title: "Conflicting Information Across Texts",
    summary: "Examining places where two texts disagree or present different interpretations, evidence, or viewpoints on the same topic.",
    importance: [
      "This skill teaches students to compare sources carefully instead of assuming every text agrees.",
      "It strengthens source judgment and analysis.",
      "It helps readers understand how perspective and evidence shape meaning."
    ],
    signals: [
      "Two texts about the same topic that disagree in some way",
      "Different claims, evidence, or interpretations",
      "Questions about contradictions, conflicts, or differing accounts"
    ],
    example: "Two articles about the same event may disagree about its causes because they use different evidence or focus on different perspectives.",
    practice: [
      "Read both texts closely before deciding where they conflict.",
      "Identify the exact point of disagreement.",
      "Explain what evidence or perspective may be causing that conflict."
    ],
    pitfalls: [
      "Saying the texts are different without identifying the conflict clearly",
      "Ignoring how evidence and perspective shape the disagreement"
    ],
    related: ["Argument Evaluation.html", "Author's perspective.html", "Connections Among Ideas and Events.html"],
    tags: ["compare texts", "conflicting information", "sources"]
  },
  {
    file: "Tone and Mood.html",
    category: "reading",
    title: "Tone and Mood",
    summary: "Tone is the author's attitude toward the subject; mood is the feeling created for the reader.",
    importance: [
      "It helps explain how language affects the reading experience.",
      "It connects word choice to emotional impact.",
      "It supports stronger interpretation of scenes and passages."
    ],
    signals: [
      "Descriptive words with emotional force",
      "Sentence style and imagery that shape feeling",
      "A clear attitude coming through the author's language"
    ],
    example: "A passage filled with dark imagery and anxious pacing may create a tense mood while the author's tone feels ominous.",
    practice: [
      "Choose words from the text that shape feeling.",
      "Separate the author's attitude from the reader's emotional reaction.",
      "Explain how the language creates that effect."
    ],
    pitfalls: [
      "Mixing up tone and mood as if they are the same thing",
      "Naming an emotion without pointing to the language that causes it"
    ],
    related: ["Connotation vs. Denotation.html", "Point of View.html", "Figurative Language.html"],
    tags: ["emotion", "attitude", "language"]
  }
];

const SCIENCE_TOPICS = [
  {
    file: "Acids and Bases.html",
    category: "science",
    title: "Acids and Bases",
    summary: "A topic about substances, pH, and how materials can act as acidic, basic, or neutral.",
    importance: [
      "It explains many everyday reactions, from digestion to cleaning products.",
      "It helps students understand the pH scale and chemical properties.",
      "It connects to chemistry, biology, and environmental science."
    ],
    signals: [
      "pH values below, above, or at 7",
      "Indicators changing color",
      "Properties like sour taste, slipperiness, or neutralization"
    ],
    example: "Lemon juice is acidic, baking soda solution is basic, and pure water is neutral.",
    practice: [
      "Compare acids, bases, and neutrals using pH.",
      "Learn what indicators reveal about a substance.",
      "Explain what happens during a neutralization reaction."
    ],
    pitfalls: [
      "Thinking strong always means concentrated",
      "Forgetting that the pH scale represents a range, not just labels"
    ],
    related: ["Chemical reactions.html", "Atomic structure.html", "Cells.html"],
    tags: ["pH", "chemistry", "properties"]
  },
  {
    file: "Astronomy.html",
    category: "science",
    title: "Astronomy",
    summary: "The study of objects and events in space, including planets, stars, moons, galaxies, and the universe.",
    importance: [
      "It helps explain where Earth fits in a larger system.",
      "It connects observation, motion, gravity, and scale.",
      "It builds scientific curiosity about space and time."
    ],
    signals: [
      "Topics about planets, stars, constellations, or galaxies",
      "Questions about orbits, gravity, light, and distance",
      "Models that explain what we can observe from Earth"
    ],
    example: "The Moon's phases happen because we see different portions of the Moon's sunlit half from Earth.",
    practice: [
      "Distinguish between solar system objects and larger space systems.",
      "Use models to explain motion in space.",
      "Connect observations from Earth to what is happening in space."
    ],
    pitfalls: [
      "Mixing up rotation and revolution",
      "Treating distances and scale in space as if they were easy to picture without models"
    ],
    related: ["Earth's systems.html", "Climate and weather.html", "Energy.html"],
    tags: ["space", "planets", "gravity"]
  },
  {
    file: "Atomic structure.html",
    category: "science",
    title: "Atomic Structure",
    summary: "The arrangement of protons, neutrons, and electrons that makes up atoms and affects matter's behavior.",
    importance: [
      "It is the foundation of chemistry and matter.",
      "It helps explain elements, ions, and bonding.",
      "It connects tiny particle behavior to visible chemical changes."
    ],
    signals: [
      "Protons, neutrons, electrons, and atomic number",
      "Questions about charge, mass, or location in the atom",
      "Links to elements and the periodic table"
    ],
    example: "The number of protons determines which element an atom is.",
    practice: [
      "Match each particle to its charge and location.",
      "Use atomic number and mass number correctly.",
      "Explain how atoms relate to elements and compounds."
    ],
    pitfalls: [
      "Confusing atomic number with mass number",
      "Forgetting that electrons influence chemical behavior"
    ],
    related: ["Chemical reactions.html", "Electricity and Magnetism.html", "Acids and Bases.html"],
    tags: ["atoms", "particles", "matter"]
  },
  {
    file: "Biodiveristy.html",
    category: "science",
    title: "Biodiversity",
    summary: "The variety of living things in an area, across ecosystems, or on Earth as a whole.",
    importance: [
      "It helps explain why healthy ecosystems are resilient.",
      "It connects species survival to habitat, balance, and change.",
      "It shows why conservation matters."
    ],
    signals: [
      "Many different species in one place",
      "Discussions of habitats, food webs, and ecosystem stability",
      "Questions about what happens when species disappear"
    ],
    example: "A coral reef with many species of fish, plants, and invertebrates has high biodiversity.",
    practice: [
      "Describe biodiversity at the species, ecosystem, or genetic level.",
      "Connect biodiversity to ecosystem health.",
      "Explain how human activity can affect biodiversity."
    ],
    pitfalls: [
      "Thinking biodiversity only means the number of animals",
      "Ignoring plants, microbes, or habitat interactions"
    ],
    related: ["Ecology.html", "Cells.html", "Mitosis.html"],
    tags: ["ecosystems", "species", "conservation"]
  },
  {
    file: "Cells.html",
    category: "science",
    title: "Cells",
    summary: "The basic structural and functional units of living things.",
    importance: [
      "Every living organism depends on cells.",
      "Cell structure explains how life processes happen.",
      "It lays the groundwork for genetics, tissues, and body systems."
    ],
    signals: [
      "Cell membrane, nucleus, cytoplasm, and organelles",
      "Comparisons between plant and animal cells",
      "Questions about how cells carry out functions"
    ],
    example: "Plant cells have a cell wall and chloroplasts, while animal cells do not.",
    practice: [
      "Match organelles to their jobs.",
      "Compare plant and animal cells clearly.",
      "Explain how cells support the needs of an organism."
    ],
    pitfalls: [
      "Mixing up the cell wall and cell membrane",
      "Memorizing organelles without understanding their functions"
    ],
    related: ["Mitosis.html", "Biodiveristy.html", "Ecology.html"],
    tags: ["biology", "organelles", "life"]
  },
  {
    file: "Chemical reactions.html",
    category: "science",
    title: "Chemical Reactions",
    summary: "Processes in which substances change because atoms are rearranged into new combinations.",
    importance: [
      "It explains how matter changes in chemistry and everyday life.",
      "It connects evidence of change to particle-level behavior.",
      "It supports learning about conservation of matter."
    ],
    signals: [
      "New substances forming",
      "Temperature, color, gas, or precipitate changes",
      "Reactants turning into products"
    ],
    example: "When vinegar and baking soda react, they produce carbon dioxide gas, which causes bubbling.",
    practice: [
      "Identify reactants and products.",
      "Use evidence to decide whether a chemical reaction occurred.",
      "Explain that atoms are rearranged, not destroyed."
    ],
    pitfalls: [
      "Confusing a physical change with a chemical reaction",
      "Forgetting that total matter is conserved"
    ],
    related: ["Acids and Bases.html", "Atomic structure.html", "Energy.html"],
    tags: ["matter", "reactants", "products"]
  },
  {
    file: "Climate and weather.html",
    category: "science",
    title: "Climate and Weather",
    summary: "Weather describes short-term atmospheric conditions; climate describes long-term patterns in a region.",
    importance: [
      "It helps students separate daily conditions from long-range trends.",
      "It connects atmosphere, oceans, sunlight, and geography.",
      "It supports discussions of environmental change."
    ],
    signals: [
      "Temperature, precipitation, wind, and air pressure",
      "Daily forecasts versus average conditions over time",
      "Regional patterns shaped by latitude, oceans, and landforms"
    ],
    example: "A thunderstorm this afternoon is weather; a desert's long-term dryness is climate.",
    practice: [
      "Define weather and climate clearly.",
      "Use data over time to discuss climate patterns.",
      "Explain what factors influence regional climate."
    ],
    pitfalls: [
      "Using weather and climate as if they mean the same thing",
      "Drawing climate conclusions from one short weather event"
    ],
    related: ["Earth's systems.html", "Astronomy.html", "Energy.html"],
    tags: ["atmosphere", "patterns", "Earth"]
  },
  {
    file: "Earth's systems.html",
    category: "science",
    title: "Earth's Systems",
    summary: "The interacting systems of Earth, including the atmosphere, hydrosphere, geosphere, and biosphere.",
    importance: [
      "It shows that Earth works through connected systems, not isolated parts.",
      "It helps explain weather, landforms, ecosystems, and cycles.",
      "It supports systems thinking across science topics."
    ],
    signals: [
      "Atmosphere, hydrosphere, geosphere, and biosphere",
      "Interactions like water shaping land or plants affecting air",
      "Cycles that move matter and energy through Earth"
    ],
    example: "Rainfall from the atmosphere enters the hydrosphere and can erode the geosphere while supporting the biosphere.",
    practice: [
      "Name the four main Earth systems.",
      "Explain at least one interaction between two systems.",
      "Use diagrams to trace movement through cycles."
    ],
    pitfalls: [
      "Studying the systems separately and missing their connections",
      "Forgetting that living things are part of Earth systems too"
    ],
    related: ["Climate and weather.html", "Ecology.html", "Energy.html"],
    tags: ["systems", "cycles", "interactions"]
  },
  {
    file: "Ecology.html",
    category: "science",
    title: "Ecology",
    summary: "The study of how organisms interact with one another and with their environment.",
    importance: [
      "It explains food webs, habitats, and ecosystem balance.",
      "It connects living things to resources and survival.",
      "It helps students understand environmental change and human impact."
    ],
    signals: [
      "Producers, consumers, decomposers, and food webs",
      "Relationships between organisms and their environment",
      "Changes that affect populations and ecosystems"
    ],
    example: "If a predator disappears from an ecosystem, prey populations may rise and disturb the balance of the food web.",
    practice: [
      "Trace energy through a food chain or web.",
      "Explain how organisms depend on biotic and abiotic factors.",
      "Describe what happens when a part of the system changes."
    ],
    pitfalls: [
      "Thinking ecosystems are balanced forever",
      "Ignoring nonliving factors like water, temperature, or soil"
    ],
    related: ["Biodiveristy.html", "Cells.html", "Earth's systems.html"],
    tags: ["ecosystems", "food web", "interactions"]
  },
  {
    file: "Electricity and Magnetism.html",
    category: "science",
    title: "Electricity and Magnetism",
    summary: "Closely related concepts involving electric charge, current, circuits, and magnetic fields.",
    importance: [
      "It explains how many devices, motors, and technologies work.",
      "It connects invisible forces to measurable effects.",
      "It builds understanding of energy transfer and fields."
    ],
    signals: [
      "Circuits, current, voltage, and resistance",
      "Magnets, poles, and magnetic fields",
      "Connections between moving charges and magnetism"
    ],
    example: "A closed circuit allows electric current to flow and light a bulb.",
    practice: [
      "Identify the parts of a simple circuit.",
      "Compare electric and magnetic forces.",
      "Explain how electricity and magnetism can affect one another."
    ],
    pitfalls: [
      "Thinking electricity is stored inside a wire waiting to escape",
      "Mixing up current flow with the source of the energy"
    ],
    related: ["Energy.html", "Atomic structure.html", "Chemical reactions.html"],
    tags: ["circuits", "charge", "fields"]
  },
  {
    file: "Energy.html",
    category: "science",
    title: "Energy",
    summary: "The ability to cause change or do work, often tracked through forms, transfer, and transformation.",
    importance: [
      "Energy connects almost every science topic.",
      "It helps explain motion, temperature, electricity, and chemical change.",
      "It teaches students to track what changes and what is conserved."
    ],
    signals: [
      "Kinetic, potential, thermal, electrical, or chemical energy",
      "Transfers from one object or system to another",
      "Transformations from one form to another"
    ],
    example: "A roller coaster at the top of a hill has more gravitational potential energy, which changes into kinetic energy as it moves downward.",
    practice: [
      "Identify the form of energy involved.",
      "Explain how the energy moves or changes form.",
      "Use real examples to connect abstract energy ideas to everyday experiences."
    ],
    pitfalls: [
      "Thinking energy disappears when it becomes harder to track",
      "Using form, transfer, and transformation as if they were interchangeable"
    ],
    related: ["Electricity and Magnetism.html", "Chemical reactions.html", "Earth's systems.html"],
    tags: ["transfer", "motion", "forms"]
  },
  {
    file: "Mitosis.html",
    category: "science",
    title: "Mitosis",
    summary: "A type of cell division that produces two genetically identical daughter cells.",
    importance: [
      "It explains growth, repair, and replacement in living things.",
      "It shows how cells copy and organize genetic material accurately.",
      "It connects cell structure to life processes."
    ],
    signals: [
      "A parent cell dividing into two matching cells",
      "Stages like prophase, metaphase, anaphase, and telophase",
      "DNA copying before division"
    ],
    example: "When skin heals after a cut, mitosis helps make new cells to replace damaged ones.",
    practice: [
      "Learn the stages in order and what happens in each one.",
      "Connect mitosis to growth and repair.",
      "Use diagrams to track chromosome movement."
    ],
    pitfalls: [
      "Confusing mitosis with meiosis",
      "Memorizing stage names without understanding what changes in the cell"
    ],
    related: ["Cells.html", "Biodiveristy.html", "Atomic structure.html"],
    tags: ["cell division", "DNA", "growth"]
  }
];

const MATH_TOPICS = [
  {
    file: "Irrational Numbers.html",
    category: "math",
    title: "Irrational Numbers",
    summary: "Numbers that cannot be written as a simple fraction because their decimal expansions do not end or repeat.",
    importance: [
      "This topic helps students understand that not all numbers are rational.",
      "It connects square roots and pi to the real number system.",
      "It builds stronger number sense for algebra and geometry."
    ],
    signals: [
      "Decimals that continue without repeating",
      "Numbers such as pi or the square root of 2",
      "Questions about classifying real numbers"
    ],
    example: "The square root of 2 is irrational because its decimal form keeps going and does not repeat in a pattern.",
    practice: [
      "Compare rational and irrational numbers on a number line.",
      "Use decimal approximations to estimate irrational values.",
      "Explain why a number is irrational instead of only labeling it."
    ],
    pitfalls: [
      "Thinking every long decimal is irrational",
      "Forgetting that rational decimals either end or eventually repeat"
    ],
    related: ["Square and Cube Roots.html", "Scientific Notation.html", "Linear Relationships and Slope.html"],
    tags: ["real numbers", "decimal expansion", "classification"]
  },
  {
    file: "Integer Exponents.html",
    category: "math",
    title: "Integer Exponents",
    summary: "Rules that show how powers behave when multiplying, dividing, or raising expressions with exponents.",
    importance: [
      "Exponent rules make complex expressions easier to simplify.",
      "They prepare students for scientific notation and higher algebra.",
      "They help students see patterns in repeated multiplication."
    ],
    signals: [
      "Expressions with positive or negative exponents",
      "Products and quotients of powers",
      "Questions asking for equivalent expressions"
    ],
    example: "Using the exponent rules, 3 squared times 3 to the fourth becomes 3 to the sixth.",
    practice: [
      "Combine exponents carefully when the bases match.",
      "Review what a negative exponent means as a reciprocal.",
      "Check whether the rule you use matches the structure of the expression."
    ],
    pitfalls: [
      "Adding exponents when the bases are different",
      "Treating negative exponents as negative numbers instead of reciprocals"
    ],
    related: ["Scientific Notation.html", "Square and Cube Roots.html", "Linear Equations.html"],
    tags: ["powers", "properties", "simplify"]
  },
  {
    file: "Scientific Notation.html",
    category: "math",
    title: "Scientific Notation",
    summary: "A way to write very large or very small numbers using a number between 1 and 10 multiplied by a power of 10.",
    importance: [
      "Scientific notation helps students read and compare huge or tiny values efficiently.",
      "It is especially useful in science, technology, and data.",
      "It reinforces place value and exponent understanding."
    ],
    signals: [
      "Numbers written with a times symbol and powers of 10",
      "Very large distances or very small measurements",
      "Questions about converting standard form and scientific notation"
    ],
    example: "The number 0.00045 can be written as 4.5 times 10 to the negative fourth power.",
    practice: [
      "Move the decimal until the first factor is between 1 and 10.",
      "Use the exponent to show how many places the decimal moved.",
      "Compare quantities written in scientific notation by checking both the exponent and the first factor."
    ],
    pitfalls: [
      "Using a first factor larger than 10",
      "Choosing the wrong sign for the exponent when the decimal moves"
    ],
    related: ["Integer Exponents.html", "Irrational Numbers.html", "Bivariate Data.html"],
    tags: ["powers of ten", "place value", "large numbers"]
  },
  {
    file: "Square and Cube Roots.html",
    category: "math",
    title: "Square and Cube Roots",
    summary: "Values that reverse squaring or cubing and help solve equations involving powers.",
    importance: [
      "Square and cube roots connect exponents to inverse operations.",
      "They are essential for solving equations and understanding irrational numbers.",
      "They also appear in geometry, especially with distance and area."
    ],
    signals: [
      "Root symbols such as square root or cube root",
      "Equations like x squared equals p or x cubed equals p",
      "Questions about exact values versus approximations"
    ],
    example: "If x squared equals 49, then the square roots are 7 and negative 7.",
    practice: [
      "Identify whether the equation calls for a square root or a cube root.",
      "Know which roots are perfect and which need approximation.",
      "Use the root to check the original equation."
    ],
    pitfalls: [
      "Forgetting that square equations can have two solutions",
      "Mixing up a root with a decimal approximation"
    ],
    related: ["Irrational Numbers.html", "Integer Exponents.html", "Pythagorean Theorem.html"],
    tags: ["roots", "inverse operations", "approximation"]
  },
  {
    file: "Linear Relationships and Slope.html",
    category: "math",
    title: "Linear Relationships and Slope",
    summary: "Straight-line relationships where the rate of change stays constant and can be described by slope.",
    importance: [
      "Slope helps students measure how one quantity changes compared with another.",
      "It connects tables, graphs, equations, and word problems.",
      "This topic is a major bridge into algebra and functions."
    ],
    signals: [
      "Straight-line graphs",
      "Constant rates of change",
      "Questions about rise over run or unit rate"
    ],
    example: "If a graph rises 3 units for every 2 units it moves right, the slope is 3 over 2.",
    practice: [
      "Find slope from graphs, tables, coordinates, and equations.",
      "Compare different representations of the same linear relationship.",
      "Explain what the slope means in the context of the problem."
    ],
    pitfalls: [
      "Reading slope backward by switching the order of the coordinates",
      "Assuming every graph is linear without checking the rate of change"
    ],
    related: ["Linear Equations.html", "Functions.html", "Systems of Equations.html"],
    tags: ["slope", "rate of change", "graphing"]
  },
  {
    file: "Linear Equations.html",
    category: "math",
    title: "Linear Equations",
    summary: "Equations involving one variable and first-degree terms that can be solved by balancing both sides.",
    importance: [
      "Solving linear equations helps students reason about unknown values clearly.",
      "It is one of the core skills of grade 8 algebra.",
      "This skill prepares students for systems, graphing, and functions."
    ],
    signals: [
      "Variables with exponent 1",
      "Equations that require multiple steps",
      "Problems asking for the value that makes both sides equal"
    ],
    example: "To solve 3x minus 7 equals 11, add 7 first and then divide by 3.",
    practice: [
      "Undo operations in the correct order while keeping the equation balanced.",
      "Check the solution by substituting it back into the equation.",
      "Explain each algebra step, not just the final answer."
    ],
    pitfalls: [
      "Changing one side without making the same change to the other",
      "Dropping negative signs during multi-step work"
    ],
    related: ["Linear Relationships and Slope.html", "Systems of Equations.html", "Functions.html"],
    tags: ["solve", "balance", "multi-step"]
  },
  {
    file: "Systems of Equations.html",
    category: "math",
    title: "Systems of Equations",
    summary: "Pairs of linear equations studied together to find the point that makes both equations true at the same time.",
    importance: [
      "Systems show how two relationships can interact in one problem.",
      "They connect graphing, algebraic reasoning, and real-world modeling.",
      "They help students compare methods like graphing, substitution, and elimination."
    ],
    signals: [
      "Two equations with the same variables",
      "Questions about where lines intersect",
      "Problems involving two changing quantities at once"
    ],
    example: "If two lines cross at the point 4 comma 1, that ordered pair solves both equations in the system.",
    practice: [
      "Graph both equations carefully to estimate the intersection.",
      "Use algebraic methods to confirm the exact solution.",
      "Interpret what the solution means in the context of the problem."
    ],
    pitfalls: [
      "Solving only one equation instead of the system",
      "Forgetting that the final answer is usually an ordered pair"
    ],
    related: ["Linear Equations.html", "Linear Relationships and Slope.html", "Functions.html"],
    tags: ["intersection", "ordered pair", "multiple equations"]
  },
  {
    file: "Functions.html",
    category: "math",
    title: "Functions",
    summary: "Rules that assign exactly one output to each input and can be represented with tables, graphs, equations, or words.",
    importance: [
      "Functions help students describe relationships between quantities.",
      "They connect many parts of grade 8 math, especially algebra and graphing.",
      "This idea is central to future math courses."
    ],
    signals: [
      "Input-output pairs",
      "Questions about whether a relation is a function",
      "Tables, graphs, and equations representing the same rule"
    ],
    example: "If each notebook costs 2 dollars, the total cost is a function of the number of notebooks bought.",
    practice: [
      "Check whether each input has only one output.",
      "Move between verbal rules, tables, graphs, and equations.",
      "Compare functions to explain how their rates of change differ."
    ],
    pitfalls: [
      "Assuming every relation is a function",
      "Reading the graph without paying attention to what the variables represent"
    ],
    related: ["Linear Relationships and Slope.html", "Linear Equations.html", "Systems of Equations.html"],
    tags: ["input", "output", "relations"]
  },
  {
    file: "Transformations.html",
    category: "math",
    title: "Transformations",
    summary: "Moves on the coordinate plane such as translations, rotations, and reflections that change a figure's position or orientation.",
    importance: [
      "Transformations help students understand geometric movement and structure.",
      "They support later work with congruence and similarity.",
      "They connect geometry to coordinates and precise reasoning."
    ],
    signals: [
      "Figures sliding, turning, or flipping on a graph",
      "Coordinate rules for points",
      "Questions about how a shape changes position"
    ],
    example: "A translation moves every point the same distance in the same direction without changing the shape's size.",
    practice: [
      "Track how each vertex moves on the coordinate plane.",
      "Name the transformation by what it does to the figure.",
      "Use coordinates to justify your answer instead of only describing the picture."
    ],
    pitfalls: [
      "Mixing up reflections and rotations",
      "Changing the size of a figure during a transformation that should preserve it"
    ],
    related: ["Congruence and Similarity.html", "Pythagorean Theorem.html", "Linear Relationships and Slope.html"],
    tags: ["translations", "rotations", "reflections"]
  },
  {
    file: "Congruence and Similarity.html",
    category: "math",
    title: "Congruence and Similarity",
    summary: "Congruent figures have the same size and shape, while similar figures keep the same shape but may have different sizes.",
    importance: [
      "These ideas help students compare geometric figures precisely.",
      "They connect transformations to shape relationships.",
      "They support reasoning about scale, angle measures, and side lengths."
    ],
    signals: [
      "Figures being compared after transformations or dilations",
      "Matching angle measures and proportional side lengths",
      "Questions asking whether two shapes are congruent or similar"
    ],
    example: "Two triangles can be similar if all matching angles are equal and the corresponding sides are in the same ratio.",
    practice: [
      "Check whether size, shape, or both are preserved.",
      "Use angle and side relationships to justify congruence or similarity.",
      "Connect the result to transformations whenever possible."
    ],
    pitfalls: [
      "Calling figures congruent when they are only similar",
      "Comparing sides without matching the correct corresponding parts"
    ],
    related: ["Transformations.html", "Pythagorean Theorem.html", "Volume of Cylinders, Cones, and Spheres.html"],
    tags: ["geometry", "corresponding parts", "dilations"]
  },
  {
    file: "Pythagorean Theorem.html",
    category: "math",
    title: "Pythagorean Theorem",
    summary: "A theorem for right triangles showing that a squared plus b squared equals c squared.",
    importance: [
      "This theorem is a major part of grade 8 geometry.",
      "It helps students find missing side lengths in right triangles.",
      "It also supports work with distance on the coordinate plane."
    ],
    signals: [
      "Right triangles with a 90 degree angle",
      "Questions about the hypotenuse or a missing leg",
      "Coordinate-plane distance problems"
    ],
    example: "In a right triangle with legs 6 and 8, the hypotenuse is 10 because 6 squared plus 8 squared equals 10 squared.",
    practice: [
      "Identify the hypotenuse before substituting values.",
      "Square and simplify carefully.",
      "Check whether the answer fits the triangle's size and position."
    ],
    pitfalls: [
      "Using the theorem on non-right triangles",
      "Placing the wrong side in the role of c"
    ],
    related: ["Square and Cube Roots.html", "Transformations.html", "Congruence and Similarity.html"],
    tags: ["right triangles", "distance", "geometry"]
  },
  {
    file: "Volume of Cylinders, Cones, and Spheres.html",
    category: "math",
    title: "Volume of Cylinders, Cones, and Spheres",
    summary: "Using formulas to measure the amount of space inside common three-dimensional figures.",
    importance: [
      "This topic applies geometry to real measurement problems.",
      "It helps students connect formulas to three-dimensional shapes.",
      "It reinforces careful work with units, radius, height, and pi."
    ],
    signals: [
      "Cylinders, cones, or spheres",
      "Questions about cubic units or interior space",
      "Problems involving radius, diameter, or height"
    ],
    example: "A cylinder's volume is found by multiplying the area of the circular base by the height.",
    practice: [
      "Choose the correct formula for the shape named in the problem.",
      "Check whether the measurement given is a radius or a diameter.",
      "Write the final answer with cubic units."
    ],
    pitfalls: [
      "Using surface-area thinking when the problem asks for volume",
      "Forgetting to cube or square units appropriately"
    ],
    related: ["Congruence and Similarity.html", "Scientific Notation.html", "Pythagorean Theorem.html"],
    tags: ["geometry", "3D figures", "measurement"]
  },
  {
    file: "Bivariate Data.html",
    category: "math",
    title: "Bivariate Data",
    summary: "Data involving two related variables, often displayed in scatter plots to study patterns and association.",
    importance: [
      "Bivariate data helps students describe relationships in real-world situations.",
      "It connects graphs, trends, and interpretation.",
      "It builds stronger judgment about patterns rather than only calculations."
    ],
    signals: [
      "Scatter plots",
      "Pairs of numerical data",
      "Questions about positive, negative, or no association"
    ],
    example: "A scatter plot can show whether study time and quiz scores tend to rise together.",
    practice: [
      "Look at the overall trend before focusing on single points.",
      "Describe the association as positive, negative, or none.",
      "Notice clusters and outliers that may affect interpretation."
    ],
    pitfalls: [
      "Treating one unusual point as the whole pattern",
      "Assuming association always proves cause"
    ],
    related: ["Functions.html", "Scientific Notation.html", "Linear Relationships and Slope.html"],
    tags: ["scatter plots", "association", "data"]
  }
];

const HISTORY_TOPICS = [
  {
    file: "Primary and Secondary Sources.html",
    category: "history",
    title: "Primary vs. Secondary Sources",
    summary: "Primary sources come from the time being studied; secondary sources interpret or analyze those original materials later.",
    importance: [
      "This skill helps students judge what kind of evidence they are using.",
      "It supports stronger research and historical argument.",
      "It teaches scholars to ask where information comes from before trusting it."
    ],
    signals: [
      "Original documents, photos, speeches, maps, or artifacts",
      "Later textbooks, articles, or documentaries explaining the past",
      "Questions about firsthand versus interpretive evidence"
    ],
    example: "A soldier's wartime letter is a primary source, while a historian's book about that war is a secondary source.",
    practice: [
      "Ask when the source was created and by whom.",
      "Decide whether the source is evidence from the time or an interpretation of it.",
      "Explain why that distinction matters for the question you are answering."
    ],
    pitfalls: [
      "Assuming primary always means better without thinking about bias or completeness",
      "Calling a source primary just because it is old"
    ],
    related: ["Using Evidence in History.html", "Bias and Perspective in History.html", "Historical Context.html"],
    tags: ["research", "sources", "evidence"]
  },
  {
    file: "Cause and Effect in History.html",
    category: "history",
    title: "Cause and Effect in History",
    summary: "Studying how events, conditions, and decisions led to later outcomes over time.",
    importance: [
      "It moves students beyond memorizing dates into explaining change.",
      "It helps separate immediate causes from deeper long-term causes.",
      "It supports stronger historical writing and analysis."
    ],
    signals: [
      "Questions asking why something happened or what happened because of it",
      "Events with multiple contributing factors",
      "Patterns of short-term and long-term effects"
    ],
    example: "A protest might be one immediate cause of change, while years of unfair laws could be the deeper long-term cause behind it.",
    practice: [
      "List both short-term and long-term causes.",
      "Trace at least two effects that followed the event.",
      "Explain how evidence supports the cause-and-effect relationship."
    ],
    pitfalls: [
      "Reducing a complex event to one single cause",
      "Mixing causes and effects together without a clear chain"
    ],
    related: ["Turning Points.html", "Chronology and Timelines.html", "Historical Context.html"],
    tags: ["change over time", "analysis", "events"]
  },
  {
    file: "Chronology and Timelines.html",
    category: "history",
    title: "Chronology and Timelines",
    summary: "Chronology puts events in order so historians can understand sequence, development, and change over time.",
    importance: [
      "It helps students see what happened first, next, and later.",
      "It makes cause-and-effect thinking much clearer.",
      "It supports comparisons across eras and regions."
    ],
    signals: [
      "Dates, eras, and ordered events",
      "Questions about what came before or after",
      "Timelines showing overlap or sequence"
    ],
    example: "Placing events on a timeline can show whether one reform movement began before, during, or after another major event.",
    practice: [
      "Put events in order before analyzing them.",
      "Notice overlap between developments happening at the same time.",
      "Use sequence to support claims about cause or turning points."
    ],
    pitfalls: [
      "Memorizing dates without understanding what changed between them",
      "Treating close events as unrelated just because they are listed separately"
    ],
    related: ["Cause and Effect in History.html", "Turning Points.html", "Historical Context.html"],
    tags: ["sequence", "dates", "change over time"]
  },
  {
    file: "Historical Context.html",
    category: "history",
    title: "Historical Context",
    summary: "The background conditions, beliefs, and circumstances that shape how an event, text, or decision should be understood.",
    importance: [
      "Context helps students avoid judging the past too simply.",
      "It explains why people acted the way they did in a specific time and place.",
      "It supports stronger interpretation of sources and events."
    ],
    signals: [
      "Details about politics, economics, beliefs, or technology of the era",
      "Questions asking what was happening around an event",
      "Sources that make more sense once the surrounding conditions are known"
    ],
    example: "A political speech during wartime may sound different once you understand the fears, pressures, and goals of that moment.",
    practice: [
      "Ask what larger conditions surrounded the event or source.",
      "Connect the source to the beliefs or pressures of the time.",
      "Explain how context changes your interpretation."
    ],
    pitfalls: [
      "Reading the past only through today's assumptions",
      "Using context as extra detail instead of a tool for interpretation"
    ],
    related: ["Bias and Perspective in History.html", "Primary and Secondary Sources.html", "Cause and Effect in History.html"],
    tags: ["background", "era", "interpretation"]
  },
  {
    file: "Turning Points.html",
    category: "history",
    title: "Turning Points",
    summary: "Moments when an event, decision, or development changes the direction of people, places, or historical trends.",
    importance: [
      "Turning points help students notice when change becomes especially important.",
      "They connect chronology, cause and effect, and long-term impact.",
      "They help organize complex history into meaningful shifts."
    ],
    signals: [
      "A moment after which conditions change noticeably",
      "Questions about major shifts or decisive events",
      "Evidence that later developments trace back to one key moment"
    ],
    example: "A court ruling can be a turning point if it changes laws, public policy, and later activism.",
    practice: [
      "Explain what was happening before the turning point.",
      "Describe what changed after it.",
      "Use evidence to argue why the moment truly was decisive."
    ],
    pitfalls: [
      "Calling a moment a turning point without showing the change it caused",
      "Ignoring gradual change that built up before the shift"
    ],
    related: ["Cause and Effect in History.html", "Chronology and Timelines.html", "Using Evidence in History.html"],
    tags: ["change", "significance", "analysis"]
  },
  {
    file: "Comparing Civilizations.html",
    category: "history",
    title: "Comparing Civilizations",
    summary: "Studying similarities and differences between societies in areas like government, economy, culture, belief systems, and technology.",
    importance: [
      "Comparison helps students see patterns across world history.",
      "It shows that societies can solve similar problems in different ways.",
      "It supports stronger historical reasoning than isolated fact lists."
    ],
    signals: [
      "Questions asking how two societies were alike or different",
      "Categories such as trade, leadership, religion, or geography",
      "Evidence drawn from more than one region or era"
    ],
    example: "Comparing river valley civilizations can show how geography shaped farming, trade, and political organization in different places.",
    practice: [
      "Choose clear categories for comparison.",
      "Use specific evidence for each civilization or society.",
      "End by explaining why the comparison matters."
    ],
    pitfalls: [
      "Listing facts side by side without making a meaningful comparison",
      "Ignoring context and pretending all societies faced identical conditions"
    ],
    related: ["Historical Context.html", "Chronology and Timelines.html", "Bias and Perspective in History.html"],
    tags: ["comparison", "world history", "patterns"]
  },
  {
    file: "Bias and Perspective in History.html",
    category: "history",
    title: "Bias and Perspective in History",
    summary: "The idea that sources are shaped by the position, goals, experiences, and beliefs of the people who created them.",
    importance: [
      "It helps students read sources critically instead of passively.",
      "It shows why two accounts of the same event may differ.",
      "It supports smarter research and stronger historical judgment."
    ],
    signals: [
      "Emotionally charged wording or selective detail",
      "A source created for a clear audience or purpose",
      "Differences between accounts from different participants"
    ],
    example: "A government leader, a protester, and a journalist may all describe the same event in very different ways because their perspectives differ.",
    practice: [
      "Ask who created the source and why.",
      "Notice what is emphasized, minimized, or left out.",
      "Compare multiple sources before drawing a conclusion."
    ],
    pitfalls: [
      "Assuming a biased source is useless instead of reading it carefully",
      "Failing to connect perspective to the source's language or omissions"
    ],
    related: ["Primary and Secondary Sources.html", "Historical Context.html", "Using Evidence in History.html"],
    tags: ["perspective", "source analysis", "credibility"]
  },
  {
    file: "Using Evidence in History.html",
    category: "history",
    title: "Using Evidence in History",
    summary: "Selecting and explaining historical evidence so that a claim about the past is specific, supported, and credible.",
    importance: [
      "Historical arguments depend on evidence, not just opinions.",
      "This skill connects source analysis to writing and speaking clearly.",
      "It helps students build stronger claims about change, significance, and perspective."
    ],
    signals: [
      "A historical question or claim that needs proof",
      "Primary or secondary sources that can support interpretation",
      "A need to explain how the evidence connects to the argument"
    ],
    example: "If you argue that industrialization changed family life, you need documents, images, or data that show those changes and explain what they prove.",
    practice: [
      "State the claim clearly before picking evidence.",
      "Choose evidence that directly supports the claim, not just related facts.",
      "Explain the significance of each piece of evidence after citing it."
    ],
    pitfalls: [
      "Piling up facts without an argument",
      "Using evidence but failing to explain how it supports the claim"
    ],
    related: ["Primary and Secondary Sources.html", "Bias and Perspective in History.html", "Cause and Effect in History.html"],
    tags: ["claim", "sources", "historical writing"]
  }
];

const TOPICS = [...READING_TOPICS, ...SCIENCE_TOPICS, ...MATH_TOPICS, ...HISTORY_TOPICS];

const HUBS = [
  {
    file: "Science topics.html",
    key: "science",
    title: "Science Topics",
    sectionTitle: "Science topic library",
    heroTitle: "Explore science ideas with clearer explanations and better study habits.",
    lead: "Use the science hub to connect vocabulary, models, systems, and reliable references in one place.",
    steps: [
      "Start by naming the main idea and core vocabulary.",
      "Use diagrams, models, or cause-and-effect chains to make it concrete.",
      "Explain the process or relationship without looking at your notes."
    ],
    resourceKeys: ["ck12", "nasa", "smithsonian", "natGeoAnimals"]
  },
  {
    file: "Math topics.html",
    key: "math",
    title: "Math Topics",
    sectionTitle: "Math topic library",
    heroTitle: "Explore math topics with clearer explanations and stronger review habits.",
    lead: "Use the math hub to move through the site's major topics in numbers, algebra, geometry, and data with clearer explanations and stronger review.",
    steps: [
      "Name what the problem is really asking before you calculate.",
      "Model the idea with a diagram, table, equation, or number line.",
      "Check whether the answer makes sense, not just whether you got one."
    ],
    resourceKeys: ["khan", "mathPlayground", "ck12", "schoolhouse", "deltaMath", "tutorDotCom", "brainfuse"]
  },
  {
    file: "History topics.html",
    key: "history",
    title: "History Topics",
    sectionTitle: "History topic library",
    heroTitle: "Study history through evidence, context, and careful source thinking.",
    lead: "Use the history hub to strengthen research habits, analyze sources, and understand how events connect across time.",
    steps: [
      "Place the source or event in time before making a claim about it.",
      "Ask whose perspective is present, missing, or emphasized.",
      "Use evidence to explain significance, cause, or change over time."
    ],
    resourceKeys: ["loc", "natGeoHistory", "smithsonian", "khan"]
  }
];

const SUBJECTS = [
  { key: "reading", label: "Reading", hubFile: "Reading topics.html" },
  { key: "math", label: "Math", hubFile: "Math topics.html" },
  { key: "science", label: "Science", hubFile: "Science topics.html" },
  { key: "history", label: "History", hubFile: "History topics.html" }
];

const SUBJECT_INDEX_MAP = {
  reading: 0,
  math: 1,
  science: 2,
  history: 3
};

const SUBJECT_CURRICULUM_MATCHERS = {
  reading: [/^Reading\b/i, /^Writing\b/i, /^Language\b/i, /^Foundational Skills$/i],
  math: [/^Math\b/i],
  science: [/^Science\b/i],
  history: [/^History\b/i]
};

function isValidSubjectKey(key) {
  return SUBJECTS.some((subject) => subject.key === key);
}

function subjectConfig(subjectKey) {
  return SUBJECTS.find((subject) => subject.key === subjectKey) || null;
}

function gradeSubjectRouteKey(gradeFile, subjectKey) {
  return `${gradeFile}?subject=${subjectKey}`;
}

function curriculumCardsForSubject(gradeFile, subjectKey) {
  const cards = GRADE_CURRICULUM[gradeFile] || [];
  const matchers = SUBJECT_CURRICULUM_MATCHERS[subjectKey] || [];

  return cards.filter((card) => matchers.some((matcher) => matcher.test(card.title)));
}

function bandSubjectFor(grade, subjectKey) {
  const subjectIndex = SUBJECT_INDEX_MAP[subjectKey];
  const band = BAND_PRESETS[grade.band];

  if (subjectIndex === undefined || !band) {
    return null;
  }

  return band.subjects[subjectIndex] || null;
}

function gradeSubjectSummary(grade, subjectKey) {
  const subject = subjectConfig(subjectKey);
  const curriculumCards = curriculumCardsForSubject(grade.file, subjectKey);
  const bandSubject = bandSubjectFor(grade, subjectKey);

  if (!subject || !bandSubject) {
    return grade.summary;
  }

  if (curriculumCards.length === 1) {
    return curriculumCards[0].text;
  }

  if (curriculumCards.length > 1) {
    const titles = curriculumCards.map((card) => card.title.toLowerCase()).join(", ");
    return `${grade.label} ${subject.label.toLowerCase()} builds through ${titles}, with practice that supports stronger independence and understanding.`;
  }

  return `${subject.label} in ${grade.label} focuses on ${lowerFirst(bandSubject.blurb)}`;
}

const GRADE_SUBJECT_PAGES = GRADES.flatMap((grade) =>
  SUBJECTS.map((subject) => ({
    routeKey: gradeSubjectRouteKey(grade.file, subject.key),
    gradeFile: grade.file,
    subjectKey: subject.key,
    kind: `${subject.label} guide`,
    title: `${grade.label} ${subject.label}`,
    summary: gradeSubjectSummary(grade, subject.key)
  }))
);

function gradeSubjectPageFor(gradeFile, subjectKey) {
  return GRADE_SUBJECT_PAGES.find((page) => page.gradeFile === gradeFile && page.subjectKey === subjectKey) || null;
}

const FILE_LOOKUP = new Map();

function registerItem(file, item) {
  FILE_LOOKUP.set(file, item);
}

registerItem("index.html", {
  kind: "Homepage",
  title: "Homepage",
  summary: "Browse grade-by-grade learning paths, subject pages, topic guides, and trusted study resources."
});

registerItem("About us.html", {
  kind: "About",
  title: "About Strategic Scholar",
  summary: "Learn the mission behind the site and how the resource choices were designed to stay student-friendly and reliable."
});

GRADES.forEach((grade) => {
  registerItem(grade.file, {
    kind: "Grade guide",
    title: grade.label,
    summary: grade.summary
  });
});

GRADE_SUBJECT_PAGES.forEach((page) => {
  registerItem(page.routeKey, {
    kind: page.kind,
    title: page.title,
    summary: page.summary
  });
});

HUBS.forEach((hub) => {
  registerItem(hub.file, {
    kind: "Topic hub",
    title: hub.title,
    summary: hub.lead
  });
});

function topicKind(category) {
  const kindMap = {
    reading: "Reading topic",
    science: "Science topic",
    math: "Math topic",
    history: "History topic"
  };

  return kindMap[category] || "Study topic";
}

TOPICS.forEach((topic) => {
  registerItem(topic.file, {
    kind: topicKind(topic.category),
    title: topic.title,
    summary: topic.summary
  });
});

const SEARCH_INDEX = [
  {
    file: "index.html",
    kind: "Homepage",
    title: "Strategic Scholar homepage",
    summary: "Start here to explore grade paths, subject pages, topic guides, and reliable-study features.",
    searchText: "home strategic scholar grades reliable resources study smarter"
  },
  {
    file: "About us.html",
    kind: "About",
    title: "About Strategic Scholar",
    summary: "See the mission, values, and reliability promise behind the site.",
    searchText: "about mission trustworthy reliable values"
  },
  ...GRADES.map((grade) => ({
    file: grade.file,
    kind: "Grade guide",
    title: grade.label,
    summary: grade.summary,
    searchText: [grade.label, grade.band, grade.summary, ...grade.focus].join(" ").toLowerCase()
  })),
  ...GRADE_SUBJECT_PAGES.map((page) => {
    const grade = GRADES.find((entry) => entry.file === page.gradeFile);
    const subject = subjectConfig(page.subjectKey);
    const cards = curriculumCardsForSubject(page.gradeFile, page.subjectKey);
    const listItems = cards.flatMap((card) => card.list);

    return {
      file: page.routeKey,
      kind: page.kind,
      title: page.title,
      summary: page.summary,
      searchText: [
        page.title,
        grade ? grade.label : "",
        subject ? subject.label : "",
        page.summary,
        ...cards.map((card) => card.title),
        ...listItems
      ]
        .join(" ")
        .toLowerCase()
    };
  }),
  ...HUBS.map((hub) => ({
    file: hub.file,
    kind: "Topic hub",
    title: hub.title,
    summary: hub.lead,
    searchText: [hub.title, hub.key, hub.lead].join(" ").toLowerCase()
  })),
  ...TOPICS.map((topic) => ({
    file: topic.file,
    kind: topicKind(topic.category),
    title: topic.title,
    summary: topic.summary,
    searchText: [topic.title, topic.summary, ...topic.tags, ...topic.signals].join(" ").toLowerCase()
  }))
];

function currentFile() {
  const path = decodeURIComponent(window.location.pathname);
  const parts = path.split("/");
  return parts[parts.length - 1] || "index.html";
}

function currentRouteKey() {
  const file = currentFile();
  const subject = currentSearchParams().get("subject") || "";

  if (GRADES.some((entry) => entry.file === file) && isValidSubjectKey(subject)) {
    return gradeSubjectRouteKey(file, subject);
  }

  return file;
}

function href(file) {
  return encodeURI(file);
}

function homeSectionHref(sectionId) {
  return `${href("index.html")}#${sectionId}`;
}

function currentSearchParams() {
  return new URLSearchParams(window.location.search);
}

function selectedGradeFromQuery() {
  const gradeFile = currentSearchParams().get("grade");

  if (!gradeFile) {
    return null;
  }

  return GRADES.find((entry) => entry.file.toLowerCase() === gradeFile.toLowerCase()) || null;
}

function hrefWithGrade(file, gradeFile) {
  if (!gradeFile) {
    return href(file);
  }

  const url = new URL(href(file), window.location.href);
  url.searchParams.set("grade", gradeFile);
  return url.toString();
}

function hrefWithSelectedGrade(file) {
  const selectedGrade = selectedGradeFromQuery();
  return hrefWithGrade(file, selectedGrade ? selectedGrade.file : "");
}

function externalLink(resourceKey) {
  const resource = RESOURCES[resourceKey];

  return `
    <a class="resource-chip" href="${resource.url}" target="_blank" rel="noreferrer">
      <span class="resource-chip__name">${resource.name}</span>
      <span class="resource-chip__meta">${resource.trust}</span>
      <span class="resource-chip__desc">${resource.description}</span>
    </a>
  `;
}

function buttonLink(file, label, variant = "primary") {
  return `<a class="button button--${variant}" href="${href(file)}">${label}</a>`;
}

function buttonHref(url, label, variant = "primary") {
  return `<a class="button button--${variant}" href="${url}">${label}</a>`;
}

function renderTopbar(activeKey) {
  const navItems = [
    { key: "home", label: "Home", file: "index.html" },
    { key: "schedule", label: "Recommended Study Schedule", href: homeSectionHref("study-schedule") },
    { key: "grades", label: "Grade Levels", href: homeSectionHref("grade-bands") }
  ];

  return `
    <header class="topbar">
      <a class="brand" href="${href("index.html")}">
        <img class="brand__mark" src="${href(LOGO_FILE)}" alt="Strategic Scholar logo">
        <div class="brand__text">
          <p class="brand__eyebrow">Reliable Study Guides</p>
          <p class="brand__name">${SITE_NAME}</p>
        </div>
      </a>
      <nav class="nav" aria-label="Primary">
        ${navItems
          .map((item) => {
            const activeClass = activeKey === item.key ? "is-active" : "";
            const navHref = item.href || href(item.file);
            return `<a class="nav__link ${activeClass}" href="${navHref}">${item.label}</a>`;
          })
          .join("")}
      </nav>
    </header>
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer reveal">
      <div class="footer__top">
        <div class="footer__brand">
          <img class="footer__mark" src="${href(LOGO_FILE)}" alt="Strategic Scholar logo">
          <div>
            <p class="hero__eyebrow">Study With Purpose</p>
            <h2 class="footer__title">${SITE_NAME}</h2>
          </div>
        </div>
        <div class="footer__links">
          <a class="footer__link" href="${href("index.html")}">Homepage</a>
          <a class="footer__link" href="${href("About us.html")}">About</a>
          <a class="footer__link" href="mailto:132j2@npsk12.net">Contact</a>
        </div>
      </div>
      <p class="footer__text">Built to help scholars move from searching aimlessly to studying with a clearer plan, stronger sources, and more confidence.</p>
      <p class="footer__meta">Created by: Raheem Council.</p>
      <p class="footer__meta">Contact: <a class="footer__inline-link" href="mailto:132j2@npsk12.net">132j2@npsk12.net</a></p>
      <p class="footer__meta">&copy; ${new Date().getFullYear()} Raheem Council. Strategic Scholar. All rights reserved.</p>
    </footer>
  `;
}

function renderStat(value, label) {
  return `
    <div class="stat">
      <span class="stat__value">${value}</span>
      <span class="stat__label">${label}</span>
    </div>
  `;
}

function renderCard(options) {
  const {
    eyebrow = "",
    title,
    text,
    list = [],
    className = "card card--span-4",
    extra = ""
  } = options;

  return `
    <article class="${className} reveal">
      ${eyebrow ? `<span class="card__eyebrow">${eyebrow}</span>` : ""}
      <h3 class="card__title">${title}</h3>
      ${text ? `<p class="card__text">${text}</p>` : ""}
      ${list.length ? `<ul class="mini-list">${list.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}
      ${extra}
    </article>
  `;
}

function renderBandCard(config) {
  return `
    <article class="band-card reveal" id="${config.id}">
      <span class="band-card__eyebrow">${config.eyebrow}</span>
      <h3 class="band-card__title">${config.title}</h3>
      <p class="band-card__text">${config.text}</p>
      <div class="grade-link-row">
        ${config.files.map((grade) => `<a class="grade-link" href="${href(grade.file)}">${grade.shortLabel}</a>`).join("")}
      </div>
    </article>
  `;
}

function renderInternalCard(file, preserveSelectedGrade = false, explicitGradeFile = "") {
  const item = FILE_LOOKUP.get(file);

  if (!item) {
    return "";
  }
  const cardHref = explicitGradeFile ? hrefWithGrade(file, explicitGradeFile) : preserveSelectedGrade ? hrefWithSelectedGrade(file) : href(file);

  return `
    <a class="internal-card reveal" href="${cardHref}">
      <span class="internal-card__meta">${item.kind}</span>
      <h3 class="internal-card__title">${item.title}</h3>
      <p class="internal-card__text">${item.summary}</p>
    </a>
  `;
}

function renderSectionHeader(eyebrow, title, lead, side = "") {
  return `
    <div class="section__header">
      <div>
        <p class="section__eyebrow">${eyebrow}</p>
        <h2>${title}</h2>
        ${lead ? `<p class="section__lead">${lead}</p>` : ""}
      </div>
      ${side}
    </div>
  `;
}

function renderGradePicker() {
  return `
    <div class="grade-picker" id="grade-picker" hidden>
      <div class="grade-picker__backdrop" data-grade-picker-close="true"></div>
      <div class="grade-picker__dialog panel" role="dialog" aria-modal="true" aria-labelledby="grade-picker-title">
        <div class="grade-picker__header">
          <div>
            <p class="hero__eyebrow">Choose A Grade Level</p>
            <h2 class="grade-picker__title" id="grade-picker-title">Pick a grade to keep going.</h2>
            <p class="grade-picker__lead" id="grade-picker-copy">Select the grade level you want to pair with this topic before you open the guide.</p>
          </div>
          <button class="grade-picker__close" type="button" data-grade-picker-close="true" aria-label="Close grade chooser">Close</button>
        </div>
        <div class="grade-picker__grid">
          ${GRADES.map((grade) => `<button class="grade-picker__choice" type="button" data-grade-choice="${grade.file}">${grade.label}</button>`).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderSmartNavigator() {
  const exampleActions = [
    { label: "8th grade math", gradeFile: "8th Grade.html", subject: "math", query: "functions" },
    { label: "7th grade reading", gradeFile: "7th Grade.html", subject: "reading", query: "theme" },
    { label: "6th grade science", gradeFile: "6th Grade.html", subject: "science", query: "cells" },
    { label: "11th grade history", gradeFile: "11th Grade.html", subject: "history", query: "primary sources" }
  ];

  return `
    <div class="smart-nav" id="smart-nav">
      <button class="smart-nav__toggle" type="button" id="smart-nav-toggle" aria-expanded="false" aria-controls="smart-nav-panel">
        <span class="smart-nav__toggle-eyebrow">Smart Navigation</span>
        <span class="smart-nav__toggle-title">Find the right page faster</span>
      </button>
      <aside class="smart-nav__panel panel" id="smart-nav-panel" hidden>
        <div class="smart-nav__header">
          <div>
            <p class="hero__eyebrow">Smart Navigation</p>
            <h2 class="smart-nav__title">Tell the site what you need.</h2>
            <p class="smart-nav__lead">This first example recommends the best next page on Strategic Scholar instead of trying to act like an open-ended chatbot.</p>
          </div>
          <button class="smart-nav__close" type="button" id="smart-nav-close" aria-label="Close Smart Navigation">Close</button>
        </div>
        <div class="smart-nav__field-grid">
          <div class="smart-nav__field">
            <label class="smart-nav__label" for="smart-nav-grade">Grade level</label>
            <select class="smart-nav__select" id="smart-nav-grade">
              <option value="">Any grade</option>
              ${GRADES.map((grade) => `<option value="${grade.file}">${grade.label}</option>`).join("")}
            </select>
          </div>
          <div class="smart-nav__field">
            <label class="smart-nav__label" for="smart-nav-subject">Subject</label>
            <select class="smart-nav__select" id="smart-nav-subject">
              <option value="">Any subject</option>
              ${SUBJECTS.map((subject) => `<option value="${subject.key}">${subject.label}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="smart-nav__field">
          <label class="smart-nav__label" for="smart-nav-query">Topic or keyword</label>
          <input class="search-input" id="smart-nav-query" type="text" placeholder="Try: fractions, theme, cells, or evidence" autocomplete="off">
        </div>
        <div class="button-row smart-nav__actions">
          <button class="button button--primary" type="button" id="smart-nav-search">Find My Page</button>
          <button class="button button--secondary" type="button" id="smart-nav-clear">Clear</button>
        </div>
        <div class="smart-nav__examples">
          <p class="smart-nav__examples-label">Quick examples</p>
          <div class="smart-nav__example-row">
            ${exampleActions
              .map(
                (example) => `
                  <button
                    class="smart-nav__example"
                    type="button"
                    data-smart-example="true"
                    data-grade="${example.gradeFile}"
                    data-subject="${example.subject}"
                    data-query="${example.query}"
                  >
                    ${example.label}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
        <div class="smart-nav__results" id="smart-nav-results" aria-live="polite">
          <div class="smart-nav__empty">Pick a grade, subject, or topic word and Smart Navigation will point you to the best next page.</div>
        </div>
      </aside>
    </div>
  `;
}

function renderQuizCoach() {
  return `
    <div class="quiz-coach" id="quiz-coach">
      <button class="quiz-coach__toggle" type="button" id="quiz-coach-toggle" aria-expanded="false" aria-controls="quiz-coach-panel">
        <span class="quiz-coach__toggle-eyebrow">AI Quiz Coach</span>
        <span class="quiz-coach__toggle-title">Practice with hints and feedback</span>
      </button>
      <aside class="quiz-coach__panel panel" id="quiz-coach-panel" hidden>
        <div class="quiz-coach__header">
          <div>
            <p class="hero__eyebrow">AI Quiz Coach</p>
            <h2 class="quiz-coach__title">Practice one topic at a time.</h2>
            <p class="quiz-coach__lead">Choose a grade, subject, and topic, then the coach will build a short quiz with hints, explanations, and a link back to the right guide on your site.</p>
          </div>
          <button class="quiz-coach__close" type="button" id="quiz-coach-close" aria-label="Close AI Quiz Coach">Close</button>
        </div>
        <div class="quiz-coach__field-grid">
          <div class="quiz-coach__field">
            <label class="quiz-coach__label" for="quiz-coach-grade">Grade level</label>
            <select class="quiz-coach__select" id="quiz-coach-grade">
              <option value="">Any grade</option>
              ${GRADES.map((grade) => `<option value="${grade.file}">${grade.label}</option>`).join("")}
            </select>
          </div>
          <div class="quiz-coach__field">
            <label class="quiz-coach__label" for="quiz-coach-subject">Subject</label>
            <select class="quiz-coach__select" id="quiz-coach-subject">
              <option value="">Choose a subject</option>
              ${SUBJECTS.map((subject) => `<option value="${subject.key}">${subject.label}</option>`).join("")}
            </select>
          </div>
          <div class="quiz-coach__field">
            <label class="quiz-coach__label" for="quiz-coach-topic">Topic</label>
            <select class="quiz-coach__select" id="quiz-coach-topic">
              <option value="">Choose a subject first</option>
            </select>
          </div>
          <div class="quiz-coach__field">
            <label class="quiz-coach__label" for="quiz-coach-size">Quiz size</label>
            <select class="quiz-coach__select" id="quiz-coach-size">
              <option value="3">3 questions</option>
              <option value="5" selected>5 questions</option>
            </select>
          </div>
          <div class="quiz-coach__field quiz-coach__field--full">
            <label class="quiz-coach__label" for="quiz-coach-mode">Mode</label>
            <select class="quiz-coach__select" id="quiz-coach-mode">
              <option value="practice">Practice</option>
              <option value="quiz">Quiz</option>
              <option value="hint">Hint Only</option>
            </select>
          </div>
        </div>
        <div class="button-row quiz-coach__actions">
          <button class="button button--primary" type="button" id="quiz-coach-start">Start Quiz</button>
          <button class="button button--secondary" type="button" id="quiz-coach-reset">Reset</button>
        </div>
        <div class="quiz-coach__stage" id="quiz-coach-stage" aria-live="polite">
          <div class="quiz-coach__empty">Choose a subject, and add a topic if you want a more focused quiz with hints, feedback, and a guide link at the end.</div>
        </div>
      </aside>
    </div>
  `;
}

function renderHome() {
  const earlyGrades = GRADES.filter((grade) => grade.band === "early");
  const elementaryGrades = GRADES.filter((grade) => grade.band === "elementary");
  const middleGrades = GRADES.filter((grade) => grade.band === "middle");
  const highGrades = GRADES.filter((grade) => grade.band === "high");

  return `
    <div class="site">
      ${renderTopbar("home")}

      <section class="hero hero--single">
        <div class="panel hero__main reveal">
          <p class="hero__eyebrow">Student-Friendly Learning Paths</p>
          <h1>Study smarter with Strategic Scholar.</h1>
          <p class="hero__lead">Strategic Scholar brings together grade-by-grade pathways, focused subject pages, topic guides, and a strong focus on dependable information.</p>
          <div class="stat-row">
            ${renderStat(String(GRADES.length), "grade paths")}
            ${renderStat(String(TOPICS.length), "topic guides")}
            ${renderStat(String(Object.keys(RESOURCES).length), "trusted resources")}
          </div>
        </div>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "What You'll Find Here",
          "A study site built to guide learning clearly.",
          "Each part of the site is designed to help scholars find the right page, focus on the right skill, and keep moving with confidence."
        )}
        <div class="card-grid">
          ${renderCard({
            eyebrow: "Feature One",
            title: "Grade-by-grade learning routes",
            text: "Every grade page includes a study direction, focus areas, and dependable subject resources."
          })}
          ${renderCard({
            eyebrow: "Feature Two",
            title: "Subject pages and topic guides",
            text: "Grade-specific subject pages and focused topic guides help students jump to the skill or concept they need without feeling lost."
          })}
          ${renderCard({
            eyebrow: "Feature Three",
            title: "Reliable-resource mindset",
            text: "The site emphasizes nonprofits, public media, museums, government institutions, and university writing support."
          })}
        </div>
      </section>

      <section class="section" id="study-schedule">
        ${renderSectionHeader(
          "Recommended Study Schedule",
          "A balanced weekly routine can help scholars spread their focus across subjects.",
          "This schedule is meant to keep reading, math, science, and history rotating through the week in a way that feels steady and manageable."
        )}
        <div class="card-grid">
          ${renderCard({
            eyebrow: "Monday",
            title: "Reading and vocabulary",
            text: "Start the week with one reading skill, one short text, and a few vocabulary words so the week opens with careful thinking and strong comprehension."
          })}
          ${renderCard({
            eyebrow: "Tuesday",
            title: "Math and problem solving",
            text: "Focus on one math topic, show each step clearly, and spend a few extra minutes explaining how you know the answer makes sense."
          })}
          ${renderCard({
            eyebrow: "Wednesday",
            title: "Science concepts",
            text: "Use the middle of the week to review a science idea, process, or diagram and explain it out loud as if you were teaching it to someone else."
          })}
          ${renderCard({
            eyebrow: "Thursday",
            title: "History and research skills",
            text: "Spend time with a history topic, timeline, or source and focus on understanding what happened, why it mattered, and what evidence supports it."
          })}
          ${renderCard({
            eyebrow: "Friday",
            title: "Mixed review and check-in",
            text: "Circle back to two or three subjects from earlier in the week with a short quiz, a few practice questions, or a written summary.",
            className: "card card--span-6"
          })}
          ${renderCard({
            eyebrow: "Weekend",
            title: "Catch up and review notes",
            text: "Use the weekend to catch up lightly, choose the next topics you want to practice, and organize your materials for a calmer start next week.",
            className: "card card--span-6"
          })}
        </div>
      </section>

      <section class="section" id="grade-bands">
        ${renderSectionHeader(
          "Grade Bands",
          "Pick a learning stage and move with intention.",
          "These pathways help scholars and families find the right level first instead of guessing where to begin."
        )}
        <div class="band-grid">
          ${renderBandCard({
            id: "early-grades",
            eyebrow: "K-2",
            title: "Early Foundations",
            text: "Confidence, routines, phonics, counting, curiosity, and simple explanations come first here.",
            files: earlyGrades
          })}
          ${renderBandCard({
            id: "elementary-grades",
            eyebrow: "3-5",
            title: "Elementary Builders",
            text: "Grow comprehension, writing, multi-step math, and note-taking across subjects.",
            files: elementaryGrades
          })}
          ${renderBandCard({
            id: "middle-grades",
            eyebrow: "6-8",
            title: "Middle School Stretch",
            text: "Sharpen evidence, analysis, organized notes, and real study habits that can hold up under harder work.",
            files: middleGrades
          })}
          ${renderBandCard({
            id: "high-grades",
            eyebrow: "9-12",
            title: "High School Launch",
            text: "Prepare for advanced classes, research, and long-term independence with stronger systems and cleaner source use.",
            files: highGrades
          })}
        </div>
      </section>

      <section class="section" id="subject-hubs">
        ${renderSectionHeader(
          "Featured Study Pages",
          "Jump into a focused page when you need something specific.",
          "These pages work best when a student already knows the area they want to strengthen."
        )}
        <div class="card-grid">
          ${renderCard({
            eyebrow: "8th Grade Reading",
            title: "Close reading, evidence, vocabulary, and analysis",
            text: "Use the 8th grade reading page to move through the main reading skills, from inference and tone to text structure and author's purpose.",
            className: "card card--span-6",
            extra: `<div class="button-row">${buttonLink(gradeSubjectRouteKey("8th Grade.html", "reading"), "Open 8th Grade Reading", "ghost")}</div>`
          })}
          ${renderCard({
            eyebrow: "Science",
            title: "Models, systems, vocabulary, and core concepts",
            text: "Use the science hub to review topics like cells, mitosis, energy, Earth's systems, astronomy, and chemical reactions.",
            className: "card card--span-6",
            extra: `<div class="button-row">${buttonLink("Science topics.html", "Open Science Topics", "ghost")}</div>`
          })}
          ${renderCard({
            eyebrow: "Math",
            title: "Number sense, algebra, geometry, and data",
            text: "Use the math hub to review fractions, decimals, linear equations, geometry basics, functions, and other core concepts.",
            className: "card card--span-6",
            extra: `<div class="button-row">${buttonLink("Math topics.html", "Open Math Topics", "ghost")}</div>`
          })}
          ${renderCard({
            eyebrow: "History",
            title: "Evidence, context, timelines, and perspective",
            text: "Use the history hub to strengthen source analysis, cause and effect, chronology, historical context, and evidence-based thinking.",
            className: "card card--span-6",
            extra: `<div class="button-row">${buttonLink("History topics.html", "Open History Topics", "ghost")}</div>`
          })}
        </div>
      </section>

      ${renderFooter()}
    </div>
  `;
}

function renderAbout() {
  return `
    <div class="site site--about">
      ${renderTopbar("about")}

      <section class="hero">
        <div class="panel hero__main reveal">
          <p class="hero__eyebrow">About Strategic Scholar</p>
          <h1>A study space built by someone who cares about scholars.</h1>
          <p class="hero__lead">Strategic Scholar is a study space designed to feel clear, welcoming, and serious about helping scholars learn from dependable resources.</p>
          <div class="button-row">
            ${buttonLink("index.html", "Return Home", "primary")}
            ${buttonLink(gradeSubjectRouteKey("8th Grade.html", "reading"), "Open 8th Grade Reading", "secondary")}
          </div>
        </div>
        <aside class="panel hero__side photo-card reveal">
          <img src="My_photo.jpg" alt="Portrait of the site creator">
          <p class="photo-card__caption">Built with the belief that students deserve a website that feels welcoming, useful, and serious about trustworthy learning.</p>
        </aside>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Mission",
          "Why Strategic Scholar exists.",
          "The strongest educational websites do two things at once: they make learning feel less intimidating, and they help students build better judgment about information."
        )}
        <div class="card-grid">
          ${renderCard({
            eyebrow: "Purpose",
            title: "Help scholars feel less lost",
            text: "A learner should be able to open the site, choose a grade or topic, and immediately see where to start next."
          })}
          ${renderCard({
            eyebrow: "Promise",
            title: "Make reliability visible",
            text: "Instead of treating every link the same, the site favors educational nonprofits, public institutions, and official learning organizations."
          })}
          ${renderCard({
            eyebrow: "Growth",
            title: "Built to grow",
            text: "The site can keep growing with more grades, topic guides, and helpful features over time."
          })}
        </div>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "How To Use It",
          "A simple study routine works better than trying to do everything at once.",
          "You do not need a perfect plan. You just need a repeatable one."
        )}
        <div class="card-grid">
          ${renderCard({
            eyebrow: "Step One",
            title: "Choose the right page",
            text: "Start with a grade guide if you need broad support. Start with a subject page or topic guide if you already know the area that needs attention."
          })}
          ${renderCard({
            eyebrow: "Step Two",
            title: "Use one guide actively",
            text: "Read the explanation, do a short practice step, and explain the idea back in your own words."
          })}
          ${renderCard({
            eyebrow: "Step Three",
            title: "Move to a trusted outside source",
            text: "Once a guide helps you understand the basics, use the linked organizations to go deeper with confidence."
          })}
        </div>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Core Values",
          "The site should feel supportive, clear, and credible.",
          ""
        )}
        <div class="card-grid">
          ${renderCard({
            eyebrow: "Clarity",
            title: "Simple pathways",
            text: "Students should not have to decode the website before they can decode the lesson."
          })}
          ${renderCard({
            eyebrow: "Credibility",
            title: "Better source choices",
            text: "When possible, point learners toward institutions that are accountable, transparent, and educationally grounded."
          })}
          ${renderCard({
            eyebrow: "Encouragement",
            title: "Growth over overwhelm",
            text: "The site should make hard work feel possible, not make students feel behind before they even begin."
          })}
        </div>
      </section>

      ${renderFooter()}
    </div>
  `;
}

function sentenceJoin(parts) {
  return parts
    .filter(Boolean)
    .map((part) => (/[.!?]$/.test(part) ? part : `${part}.`))
    .join(" ");
}

function buildGradeSummaryCards(grade, band) {
  const configs = {
    early: [
      {
        title: band.subjects[0].title,
        text: sentenceJoin([grade.focus[0], grade.focus[2], band.subjects[0].blurb])
      },
      {
        title: band.subjects[1].title,
        text: sentenceJoin([grade.focus[1], band.subjects[1].blurb])
      },
      {
        title: band.subjects[2].title,
        text: sentenceJoin([grade.focus[3], band.subjects[2].blurb])
      },
      {
        title: band.subjects[3].title,
        text: sentenceJoin([grade.summary, band.subjects[3].blurb])
      }
    ],
    elementary: [
      {
        title: band.subjects[0].title,
        text: sentenceJoin([grade.focus[0], band.subjects[0].blurb])
      },
      {
        title: band.subjects[1].title,
        text: sentenceJoin([grade.focus[1], band.subjects[1].blurb])
      },
      {
        title: band.subjects[2].title,
        text: sentenceJoin([grade.focus[3], band.subjects[2].blurb])
      },
      {
        title: band.subjects[3].title,
        text: sentenceJoin([grade.focus[2], band.subjects[3].blurb])
      }
    ],
    middle: [
      {
        title: band.subjects[0].title,
        text: sentenceJoin([grade.focus[0], band.subjects[0].blurb])
      },
      {
        title: band.subjects[1].title,
        text: sentenceJoin([grade.focus[1], band.subjects[1].blurb])
      },
      {
        title: band.subjects[2].title,
        text: sentenceJoin([grade.focus[2], band.subjects[2].blurb])
      },
      {
        title: band.subjects[3].title,
        text: sentenceJoin([grade.focus[3], band.subjects[3].blurb])
      }
    ],
    high: [
      {
        title: band.subjects[0].title,
        text: sentenceJoin([grade.focus[0], band.subjects[0].blurb])
      },
      {
        title: band.subjects[1].title,
        text: sentenceJoin([grade.focus[1], band.subjects[1].blurb])
      },
      {
        title: band.subjects[2].title,
        text: sentenceJoin([grade.focus[2], band.subjects[2].blurb])
      },
      {
        title: band.subjects[3].title,
        text: sentenceJoin([grade.focus[3], band.subjects[3].blurb])
      }
    ]
  };

  return configs[grade.band] || [];
}

function renderGrade(grade) {
  const band = BAND_PRESETS[grade.band];
  const gradeSummaryCards = buildGradeSummaryCards(grade, band);
  const curriculumCards = GRADE_CURRICULUM[grade.file] || [];
  const topicHubFiles = SUBJECTS.map((subject) => subject.hubFile).filter(Boolean);
  const subjectPageKeys = SUBJECTS.map((subject) => gradeSubjectRouteKey(grade.file, subject.key));
  const extraInternalLinks = grade.internalLinks.filter((file) => !topicHubFiles.includes(file));
  const topicPickerMarkup = `
      <section class="section" id="pick-topic">
        ${renderSectionHeader(
          "Pick A Topic",
          "Choose the area you want to study next.",
          `After choosing ${grade.label}, use one of these dedicated pages to move straight into the subject you want to work on.`
        )}
        <div class="topic-grid">
          ${subjectPageKeys.map((file) => renderInternalCard(file)).join("")}
        </div>
      </section>
    `;
  const internalMarkup = extraInternalLinks.length
    ? `
      <section class="section">
        ${renderSectionHeader(
          "More Guides",
          "Use these pages when you want a more targeted next step on the site.",
          "These links add a few extra study paths after you choose a topic area."
        )}
        <div class="topic-grid">
          ${extraInternalLinks.map((file) => renderInternalCard(file)).join("")}
        </div>
      </section>
    `
    : "";

  return `
    <div class="site site--grade">
      ${renderTopbar("grades")}

      <section class="hero">
        <div class="panel hero__main reveal">
          <p class="hero__eyebrow">${band.bandTitle}</p>
          <h1>${grade.label}</h1>
          <p class="hero__lead">${grade.summary}</p>
          <div class="button-row">
            ${buttonLink("index.html", "Back To Homepage", "primary")}
            <a class="button button--secondary" href="#pick-topic">Pick A Topic</a>
          </div>
          <div class="chip-row" style="margin-top: 24px;">
            ${grade.focus.map((item) => `<span class="chip">${item}</span>`).join("")}
          </div>
        </div>
        <aside class="panel hero__side reveal">
          <div class="stack">
            <div class="stack__item">
              <h3 class="stack__title">Weekly Study Rhythm</h3>
              <p class="stack__text">Use the same simple rhythm each week so studying feels manageable instead of chaotic.</p>
              <ul class="mini-list">
                ${band.routine.map((item) => `<li>${item}</li>`).join("")}
              </ul>
            </div>
            <div class="callout">
              <h3 class="callout__title">This Grade's Best Move</h3>
              <p class="callout__text">${grade.challenge}</p>
            </div>
          </div>
        </aside>
      </section>

      ${topicPickerMarkup}

      ${internalMarkup}

      <section class="section">
        ${renderSectionHeader(
          "Detailed Summary",
          "A fuller look at what this grade level is working on.",
          "These summaries highlight the main study areas scholars typically build during this stage."
        )}
        <div class="card-grid">
          ${gradeSummaryCards
            .map((card) =>
              renderCard({
                eyebrow: grade.label,
                title: card.title,
                text: card.text,
                className: "card card--span-6"
              })
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Grade Curriculum",
          "A broad look at the subjects and skills students often learn at this level.",
          "These snapshots are meant to reflect common grade-level expectations, though the exact order may vary a little by school or district."
        )}
        <div class="card-grid">
          ${curriculumCards
            .map((card) =>
              renderCard({
                eyebrow: `${grade.label} Curriculum`,
                title: card.title,
                text: card.text,
                list: card.list,
                className: "card card--span-6"
              })
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Subject Support",
          "Keep the resource list focused and dependable.",
          "Each subject area below highlights what to practice and where to start when a scholar needs extra support."
        )}
        <div class="subject-grid">
          ${band.subjects
            .map((subject) => {
              return `
                <article class="subject-card reveal">
                  <span class="subject-card__eyebrow">${grade.label}</span>
                  <h3 class="subject-card__title">${subject.title}</h3>
                  <p class="subject-card__text">${subject.blurb}</p>
                  <ul class="mini-list">
                    ${subject.skills.map((item) => `<li>${item}</li>`).join("")}
                  </ul>
                  <div class="resource-chip-row">
                    ${subject.resources.map((resourceKey) => externalLink(resourceKey)).join("")}
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>

      ${renderFooter()}
    </div>
  `;
}

function renderGradeSubjectPage(page) {
  const grade = GRADES.find((entry) => entry.file === page.gradeFile);
  const subject = subjectConfig(page.subjectKey);

  if (!grade || !subject) {
    return renderNotFound(page.routeKey);
  }

  const band = BAND_PRESETS[grade.band];
  const bandSubject = bandSubjectFor(grade, page.subjectKey);
  const hub = HUBS.find((entry) => entry.key === page.subjectKey);
  const curriculumCards = curriculumCardsForSubject(grade.file, page.subjectKey);
  const featuredTopicFiles = grade.file === "8th Grade.html" && page.subjectKey === "reading" ? READING_TOPICS.map((topic) => topic.file) : [];
  const keyPoints = Array.from(new Set(curriculumCards.flatMap((card) => card.list))).slice(0, 4);
  const featuredTopicSection = featuredTopicFiles.length
    ? `
      <section class="section">
        ${renderSectionHeader(
          "8th Grade Reading Topics",
          "Use these reading guides when you want to study a specific skill.",
          "These topic pages help scholars move from the main 8th grade reading path into specific reading skills."
        )}
        <div class="topic-grid">
          ${featuredTopicFiles.map((file) => renderInternalCard(file, false, grade.file)).join("")}
        </div>
      </section>
    `
    : "";
  const studyCards = [
    {
      eyebrow: `${grade.label} ${subject.label}`,
      title: "Core Focus",
      text: bandSubject ? bandSubject.blurb : page.summary,
      list: bandSubject ? bandSubject.skills : []
    },
    {
      eyebrow: "Weekly Rhythm",
      title: "Keep The Work Manageable",
      text: band.routine[0],
      list: [band.routine[1], band.routine[2]]
    },
    {
      eyebrow: "Best Move",
      title: "Study With Intention",
      text: grade.challenge
    }
  ];

  return `
    <div class="site site--${page.subjectKey}">
      ${renderTopbar("grades")}

      <section class="hero">
        <div class="panel hero__main reveal">
          <p class="hero__eyebrow">${grade.label}</p>
          <h1>${page.title}</h1>
          <p class="hero__lead">${page.summary}</p>
          <div class="button-row">
            ${buttonLink(grade.file, `Back To ${grade.label}`, "primary")}
            ${hub ? buttonHref(hrefWithGrade(hub.file, grade.file), `Open ${subject.label} Topics`, "secondary") : ""}
          </div>
          ${keyPoints.length
            ? `<div class="chip-row" style="margin-top: 24px;">${keyPoints.map((item) => `<span class="chip">${item}</span>`).join("")}</div>`
            : ""}
        </div>
        <aside class="panel hero__side reveal">
          <div class="stack">
            <div class="stack__item">
              <h3 class="stack__title">What This Page Covers</h3>
              <p class="stack__text">${page.summary}</p>
              <ul class="mini-list">
                ${curriculumCards.slice(0, 4).map((card) => `<li>${card.title}</li>`).join("")}
              </ul>
            </div>
            <div class="callout">
              <h3 class="callout__title">Need More Topic Choices?</h3>
              <p class="callout__text">${featuredTopicFiles.length ? `Use the topic pages below when you want to move from ${page.title} into a more specific reading skill.` : hub ? `Use the broader ${subject.label.toLowerCase()} topics page if you want to move from this grade page into more specific guides.` : `Use the study cards on this page to stay focused on the main skills for ${page.title}.`}</p>
            </div>
          </div>
        </aside>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "What Students Usually Learn",
          `A clearer look at ${grade.label} ${subject.label.toLowerCase()}.`,
          "These cards break down the most common study areas students usually work through at this level."
        )}
        <div class="card-grid">
          ${curriculumCards
            .map((card) =>
              renderCard({
                eyebrow: `${grade.label} ${subject.label}`,
                title: card.title,
                text: card.text,
                list: card.list,
                className: "card card--span-6"
              })
            )
            .join("")}
        </div>
      </section>

      ${featuredTopicSection}

      <section class="section">
        ${renderSectionHeader(
          "How To Study This Area",
          "Keep the work steady, clear, and manageable.",
          "These reminders are meant to help scholars practice with more intention instead of jumping around."
        )}
        <div class="card-grid">
          ${studyCards
            .map((card) =>
              renderCard({
                eyebrow: card.eyebrow,
                title: card.title,
                text: card.text,
                list: card.list || [],
                className: "card card--span-4"
              })
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Trusted Outside Resources",
          `Use these for extra ${subject.label.toLowerCase()} support when needed.`,
          "These links stay connected to the same subject area so the next step feels clear."
        )}
        <div class="card-grid">
          ${(bandSubject ? bandSubject.resources : [])
            .map((resourceKey) => {
              const resource = RESOURCES[resourceKey];

              return `
                <article class="resource-card reveal">
                  <span class="resource-card__eyebrow">${resource.trust}</span>
                  <h3 class="resource-card__title">${resource.name}</h3>
                  <p class="resource-card__text">${resource.description}</p>
                  <div class="button-row">
                    <a class="button button--ghost" href="${resource.url}" target="_blank" rel="noreferrer">Visit Resource</a>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>

      ${renderFooter()}
    </div>
  `;
}

function hubTopicCountLabel(topicCount) {
  return `${topicCount} topic${topicCount === 1 ? "" : "s"}`;
}

function renderHub(hub) {
  const topics = TOPICS.filter((topic) => topic.category === hub.key);
  const heading = hub.sectionTitle;
  const selectedGrade = selectedGradeFromQuery();
  const selectedSubjectPage = selectedGrade ? gradeSubjectPageFor(selectedGrade.file, hub.key) : null;
  const selectedGradeMarkup = selectedGrade
    ? `
          <div class="grade-focus">
            <p class="grade-focus__eyebrow">Selected Grade Level</p>
            <h2 class="grade-focus__title">${selectedGrade.label}</h2>
            <p class="grade-focus__text">Any topic you open from this page will stay connected to ${selectedGrade.label} so the study path stays grade-specific.</p>
            <div class="button-row">
              ${selectedSubjectPage ? buttonLink(selectedSubjectPage.routeKey, `Open ${selectedSubjectPage.title}`, "ghost") : buttonLink(selectedGrade.file, `Open ${selectedGrade.label}`, "ghost")}
            </div>
          </div>
        `
    : "";

  return `
    <div class="site site--${hub.key}">
      ${renderTopbar(hub.key)}

      <section class="hero">
        <div class="panel hero__main reveal">
          <p class="hero__eyebrow">${hub.title}</p>
          <h1>${hub.heroTitle}</h1>
          <p class="hero__lead">${hub.lead}</p>
          <div class="button-row">
            ${buttonLink("index.html", "Back To Homepage", "primary")}
          </div>
          ${selectedGradeMarkup}
        </div>
        <aside class="panel hero__side reveal">
          <div class="finder">
            <label class="finder__label" for="hub-search">Search this hub</label>
            <input class="search-input" id="hub-search" type="text" placeholder="Search topics or key words" autocomplete="off">
            <p class="finder__note">Use a topic name, a study word, or a clue such as tone, cells, pH, or symbolism.</p>
            <div class="count-badge" id="hub-count">${hubTopicCountLabel(topics.length)}</div>
          </div>
        </aside>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Study Process",
          "A short routine makes topic review more effective.",
          "Instead of rereading the whole page again and again, move through a simple loop."
        )}
        <div class="card-grid">
          ${hub.steps
            .map((step, index) =>
              renderCard({
                eyebrow: `Step ${index + 1}`,
                title: step,
                text: hub.key === "reading"
                  ? "Use evidence and explanation every time so the skill actually sticks."
                  : "Aim to describe the idea, process, or system without copying the wording from the page."
              })
            )
            .join("")}
        </div>
      </section>

      <section class="section">
        ${renderSectionHeader(
          heading,
          "Search, scan, and jump straight to the guide you need.",
          "Every card below links to a dedicated explanation page.",
          `<span class="count-badge" id="hub-count-secondary">${hubTopicCountLabel(topics.length)}</span>`
        )}
        <div class="topic-grid" id="hub-topic-grid">
          ${topics
            .map((topic) => {
              return `
                <a
                  class="topic-card reveal"
                  href="${selectedGrade ? hrefWithGrade(topic.file, selectedGrade.file) : href(topic.file)}"
                  data-topic-card="true"
                  data-topic-title="${topic.title}"
                  data-search="${[topic.title, topic.summary, ...topic.tags, ...topic.signals].join(" ").toLowerCase()}"
                >
                  <span class="topic-card__meta">${topicKind(topic.category)}</span>
                  <h3 class="topic-card__title">${topic.title}</h3>
                  <p class="topic-card__text">${topic.summary}</p>
                  <div class="topic-card__tags">
                    ${topic.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
                  </div>
                </a>
              `;
            })
            .join("")}
        </div>
        <div class="empty-state" id="hub-empty" hidden>No topics match that search. Try a broader word or clear the search box.</div>
        ${renderGradePicker()}
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Trusted Outside Resources",
          "Use these to deepen practice after the guides on the site.",
          "These picks were chosen to give scholars stronger places to continue learning."
        )}
        <div class="card-grid">
          ${hub.resourceKeys
            .map((resourceKey) => {
              const resource = RESOURCES[resourceKey];
              return `
                <article class="resource-card reveal">
                  <span class="resource-card__eyebrow">${resource.trust}</span>
                  <h3 class="resource-card__title">${resource.name}</h3>
                  <p class="resource-card__text">${resource.description}</p>
                  <div class="button-row">
                    <a class="button button--ghost" href="${resource.url}" target="_blank" rel="noreferrer">Visit Resource</a>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>

      ${renderFooter()}
    </div>
  `;
}

function renderTopic(topic) {
  const hub = HUBS.find((entry) => entry.key === topic.category);
  const selectedGrade = selectedGradeFromQuery();
  const selectedSubjectPage = selectedGrade ? gradeSubjectPageFor(selectedGrade.file, topic.category) : null;
  const relatedCards = topic.related.map((file) => renderInternalCard(file, Boolean(selectedGrade))).join("");
  const trustResources = hub.resourceKeys.slice(0, 2).map((resourceKey) => externalLink(resourceKey)).join("");
  const topicLabelMap = {
    reading: "Reading Skill",
    science: "Science Concept",
    math: "Math Concept",
    history: "History Thinking Skill"
  };
  const topicLabel = topicLabelMap[topic.category] || "Study Guide";
  const selectedGradeMarkup = selectedGrade
    ? `
          <div class="grade-focus">
            <p class="grade-focus__eyebrow">Selected Grade Level</p>
            <h2 class="grade-focus__title">${selectedGrade.label}</h2>
            <p class="grade-focus__text">Use this topic with the ${selectedSubjectPage ? selectedSubjectPage.title : selectedGrade.label} page if you want a broader study path built around that grade level.</p>
            <div class="button-row">
              ${selectedSubjectPage ? buttonLink(selectedSubjectPage.routeKey, `Open ${selectedSubjectPage.title}`, "ghost") : buttonLink(selectedGrade.file, `Open ${selectedGrade.label}`, "ghost")}
            </div>
          </div>
        `
    : "";

  return `
    <div class="site site--${topic.category}">
      ${renderTopbar(selectedGrade ? "grades" : "")}

      <section class="hero">
        <div class="panel hero__main reveal">
          <p class="hero__eyebrow">${topicLabel}</p>
          <h1>${topic.title}</h1>
          <p class="hero__lead">${topic.summary}</p>
          <div class="button-row">
            ${buttonLink(hub.file, `Back To ${hub.title}`, "primary")}
            ${buttonLink("index.html", "Back To Homepage", "secondary")}
          </div>
          <div class="chip-row" style="margin-top: 24px;">
            ${topic.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}
          </div>
          ${selectedGradeMarkup}
        </div>
        <aside class="panel hero__side reveal">
          <div class="stack">
            <div class="stack__item">
              <h3 class="stack__title">Spot It Quickly</h3>
              <ul class="mini-list">
                ${topic.signals.map((signal) => `<li>${signal}</li>`).join("")}
              </ul>
            </div>
            <div class="callout">
              <h3 class="callout__title">Quick Example</h3>
              <p class="callout__text">${topic.example}</p>
            </div>
          </div>
        </aside>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Understand The Topic",
          "Use a few focused questions instead of trying to memorize everything at once.",
          "Each block below is meant to help scholars study actively."
        )}
        <div class="detail-grid">
          <article class="detail-card reveal">
            <h3 class="detail-card__title">Why It Matters</h3>
            <ul class="list-block">
              ${topic.importance.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
          <article class="detail-card reveal">
            <h3 class="detail-card__title">How To Practice It</h3>
            <ul class="list-block">
              ${topic.practice.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
          <article class="detail-card reveal">
            <h3 class="detail-card__title">Common Mistakes</h3>
            <ul class="list-block">
              ${topic.pitfalls.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </article>
          <article class="detail-card reveal">
            <h3 class="detail-card__title">Keep Going</h3>
            <p>Once this guide feels clear, use one reliable outside resource to reinforce the concept from another angle.</p>
            <div class="resource-chip-row">
              ${trustResources}
            </div>
          </article>
        </div>
      </section>

      <section class="section">
        ${renderSectionHeader(
          "Related Guides",
          "Move to another page that builds on the same skill or concept.",
          ""
        )}
        <div class="topic-grid">
          ${relatedCards}
        </div>
      </section>

      ${renderFooter()}
    </div>
  `;
}

function renderNotFound(file) {
  return `
    <div class="site">
      ${renderTopbar("")}
      <section class="hero">
        <div class="panel hero__main reveal">
          <p class="hero__eyebrow">Page Not Found</p>
          <h1>This page is not available.</h1>
          <p class="hero__lead">The page <strong>${file}</strong> could not be opened. Use the homepage to keep exploring.</p>
          <div class="button-row">
            ${buttonLink("index.html", "Return Home", "primary")}
            ${buttonLink("About us.html", "About Strategic Scholar", "secondary")}
          </div>
        </div>
      </section>
      ${renderFooter()}
    </div>
  `;
}

function currentGradeContext() {
  const directGrade = GRADES.find((entry) => entry.file === currentFile());
  return directGrade || selectedGradeFromQuery();
}

function currentSubjectContext() {
  const file = currentFile();
  const subjectParam = currentSearchParams().get("subject") || "";

  if (GRADES.some((entry) => entry.file === file) && isValidSubjectKey(subjectParam)) {
    return subjectParam;
  }

  const hub = HUBS.find((entry) => entry.file === file);

  if (hub) {
    return hub.key;
  }

  const topic = TOPICS.find((entry) => entry.file === file);
  return topic ? topic.category : "";
}

function currentTopicContext() {
  return TOPICS.find((entry) => entry.file === currentFile()) || null;
}

function subjectLabel(key) {
  const subject = subjectConfig(key);
  return subject ? subject.label : "Study";
}

function lowerFirst(text) {
  if (!text) {
    return "";
  }

  return text.charAt(0).toLowerCase() + text.slice(1);
}

function curriculumQuizTopicId(gradeFile, subjectKey, title) {
  return `curriculum::${encodeURIComponent(gradeFile)}::${subjectKey}::${encodeURIComponent(title)}`;
}

function parseCurriculumQuizTopicId(value) {
  if (!value || !value.startsWith("curriculum::")) {
    return null;
  }

  const parts = value.split("::");

  if (parts.length !== 4) {
    return null;
  }

  try {
    return {
      gradeFile: decodeURIComponent(parts[1]),
      subjectKey: parts[2],
      title: decodeURIComponent(parts[3])
    };
  } catch (error) {
    return null;
  }
}

function curriculumQuizTopicsFor(gradeFile, subjectKey) {
  return curriculumCardsForSubject(gradeFile, subjectKey).map((card) => ({
    id: curriculumQuizTopicId(gradeFile, subjectKey, card.title),
    gradeFile,
    subjectKey,
    title: card.title,
    text: card.text,
    list: card.list || []
  }));
}

function findCurriculumQuizTopic(value) {
  const parsed = parseCurriculumQuizTopicId(value);

  if (!parsed) {
    return null;
  }

  return curriculumQuizTopicsFor(parsed.gradeFile, parsed.subjectKey).find((entry) => entry.title === parsed.title) || null;
}

function quizTopicTitle(value) {
  const curriculumTopic = findCurriculumQuizTopic(value);

  if (curriculumTopic) {
    return curriculumTopic.title;
  }

  const topic = TOPICS.find((entry) => entry.file === value);
  return topic ? topic.title : "";
}

function shuffleArray(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function buildChoiceSet(correct, distractors) {
  const seen = new Set();
  const choices = [];

  [correct, ...distractors].forEach((item) => {
    if (!item || seen.has(item)) {
      return;
    }

    seen.add(item);
    choices.push(item);
  });

  return shuffleArray(choices.slice(0, 4)).map((text) => ({
    text,
    correct: text === correct
  }));
}

function buildTopicQuizQuestions(topic, size) {
  const peerTopics = TOPICS.filter((entry) => entry.category === topic.category && entry.file !== topic.file);
  const fieldValues = (fieldName) =>
    peerTopics
      .map((entry) => {
        const value = entry[fieldName];
        return Array.isArray(value) ? value[0] : value;
      })
      .filter(Boolean);

  const questions = [
    {
      prompt: `Which statement best describes ${topic.title}?`,
      choices: buildChoiceSet(topic.summary, fieldValues("summary")),
      explanation: `${topic.title} means ${lowerFirst(topic.summary)}`,
      hint: "Pick the answer that matches the main idea of the topic, not just a related skill."
    },
    {
      prompt: `Which study clue most strongly points to ${topic.title}?`,
      choices: buildChoiceSet(topic.signals[0], fieldValues("signals")),
      explanation: `This clue lines up with the kinds of details students should watch for when they are studying ${topic.title}.`,
      hint: "Look for the clue that would most likely show up in a lesson, question, or example about this topic."
    },
    {
      prompt: `Which mistake should you avoid when working on ${topic.title}?`,
      choices: buildChoiceSet(topic.pitfalls[0], fieldValues("pitfalls")),
      explanation: `This is one of the common mistakes attached to ${topic.title}, so catching it early makes practice stronger.`,
      hint: "Choose the answer that sounds like a mistake or misunderstanding, not a strategy."
    },
    {
      prompt: `Why does ${topic.title} matter?`,
      choices: buildChoiceSet(topic.importance[0], fieldValues("importance")),
      explanation: `One reason ${topic.title} matters is that ${lowerFirst(topic.importance[0])}`,
      hint: "Pick the answer that explains the bigger value of the skill or concept."
    },
    {
      prompt: `What is a strong next step when practicing ${topic.title}?`,
      choices: buildChoiceSet(topic.practice[0], fieldValues("practice")),
      explanation: `This action matches the guided practice advice built into the ${topic.title} page.`,
      hint: "Choose the move that starts active practice rather than passive rereading."
    }
  ];

  return questions
    .filter((question) => question.choices.length === 4)
    .slice(0, size)
    .map((question, index) => ({
      ...question,
      id: `${topic.file}-${index + 1}`
    }));
}

function buildCurriculumTopicQuizQuestions(curriculumTopic, size) {
  const grade = GRADES.find((entry) => entry.file === curriculumTopic.gradeFile) || null;
  const peerTopics = GRADES.flatMap((entry) => curriculumQuizTopicsFor(entry.file, curriculumTopic.subjectKey)).filter((entry) => entry.id !== curriculumTopic.id);
  const textDistractors = peerTopics.map((entry) => entry.text);
  const skillDistractors = peerTopics.flatMap((entry) => entry.list);
  const gradeLabel = grade ? grade.label : curriculumTopic.gradeFile;
  const questions = [
    {
      prompt: `Which statement best matches ${curriculumTopic.title} in ${gradeLabel}?`,
      choices: buildChoiceSet(curriculumTopic.text, textDistractors),
      explanation: `In ${gradeLabel}, ${curriculumTopic.title} focuses on ${lowerFirst(curriculumTopic.text)}`,
      hint: "Pick the description that matches this grade-level focus most directly."
    },
    ...curriculumTopic.list.map((item, index) => ({
      prompt: `Which skill belongs in ${curriculumTopic.title} for ${gradeLabel}?`,
      choices: buildChoiceSet(item, skillDistractors),
      explanation: `${item} is one of the main skills listed under ${curriculumTopic.title} for ${gradeLabel}.`,
      hint: "Choose the skill that fits this grade-level area, not just the same subject in general.",
      id: `${curriculumTopic.id}-skill-${index + 1}`
    }))
  ];

  return questions
    .filter((question) => question.choices.length === 4)
    .slice(0, size)
    .map((question, index) => ({
      ...question,
      id: question.id || `${curriculumTopic.id}-${index + 1}`
    }));
}

function buildSubjectQuizQuestions(subject, size) {
  const subjectTopics = TOPICS.filter((entry) => entry.category === subject);

  return subjectTopics.slice(0, size).map((topic, index) => {
    const distractors = subjectTopics
      .filter((entry) => entry.file !== topic.file)
      .map((entry) => entry.title);

    return {
      id: `${subject}-${index + 1}`,
      prompt: `Which ${subjectLabel(subject).toLowerCase()} topic best matches this description?`,
      choices: buildChoiceSet(topic.title, distractors),
      explanation: `${topic.title} fits because ${lowerFirst(topic.summary)}`,
      hint: "Match the wording in the description to the topic title that fits it most directly.",
      stem: topic.summary
    };
  });
}

function buildGradeSubjectQuizQuestions(gradeFile, subject, size) {
  const grade = GRADES.find((entry) => entry.file === gradeFile) || null;
  const gradeTopics = curriculumQuizTopicsFor(gradeFile, subject);
  const peerTopics = GRADES.flatMap((entry) => curriculumQuizTopicsFor(entry.file, subject)).filter((entry) => entry.gradeFile !== gradeFile);
  const titleDistractors = peerTopics.map((entry) => entry.title);
  const skillDistractors = peerTopics.flatMap((entry) => entry.list);
  const gradeLabel = grade ? grade.label : gradeFile;

  return gradeTopics
    .flatMap((topic, index) => [
      {
        id: `${gradeFile}-${subject}-focus-${index + 1}`,
        prompt: `Which ${subjectLabel(subject).toLowerCase()} focus belongs to ${gradeLabel}?`,
        choices: buildChoiceSet(topic.title, titleDistractors),
        explanation: `${topic.title} is one of the main ${subjectLabel(subject).toLowerCase()} areas on the ${gradeLabel} page.`,
        hint: "Choose the focus that fits this grade level.",
        stem: topic.text
      },
      ...topic.list.slice(0, 2).map((item, skillIndex) => ({
        id: `${gradeFile}-${subject}-skill-${index + 1}-${skillIndex + 1}`,
        prompt: `Which skill is commonly practiced in ${gradeLabel} ${topic.title}?`,
        choices: buildChoiceSet(item, skillDistractors),
        explanation: `${item} is listed under ${topic.title} for ${gradeLabel}.`,
        hint: "Pick the skill that belongs under this grade-level focus area.",
        stem: topic.text
      }))
    ])
    .filter((question) => question.choices.length === 4)
    .slice(0, size);
}

function quizGuideLink(options) {
  const selectedGrade = GRADES.find((entry) => entry.file === options.gradeFile) || null;
  const selectedTopic = TOPICS.find((entry) => entry.file === options.topicFile) || null;
  const selectedHub = HUBS.find((entry) => entry.key === options.subject) || null;
  const selectedSubjectPage = selectedGrade && options.subject ? gradeSubjectPageFor(selectedGrade.file, options.subject) : null;

  if (selectedSubjectPage) {
    return {
      href: href(selectedSubjectPage.routeKey),
      label: `Open ${selectedSubjectPage.title}`
    };
  }

  if (selectedTopic) {
    return {
      href: hrefWithGrade(selectedTopic.file, selectedGrade ? selectedGrade.file : ""),
      label: `Open ${selectedTopic.title}`
    };
  }

  if (selectedHub) {
    return {
      href: href(selectedHub.file),
      label: `Open ${selectedHub.title}`
    };
  }

  if (selectedGrade) {
    return {
      href: `${href(selectedGrade.file)}#pick-topic`,
      label: `Open ${selectedGrade.label}`
    };
  }

  return {
    href: href("index.html"),
    label: "Back To Homepage"
  };
}

function buildSmartNavResults(options) {
  const selectedGrade = GRADES.find((entry) => entry.file === options.gradeFile) || null;
  const subject = options.subject || "";
  const rawQuery = options.query.trim();
  const query = rawQuery.toLowerCase();
  const results = [];

  function pushResult(file, score, reason, url = href(file)) {
    const item = FILE_LOOKUP.get(file);

    if (!item) {
      return;
    }

    results.push({
      file,
      url,
      score,
      reason,
      kind: item.kind,
      title: item.title,
      summary: item.summary
    });
  }

  const topicMatches = TOPICS
    .filter((topic) => !subject || topic.category === subject)
    .map((topic) => {
      const title = topic.title.toLowerCase();
      const tagText = topic.tags.join(" ").toLowerCase();
      const haystack = [topic.title, topic.summary, ...topic.tags, ...topic.signals].join(" ").toLowerCase();
      let score = subject ? 18 : 0;

      if (query) {
        if (title === query) {
          score += 160;
        } else if (title.startsWith(query)) {
          score += 120;
        } else if (title.includes(query)) {
          score += 92;
        }

        if (tagText.includes(query)) {
          score += 34;
        }

        if (haystack.includes(query)) {
          score += 18;
        }
      } else if (subject) {
        score += 44;
      }

      return {
        topic,
        score
      };
    })
    .filter((entry) => entry.score > 0)
    .sort((left, right) => right.score - left.score || left.topic.title.localeCompare(right.topic.title))
    .slice(0, query ? 4 : subject ? 2 : 0);

  if (selectedGrade) {
    const bestTopicMatch = topicMatches[0] || null;
    const prioritizedSubjects = [];
    const leadingSubject = subject || (bestTopicMatch ? bestTopicMatch.topic.category : "");

    if (leadingSubject) {
      prioritizedSubjects.push(leadingSubject);
    }

    SUBJECTS.forEach((subjectEntry) => {
      if (!prioritizedSubjects.includes(subjectEntry.key)) {
        prioritizedSubjects.push(subjectEntry.key);
      }
    });

    prioritizedSubjects.forEach((subjectKey, index) => {
      const subjectPage = gradeSubjectPageFor(selectedGrade.file, subjectKey);

      if (!subjectPage) {
        return;
      }

      let reason = `Use ${subjectPage.title} for the grade-specific ${subjectLabel(subjectKey).toLowerCase()} path.`;

      if (index === 0) {
        if (subject && bestTopicMatch && bestTopicMatch.topic.category === subjectKey) {
          reason = `Start on ${subjectPage.title}. From there, move into ${bestTopicMatch.topic.title} for a closer match to your search.`;
        } else if (subject && rawQuery) {
          reason = `Start on ${subjectPage.title} and keep the search focused on ${rawQuery}.`;
        } else if (subject) {
          reason = `Start on ${subjectPage.title} for the clearest ${selectedGrade.label} ${subjectLabel(subjectKey).toLowerCase()} path.`;
        } else if (bestTopicMatch) {
          reason = `${bestTopicMatch.topic.title} is the closest topic match, so ${subjectPage.title} is the best first stop.`;
        } else {
          reason = `Start on ${subjectPage.title} to choose the right ${selectedGrade.label} study path.`;
        }
      } else if (rawQuery) {
        reason = `If ${rawQuery} fits ${subjectLabel(subjectKey).toLowerCase()} better, ${subjectPage.title} is the next page to try.`;
      }

      pushResult(
        subjectPage.routeKey,
        140 - index * 8,
        reason,
        href(subjectPage.routeKey)
      );
    });
  } else {
    const activeHub = subject ? HUBS.find((entry) => entry.key === subject) : null;

    if (activeHub) {
      pushResult(
        activeHub.file,
        query ? 82 : 96,
        `Use this hub to browse ${activeHub.key} topics across the site.`,
        href(activeHub.file)
      );
    }

    topicMatches.forEach(({ topic, score }) => {
      pushResult(topic.file, score, `${topic.title} is one of the closest topic matches for this search.`, href(topic.file));
    });
  }

  const byFile = new Map();

  results.forEach((result) => {
    const existing = byFile.get(result.file);

    if (!existing || result.score > existing.score) {
      byFile.set(result.file, result);
    }
  });

  return Array.from(byFile.values())
    .sort((left, right) => right.score - left.score || left.title.localeCompare(right.title))
    .slice(0, 4);
}

function resolvePage(file) {
  const baseFile = file.split("?")[0];

  if (baseFile === "index.html") {
    return {
      pageTitle: SITE_NAME,
      html: renderHome()
    };
  }

  if (baseFile === "About us.html") {
    return {
      pageTitle: `About | ${SITE_NAME}`,
      html: renderAbout()
    };
  }

  const gradeSubjectPage = GRADE_SUBJECT_PAGES.find((entry) => entry.routeKey === file);

  if (gradeSubjectPage) {
    return {
      pageTitle: `${gradeSubjectPage.title} | ${SITE_NAME}`,
      html: renderGradeSubjectPage(gradeSubjectPage)
    };
  }

  const grade = GRADES.find((entry) => entry.file === baseFile);

  if (grade) {
    return {
      pageTitle: `${grade.label} | ${SITE_NAME}`,
      html: renderGrade(grade)
    };
  }

  const hub = HUBS.find((entry) => entry.file === baseFile);

  if (hub) {
    return {
      pageTitle: `${hub.title} | ${SITE_NAME}`,
      html: renderHub(hub)
    };
  }

  const topic = TOPICS.find((entry) => entry.file === baseFile);

  if (topic) {
    return {
      pageTitle: `${topic.title} | ${SITE_NAME}`,
      html: renderTopic(topic)
    };
  }

  return {
    pageTitle: `${SITE_NAME}`,
    html: renderNotFound(file)
  };
}

function initHomeSearch() {
  const input = document.getElementById("site-search");
  const container = document.getElementById("site-search-results");

  if (!input || !container) {
    return;
  }

  function renderResults(query) {
    const cleaned = query.trim().toLowerCase();

    if (!cleaned) {
      container.classList.add("is-empty");
      container.innerHTML = "Start typing to get quick links.";
      return;
    }

    const matches = SEARCH_INDEX
      .filter((item) => item.title.toLowerCase().includes(cleaned))
      .slice(0, 6);

    if (!matches.length) {
      container.classList.add("is-empty");
      container.innerHTML = "No matching pages found. Try a broader word like reading, science, evidence, or cells.";
      return;
    }

    container.classList.remove("is-empty");
    container.innerHTML = matches
      .map((item) => {
        return `
          <a class="search-result" href="${href(item.file)}">
            <span class="search-result__meta">${item.kind}</span>
            <span class="search-result__title">${item.title}</span>
            <span class="search-result__text">${item.summary}</span>
          </a>
        `;
      })
      .join("");
  }

  input.addEventListener("input", (event) => {
    renderResults(event.target.value);
  });
}

function initHubSearch() {
  const input = document.getElementById("hub-search");
  const cards = Array.from(document.querySelectorAll("[data-topic-card='true']"));
  const countPrimary = document.getElementById("hub-count");
  const countSecondary = document.getElementById("hub-count-secondary");
  const empty = document.getElementById("hub-empty");

  if (!input || !cards.length) {
    return;
  }

  function update() {
    const query = input.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const haystack = card.getAttribute("data-search") || "";
      const match = !query || haystack.includes(query);
      card.style.display = match ? "" : "none";

      if (match) {
        visibleCount += 1;
      }
    });

    const label = hubTopicCountLabel(visibleCount);

    if (countPrimary) {
      countPrimary.textContent = label;
    }

    if (countSecondary) {
      countSecondary.textContent = label;
    }

    if (empty) {
      empty.hidden = visibleCount !== 0;
    }
  }

  input.addEventListener("input", update);
  update();
}

function initTopicChooser() {
  const picker = document.getElementById("grade-picker");
  const topicGrid = document.getElementById("hub-topic-grid");
  const title = document.getElementById("grade-picker-title");
  const copy = document.getElementById("grade-picker-copy");
  const gradeButtons = Array.from(document.querySelectorAll("[data-grade-choice]"));
  const closeButtons = Array.from(document.querySelectorAll("[data-grade-picker-close='true']"));
  const selectedGrade = selectedGradeFromQuery();
  let activeTopicUrl = "";
  let activeTrigger = null;

  if (!picker || !topicGrid || !gradeButtons.length) {
    return;
  }

  function closePicker() {
    picker.hidden = true;
    picker.classList.remove("is-open");
    document.body.classList.remove("has-grade-picker");

    if (activeTrigger) {
      activeTrigger.focus();
    }
  }

  function openPicker(link) {
    const topicTitle = link.getAttribute("data-topic-title") || "this topic";

    activeTopicUrl = link.getAttribute("href") || "";
    activeTrigger = link;

    if (title) {
      title.textContent = `Pick a grade for ${topicTitle}`;
    }

    if (copy) {
      copy.textContent = `Choose the grade level you want to use with ${topicTitle} before you open the guide.`;
    }

    picker.hidden = false;
    picker.classList.add("is-open");
    document.body.classList.add("has-grade-picker");
    gradeButtons[0].focus();
  }

  topicGrid.addEventListener("click", (event) => {
    const link = event.target.closest("[data-topic-card='true']");

    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    if (selectedGrade) {
      const topicUrl = link.getAttribute("href") || "";

      if (topicUrl) {
        event.preventDefault();
        window.location.href = hrefWithGrade(topicUrl, selectedGrade.file);
      }

      return;
    }

    event.preventDefault();
    openPicker(link);
  });

  gradeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const gradeFile = button.getAttribute("data-grade-choice");

      if (!activeTopicUrl || !gradeFile) {
        return;
      }

      const url = new URL(activeTopicUrl, window.location.href);
      url.searchParams.set("grade", gradeFile);
      window.location.href = url.toString();
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closePicker);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !picker.hidden) {
      closePicker();
    }
  });
}

function initSmartNavigator() {
  const root = document.getElementById("smart-nav");
  const toggle = document.getElementById("smart-nav-toggle");
  const panel = document.getElementById("smart-nav-panel");
  const close = document.getElementById("smart-nav-close");
  const gradeSelect = document.getElementById("smart-nav-grade");
  const subjectSelect = document.getElementById("smart-nav-subject");
  const queryInput = document.getElementById("smart-nav-query");
  const searchButton = document.getElementById("smart-nav-search");
  const clearButton = document.getElementById("smart-nav-clear");
  const results = document.getElementById("smart-nav-results");
  const exampleButtons = Array.from(document.querySelectorAll("[data-smart-example='true']"));

  if (!root || !toggle || !panel || !gradeSelect || !subjectSelect || !queryInput || !searchButton || !clearButton || !results) {
    return;
  }

  const currentGrade = currentGradeContext();
  const currentSubject = currentSubjectContext();

  if (currentGrade) {
    gradeSelect.value = currentGrade.file;
  }

  if (currentSubject) {
    subjectSelect.value = currentSubject;
  }

  function renderEmpty(message) {
    results.innerHTML = `<div class="smart-nav__empty">${message}</div>`;
  }

  function renderMatches() {
    const options = {
      gradeFile: gradeSelect.value,
      subject: subjectSelect.value,
      query: queryInput.value
    };

    if (!options.gradeFile && !options.subject && !options.query.trim()) {
      renderEmpty("Pick a grade, subject, or topic word and Smart Navigation will point you to the best next page.");
      return;
    }

    const matches = buildSmartNavResults(options);

    if (!matches.length) {
      renderEmpty("No close matches yet. Try a wider word like fractions, theme, cells, or evidence.");
      return;
    }

    results.innerHTML = matches
      .map(
        (match) => `
          <a class="search-result" href="${match.url}">
            <span class="search-result__meta">${match.kind}</span>
            <span class="search-result__title">${match.title}</span>
            <span class="search-result__text">${match.reason}</span>
          </a>
        `
      )
      .join("");
  }

  function openPanel() {
    panel.hidden = false;
    root.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    renderMatches();
    queryInput.focus();
  }

  function closePanel() {
    panel.hidden = true;
    root.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }

  toggle.addEventListener("click", () => {
    if (panel.hidden) {
      openPanel();
      return;
    }

    closePanel();
  });

  close.addEventListener("click", closePanel);
  searchButton.addEventListener("click", renderMatches);
  clearButton.addEventListener("click", () => {
    gradeSelect.value = currentGrade ? currentGrade.file : "";
    subjectSelect.value = currentSubject || "";
    queryInput.value = "";
    renderMatches();
  });

  gradeSelect.addEventListener("change", renderMatches);
  subjectSelect.addEventListener("change", renderMatches);
  queryInput.addEventListener("input", renderMatches);
  queryInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      renderMatches();
    }
  });

  exampleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      gradeSelect.value = button.getAttribute("data-grade") || "";
      subjectSelect.value = button.getAttribute("data-subject") || "";
      queryInput.value = button.getAttribute("data-query") || "";
      renderMatches();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      closePanel();
    }
  });
}

function initQuizCoach() {
  const root = document.getElementById("quiz-coach");
  const toggle = document.getElementById("quiz-coach-toggle");
  const panel = document.getElementById("quiz-coach-panel");
  const close = document.getElementById("quiz-coach-close");
  const gradeSelect = document.getElementById("quiz-coach-grade");
  const subjectSelect = document.getElementById("quiz-coach-subject");
  const topicSelect = document.getElementById("quiz-coach-topic");
  const sizeSelect = document.getElementById("quiz-coach-size");
  const modeSelect = document.getElementById("quiz-coach-mode");
  const startButton = document.getElementById("quiz-coach-start");
  const resetButton = document.getElementById("quiz-coach-reset");
  const stage = document.getElementById("quiz-coach-stage");

  if (!root || !toggle || !panel || !close || !gradeSelect || !subjectSelect || !topicSelect || !sizeSelect || !modeSelect || !startButton || !resetButton || !stage) {
    return;
  }

  const state = {
    questions: [],
    answers: [],
    currentIndex: 0,
    locked: false,
    showHint: false,
    mode: "practice",
    options: {
      gradeFile: "",
      subject: "",
      topicFile: "",
      size: 5
    }
  };

  function renderEmpty(message) {
    stage.innerHTML = `<div class="quiz-coach__empty">${message}</div>`;
  }

  function updateTopicOptions() {
    const gradeFile = gradeSelect.value;
    const subject = subjectSelect.value;
    const previous = topicSelect.value;

    if (!subject) {
      topicSelect.innerHTML = `<option value="">Choose a subject first</option>`;
      topicSelect.disabled = true;
      return;
    }

    const grade = GRADES.find((entry) => entry.file === gradeFile) || null;
    const curriculumOptions = grade ? curriculumQuizTopicsFor(grade.file, subject) : [];
    const guideOptions = TOPICS.filter((entry) => entry.category === subject);
    const availableValues = new Set([
      ...curriculumOptions.map((entry) => entry.id),
      ...guideOptions.map((entry) => entry.file)
    ]);

    const optionGroups = [];

    if (curriculumOptions.length && grade) {
      optionGroups.push(`
        <optgroup label="${grade.label} ${subjectLabel(subject)}">
          ${curriculumOptions.map((entry) => `<option value="${entry.id}">${entry.title}</option>`).join("")}
        </optgroup>
      `);
    }

    if (guideOptions.length) {
      optionGroups.push(`
        <optgroup label="Site topic guides">
          ${guideOptions.map((entry) => `<option value="${entry.file}">${entry.title}</option>`).join("")}
        </optgroup>
      `);
    }

    topicSelect.disabled = false;
    topicSelect.innerHTML = `<option value="">Any topic in ${grade ? `${grade.label} ${subjectLabel(subject)}` : subjectLabel(subject)}</option>${optionGroups.join("")}`;

    if (previous && availableValues.has(previous)) {
      topicSelect.value = previous;
    }
  }

  function renderQuestion() {
    const question = state.questions[state.currentIndex];
    const savedAnswer = state.answers[state.currentIndex];
    const selectedCurriculumTopic = findCurriculumQuizTopic(state.options.topicFile);
    const selectedTopic = TOPICS.find((entry) => entry.file === state.options.topicFile) || null;
    const selectedTopicLabel = selectedCurriculumTopic ? selectedCurriculumTopic.title : selectedTopic ? selectedTopic.title : "";
    const promptLead = question.stem ? `<p class="quiz-coach__stem">${question.stem}</p>` : "";
    const feedback = !state.locked
      ? ""
      : state.mode === "quiz"
        ? `
          <div class="quiz-coach__feedback quiz-coach__feedback--saved">
            <h4 class="quiz-coach__feedback-title">Answer saved.</h4>
            <p class="quiz-coach__feedback-text">Move to the next question and the coach will review everything at the end.</p>
          </div>
        `
        : `
          <div class="quiz-coach__feedback ${savedAnswer && savedAnswer.correct ? "quiz-coach__feedback--correct" : "quiz-coach__feedback--incorrect"}">
            <h4 class="quiz-coach__feedback-title">${savedAnswer && savedAnswer.correct ? "Correct." : "Not quite yet."}</h4>
            <p class="quiz-coach__feedback-text">${question.explanation}</p>
          </div>
        `;
    const hintMarkup = state.showHint
      ? `<div class="quiz-coach__hint">${question.hint}</div>`
      : `<button class="button button--ghost" type="button" data-quiz-action="hint">Show Hint</button>`;

    stage.innerHTML = `
      <div class="quiz-coach__card">
        <div class="quiz-coach__progress-row">
          <span class="quiz-coach__progress">Question ${state.currentIndex + 1} of ${state.questions.length}</span>
          <span class="quiz-coach__mode">${modeSelect.options[modeSelect.selectedIndex].text}</span>
        </div>
        <h3 class="quiz-coach__prompt">${question.prompt}</h3>
        ${promptLead}
        ${selectedTopicLabel ? `<p class="quiz-coach__topic-note">Topic focus: ${selectedTopicLabel}</p>` : ""}
        <div class="quiz-coach__choice-grid">
          ${question.choices
            .map((choice, index) => {
              const answeredClass = savedAnswer && savedAnswer.index === index ? "is-selected" : "";
              return `
                <button class="quiz-coach__choice ${answeredClass}" type="button" data-quiz-choice="${index}" ${state.locked ? "disabled" : ""}>
                  <span class="quiz-coach__choice-key">${String.fromCharCode(65 + index)}</span>
                  <span>${choice.text}</span>
                </button>
              `;
            })
            .join("")}
        </div>
        <div class="quiz-coach__hint-row">
          ${state.locked ? "" : hintMarkup}
        </div>
        ${feedback}
        <div class="button-row quiz-coach__question-actions">
          ${state.locked ? `<button class="button button--primary" type="button" data-quiz-action="next">${state.currentIndex === state.questions.length - 1 ? "See Results" : "Next Question"}</button>` : ""}
          <button class="button button--secondary" type="button" data-quiz-action="restart">Start Over</button>
        </div>
      </div>
    `;
  }

  function renderResults() {
    const guide = quizGuideLink(state.options);
    const score = state.answers.filter((answer) => answer && answer.correct).length;
    const selectedGrade = GRADES.find((entry) => entry.file === state.options.gradeFile) || null;
    const selectedCurriculumTopic = findCurriculumQuizTopic(state.options.topicFile);
    const selectedTopic = TOPICS.find((entry) => entry.file === state.options.topicFile) || null;
    const selectedTopicLabel = selectedCurriculumTopic ? selectedCurriculumTopic.title : selectedTopic ? selectedTopic.title : "";
    const selectedSubject = state.options.subject ? subjectLabel(state.options.subject) : "Study";
    const review = state.questions
      .map((question, index) => {
        const answer = state.answers[index];
        const correctChoice = question.choices.find((choice) => choice.correct);

        return `
          <article class="quiz-coach__review ${answer && answer.correct ? "is-correct" : "is-missed"}">
            <p class="quiz-coach__review-kicker">Question ${index + 1}</p>
            <h4 class="quiz-coach__review-title">${question.prompt}</h4>
            ${question.stem ? `<p class="quiz-coach__review-text">${question.stem}</p>` : ""}
            <p class="quiz-coach__review-text"><strong>Correct answer:</strong> ${correctChoice ? correctChoice.text : ""}</p>
            <p class="quiz-coach__review-text">${question.explanation}</p>
          </article>
        `;
      })
      .join("");

    stage.innerHTML = `
      <div class="quiz-coach__card quiz-coach__card--result">
        <p class="quiz-coach__result-eyebrow">${selectedGrade ? `${selectedGrade.label} ` : ""}${selectedTopicLabel || selectedSubject}</p>
        <h3 class="quiz-coach__result-title">${score} out of ${state.questions.length}</h3>
        <p class="quiz-coach__result-text">${score === state.questions.length ? "Strong work. The coach thinks you are ready to keep going or level up the difficulty." : "Review the explanations below, then jump back into the guide and try another round."}</p>
        <div class="button-row">
          <a class="button button--primary" href="${guide.href}">${guide.label}</a>
          <button class="button button--secondary" type="button" data-quiz-action="restart">Try Another Quiz</button>
        </div>
      </div>
      <div class="quiz-coach__review-list">
        ${review}
      </div>
    `;
  }

  function startQuiz() {
    const size = Number(sizeSelect.value) || 5;
    const gradeFile = gradeSelect.value;
    const subject = subjectSelect.value;
    const topicFile = topicSelect.value;
    const curriculumTopic = findCurriculumQuizTopic(topicFile);
    const topic = TOPICS.find((entry) => entry.file === topicFile) || null;
    const questions = curriculumTopic
      ? buildCurriculumTopicQuizQuestions(curriculumTopic, size)
      : topic
        ? buildTopicQuizQuestions(topic, size)
        : gradeFile && subject
          ? buildGradeSubjectQuizQuestions(gradeFile, subject, size)
          : subject
            ? buildSubjectQuizQuestions(subject, size)
            : [];

    if (!subject && !topic) {
      renderEmpty("Choose a subject and, if you want, a topic before starting the quiz.");
      return;
    }

    if (!questions.length) {
      renderEmpty("The coach could not build a quiz for that setup yet. Try another subject or topic.");
      return;
    }

    state.questions = questions;
    state.answers = new Array(questions.length).fill(null);
    state.currentIndex = 0;
    state.locked = false;
    state.showHint = modeSelect.value === "hint";
    state.mode = modeSelect.value;
    state.options = {
      gradeFile,
      subject,
      topicFile,
      size
    };

    renderQuestion();
  }

  function resetQuiz() {
    state.questions = [];
    state.answers = [];
    state.currentIndex = 0;
    state.locked = false;
    state.showHint = false;
    state.mode = "practice";
    gradeSelect.value = "";
    subjectSelect.value = "";
    updateTopicOptions();
    topicSelect.value = "";
    sizeSelect.value = "5";
    modeSelect.value = "practice";
    renderEmpty("Choose any grade and subject you want, then add a topic if you want a more focused quiz with hints, feedback, and a guide link at the end.");
  }

  function openPanel() {
    panel.hidden = false;
    root.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
  }

  function closePanel() {
    panel.hidden = true;
    root.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }

  toggle.addEventListener("click", () => {
    if (panel.hidden) {
      openPanel();
      return;
    }

    closePanel();
  });

  close.addEventListener("click", closePanel);
  gradeSelect.addEventListener("change", updateTopicOptions);
  subjectSelect.addEventListener("change", updateTopicOptions);
  startButton.addEventListener("click", startQuiz);
  resetButton.addEventListener("click", resetQuiz);

  stage.addEventListener("click", (event) => {
    const choiceButton = event.target.closest("[data-quiz-choice]");
    const actionButton = event.target.closest("[data-quiz-action]");

    if (choiceButton && !state.locked) {
      const question = state.questions[state.currentIndex];
      const choiceIndex = Number(choiceButton.getAttribute("data-quiz-choice"));
      const selectedChoice = question.choices[choiceIndex];

      state.answers[state.currentIndex] = {
        index: choiceIndex,
        correct: Boolean(selectedChoice && selectedChoice.correct)
      };
      state.locked = true;
      renderQuestion();
      return;
    }

    if (!actionButton) {
      return;
    }

    const action = actionButton.getAttribute("data-quiz-action");

    if (action === "hint") {
      state.showHint = true;
      renderQuestion();
      return;
    }

    if (action === "restart") {
      resetQuiz();
      return;
    }

    if (action === "next") {
      if (state.currentIndex === state.questions.length - 1) {
        renderResults();
        return;
      }

      state.currentIndex += 1;
      state.locked = false;
      state.showHint = state.mode === "hint";
      renderQuestion();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      closePanel();
    }
  });

  updateTopicOptions();
  resetQuiz();
}

function initReveal() {
  const items = Array.from(document.querySelectorAll(".reveal"));

  if (!items.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.04,
      rootMargin: "0px 0px -4% 0px"
    }
  );

  items.forEach((item) => observer.observe(item));
}

function mount() {
  const app = document.getElementById("app");

  if (!app) {
    return;
  }

  const routeKey = currentRouteKey();
  const page = resolvePage(routeKey);
  document.title = page.pageTitle;
  app.innerHTML = `${page.html}${renderQuizCoach()}${renderSmartNavigator()}`;
  initHomeSearch();
  initHubSearch();
  initTopicChooser();
  initQuizCoach();
  initSmartNavigator();
  initReveal();
}

mount();
