/* =====================================================================
   SITE CONTENT — edit this file only. Everything on the page is built
   from the data below.
   ===================================================================== */

const SITE = {
  name: "Dr. Mohammad Haqqi Ismail",
  initials: "MH",
  title: "Lecturer in Computer Engineering",
  affiliation: "Nineveh University · College of Electronics Engineering",
  tagline: "Computer engineer working on deep learning, computer vision, image processing and parallel computing on GPUs.",
  photo: "images/profile.jpg",
  cvFile: "files/CV.pdf",
  location: "Mosul, Iraq",
  email: "mohammad.haqqi@uoninevah.edu.iq",
  links: {
    scholar: "https://scholar.google.com/citations?hl=en&user=2lOKDncAAAAJ",
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=57288142100",
  },

  about: [
    "I am a Lecturer in the Department of Computer and Informatics Engineering, College of Electronics Engineering, Nineveh University. I received my B.Sc. (2009), M.Sc. (2015) and Ph.D. (2022) in Computer Engineering from the University of Mosul, ranking 4th of 50, 3rd of 20 and 1st of 9 respectively.",
    "My research focuses on deep learning and computer vision — including Arabic sign-language recognition and EEG signal classification — together with real-time image processing and high-performance parallel computing on GPUs and FPGAs using CUDA, OpenCL, OpenMP and MPI.",
  ],

  stats: [
    { value: "2013", label: "Teaching since" },
    { value: "5", label: "Publications" },
    { value: "8", label: "Courses taught" },
    { value: "3", label: "Countries visited" },
  ],

  interests: ["Artificial Intelligence", "Deep Learning", "Computer Vision", "Image Processing",
              "Sign Language Recognition", "EEG Classification", "Parallel Processing", "GPU Computing (CUDA / OpenCL)"],

  /* ---------------- CV ---------------- */
  experience: [
    { period: "2023 — Present", role: "Lecturer", org: "Nineveh University", place: "College of Electronics Engineering, Dept. of Computer and Informatics Engineering",
      text: "Academic rank of Lecturer awarded by Nineveh University in 2024." },
    { period: "2022 — 2023", role: "Lecturer", org: "Northern Technical University", place: "",
      text: "" },
    { period: "2020 — 2023", role: "Assistant Lecturer", org: "Al-Hadba University", place: "Computer Techniques Engineering Department",
      text: "Academic rank of Assistant Lecturer awarded in 2020." },
    { period: "2017 — 2018", role: "Lecturer", org: "Nineveh University", place: "College of Electronics Engineering, Computer and Information Department",
      text: "" },
    { period: "2013 — 2014, 2017 — 2018", role: "Lecturer", org: "University of Mosul", place: "Computer Engineering Department",
      text: "" },
  ],

  education: [
    { period: "2022", role: "Ph.D. in Computer Engineering", org: "University of Mosul", place: "Iraq",
      text: "Ranked 1st out of 9 students." },
    { period: "2015", role: "M.Sc. in Computer Engineering", org: "University of Mosul", place: "Iraq",
      text: "Ranked 3rd out of 20 students." },
    { period: "2009", role: "B.Sc. in Computer Engineering", org: "University of Mosul", place: "Iraq",
      text: "Ranked 4th out of 50 students." },
  ],

  skills: [
    { group: "Artificial Intelligence", items: ["Machine Learning", "Deep Learning", "Computer Vision", "Image Processing"] },
    { group: "Programming", items: ["C/C++", "Python", "MATLAB", "CUDA", "OpenCL", "MPI", "OpenMP", "OpenGL", "OpenCV"] },
    { group: "Systems & Networking", items: ["Linux", "macOS", "Windows", "CCNA", "Microsoft Office"] },
  ],

  // { year, title, venue, details, link }  — link can point to the paper page
  publications: [
    { year: 2024, title: "Dual Optimization of Deep CNN for Motor Imagery EEG Tasks Classification",
      venue: "Diyala Journal of Engineering Sciences", details: "Vol. 17, No. 4, Dec. 2024", link: "" },
    { year: 2024, title: "Efficient MRI Image Real-Time Processing Using FPGA-Based IIR Filters",
      venue: "International Information and Engineering Technology Association (IIETA)", details: "Vol. 57, No. 3, Jun. 2024", link: "" },
    { year: 2022, title: "Dynamic Hand Gesture Recognition of Arabic Sign Language by Using Deep Convolutional Neural Networks",
      venue: "Indonesian Journal of Electrical Engineering and Computer Science", details: "Vol. 25, No. 2, Feb. 2022", link: "" },
    { year: 2021, title: "Arabic Sign Language Detection Using Deep Learning Based Pose Estimation",
      venue: "2nd Information Technology to Enhance e-Learning and Other Application Conference (IT-ELA), IEEE", details: "Iraq, Dec. 2021", link: "" },
    { year: 2021, title: "Static Hand Gesture Recognition of Arabic Sign Language by Using Deep CNNs",
      venue: "Indonesian Journal of Electrical Engineering and Computer Science", details: "Vol. 24, No. 1, Oct. 2021", link: "" },
  ],

  awards: [
    { year: "2024", text: "Academic rank of Lecturer — Nineveh University" },
    { year: "2020", text: "Academic rank of Assistant Lecturer — Al-Hadba University" },
    { year: "Ph.D.", text: "Ranked 1st of 9 students — University of Mosul" },
    { year: "M.Sc.", text: "Ranked 3rd of 20 students — University of Mosul" },
    { year: "B.Sc.", text: "Ranked 4th of 50 students — University of Mosul" },
  ],

  /* ---------------- LECTURES ----------------
     place: used for the filter buttons.
     materials: links to files in the files/ folder, e.g. { Slides: "files/image-processing-l1.pdf" } */
  lectures: [
    { code: "IP", title: "Image Processing", place: "Nineveh University", term: "2023 — Present",
      text: "Digital image fundamentals, enhancement in the spatial and frequency domains, filtering, segmentation and morphological processing.",
      materials: {} },
    { code: "CG", title: "Computer Graphics", place: "Nineveh University", term: "2023 — Present",
      text: "Graphics pipeline, 2D/3D transformations, viewing and projection, rasterization and rendering with OpenGL.",
      materials: {} },
    { code: "OS", title: "Operating Systems", place: "Nineveh University", term: "2023 — Present",
      text: "Processes and threads, CPU scheduling, synchronization, deadlocks, memory management and file systems.",
      materials: {} },
    { code: "PY", title: "Python Programming", place: "Northern Technical University", term: "2022 — 2023",
      text: "Programming in Python: data types, control flow, functions, modules, files and object-oriented features.",
      materials: {} },
    { code: "IoT", title: "Internet of Things", place: "Northern Technical University", term: "2022 — 2023",
      text: "IoT architectures, sensors and microcontrollers, communication protocols and cloud integration.",
      materials: {} },
    { code: "PRG", title: "Programming", place: "Al-Hadba University", term: "2020 — 2023",
      text: "Fundamentals of structured programming and problem solving.",
      materials: {} },
    { code: "OOP", title: "Object-Oriented Programming", place: "Al-Hadba University", term: "2020 — 2023",
      text: "Classes and objects, encapsulation, inheritance, polymorphism and object-oriented design.",
      materials: {} },
    { code: "MPA", title: "Microprocessor Architecture", place: "Al-Hadba University", term: "2020 — 2023",
      text: "Microprocessor organization, instruction sets, addressing modes, memory and I/O interfacing.",
      materials: {} },
  ],

  /* ---------------- TRAVEL ALBUMS ----------------
     Each album is a folder in images/travel/<folder>/ (web-size photos)
     with small versions in images/travel/<folder>/thumbs/.
     photos: [file name without .jpg, caption]  — the first photo is the album cover. */
  albums: [
    { folder: "singapore-2026", title: "Singapore", country: "Singapore", date: "January 2026",
      text: "Marina Bay, Gardens by the Bay and Universal Studios on Sentosa.",
      photos: [
        ["img_7385", "Marina Bay Sands"], ["img_7400", "Merlion Park"], ["img_7520", "Supertree Grove, Gardens by the Bay"],
        ["fullsizerender", "Supertrees lit up at night"], ["img_7455", "Marina Bay Sands at night"], ["img_7425", "Marina Bay skyline"],
        ["img_3344", "Helix Bridge"], ["img_3352", "ArtScience Museum at night"], ["img_7351", "Gardens by the Bay"],
        ["img_3227", "Supertree Grove"], ["img_7568", "Garden Rhapsody light show"], ["img_4040", "Cloud Forest"],
        ["img_7729", "Cloud Forest waterfall"], ["img_7508", "The colourful Old Hill Street Police Station"], ["img_7477", "Clarke Quay"],
        ["img_7424", "City view"], ["img_7417", "Museum visit"], ["img_3429", "Orchard Road"], ["img_3581", "Orchard Road"],
        ["img_7989", "Universal Studios Singapore"], ["img_8007", "Universal Studios"], ["img_8024", "Far Far Away castle"],
        ["img_8098", "Castle gate"], ["img_8033", "The Lost World"], ["img_8036", "Ancient Egypt"], ["img_8046", "Hollywood"],
        ["img_8071", "New York street"], ["img_8089", "Classic hot rod"], ["img_8146", "Evening in the city"],
        ["img_7779", "Riding the MRT"], ["img_7510", "Metro station"], ["img_7310", "Transit through Doha"],
      ] },
    { folder: "istanbul-2025", title: "Istanbul", country: "Türkiye", date: "August 2025",
      text: "Hagia Sophia, Sultanahmet and the Bosphorus.",
      photos: [
        ["img_4348", "Hagia Sophia"], ["img_4391", "Sultanahmet Square"], ["img_4285", "On the Bosphorus ferry"],
        ["img_4197", "By the Bosphorus"], ["img_4125", "Bougainvillea street"], ["img_4113", "Summer streets"],
        ["img_0295", "Historic peninsula"], ["img_0037", "Kadıköy"], ["img_0349", "Shopping in Istanbul"],
      ] },
    { folder: "kuala-lumpur-2025", title: "Kuala Lumpur", country: "Malaysia", date: "January 2025",
      text: "Petronas Towers, Merdeka Square and the KL rainforest.",
      photos: [
        ["img_0614", "Petronas Twin Towers"], ["img_0565", "Merdeka Square"], ["img_0530", "River of Life, Masjid Jamek"],
        ["img_0299", "Thean Hou Temple"], ["img_1364", "City view from above"], ["img_1380", "KL skyline at night"],
        ["img_0938", "Canopy walk, KL Forest Eco Park"], ["img_1306", "Perdana Botanical Garden"], ["img_1325", "Lake Gardens"],
        ["img_1332", "Lake Gardens"],
      ] },
    { folder: "istanbul-2024", title: "Istanbul", country: "Türkiye", date: "September 2024",
      text: "Colourful streets of Balat and the old city.",
      photos: [
        ["img_7750", "Colourful houses of Balat"], ["img_7667", "Rainbow stairs"], ["img_7739", "Umbrella street"],
        ["img_7923", "By the sea"], ["img_7890", "Autumn walk"], ["img_7901", "Istanbul"],
      ] },
    { folder: "more", title: "More Moments", country: "", date: "",
      text: "Other places along the way.",
      photos: [
        ["img_8112", ""], ["img_8114", ""], ["img_8140", ""], ["img_9907", ""], ["img_6103", ""],
      ] },
  ],
};
