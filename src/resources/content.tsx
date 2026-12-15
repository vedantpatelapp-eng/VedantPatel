import {
  About,
  Blog,
  Gallery,
  Home,
  Newsletter,
  Person,
  Social,
  Work,
} from "@/types";

const person: Person = {
  firstName: "Vedant",
  lastName: "Patel",
  name: "Vedant Patel",
  role: "Mechanical Engineering Student",
  avatar: "/images/avatar.jpg",
  email: "vpatel35@ncsu.edu",
  location: "America/New_York",
  languages: [],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Engineering projects, research, and updates.</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/vedantpatelapp-eng",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/vedantptls",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/vdnt.ptl/",
    essential: true,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@vdnt.ptl",
    essential: false,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} — Mechanical Engineering`,
  description: `Portfolio of ${person.name}, a mechanical engineering student at North Carolina State University with experience in thin-film research, aerospace projects, mechanical design, and sensor integration.`,
  headline: <>Vedant Patel | Mechanical Engineering</>,
  featured: {
    display: true,
    title: <>Inside the wind tunnel build</>,
    href: "/blog/building-a-wind-tunnel",
  },
  subline: (
    <>
      I study mechanical engineering at NC State. At Brookhaven National Laboratory, I calibrated thin-film growth for photoresists. I’m now building a <strong>modular wind tunnel</strong> to compare foam and 3D-printed airfoils.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, a mechanical engineering student at North Carolina State University.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        I’m Vedant Patel, a mechanical engineering student at North Carolina State University. I expect to graduate in December 2028.
        <br />
        <br />
        At Brookhaven National Laboratory, I measured how much a photoresist film grew with each deposition cycle. My current project is a modular wind tunnel for comparing foam and 3D-printed versions of the same NACA 2412 airfoil.
      </>
    ),
  },
  work: {
    display: true,
    title: "Professional Experience",
    experiences: [
      {
        category: "Professional Experience",
        company: "Brookhaven National Laboratory",
        timeframe: "May 2026 – July 2026",
        role: "Manufacturing Intern | Upton, NY",
        achievements: [
          <>At Brookhaven’s Center for Functional Nanomaterials, a U.S. Department of Energy user facility, I deposited candidate photoresist films at 85 °C using atomic layer deposition (ALD).</>,
          <>I used spectroscopic ellipsometry and linear regression to calibrate film growth per ALD cycle.</>,
          <>I set whole-wafer recipes for 20 nm of titanium oxide (500 ALD cycles) and 30 nm of titanium–aluminum oxide (300 cycles).</>,
          <>I measured film thickness before and after timed etches to screen electron-beam lithography developers, targeting etch times under one minute.</>,
        ],
        images: [],
      },
      {
        category: "Engineering Projects",
        company: "Modular Wind Tunnel and NACA 2412 Airfoil",
        timeframe: "August 2026 – Present",
        role: "Engineering Project",
        achievements: [
          <>I modeled a modular wind tunnel in SolidWorks and FDM-printed most of its components, including sections of the airflow path and fan assembly.</>,
          <>I modeled a NACA 2412 airfoil and developed a test plan to compare foam and 3D-printed specimens under identical flow conditions.</>,
        ],
        images: [],
      },
      {
        category: "Engineering Projects",
        company: "Astro-Mechanics Club",
        timeframe: "February 2026 – May 2026",
        role: "CubeSat Materials, Thermals, and Structures Lead",
        achievements: [
          <>I evaluated the CubeSat’s structural and thermal performance against 21 flight specifications to guide mechanical design and fabrication.</>,
          <>I led the materials, thermals, and structures subteam and worked with the fabrication team to address our findings during the build.</>,
        ],
        images: [],
      },
      {
        category: "Engineering Projects",
        company: "Water Analyzer and Biofilter System",
        timeframe: "August 2025 – December 2025",
        role: "ENGR 1300 | Charlotte, NC",
        achievements: [
          <>I designed the enclosure in Fusion 360 and refined sensor placement with teammates before FDM-printing the housing for the filtration hardware and electronics.</>,
          <>I programmed a microcontroller to log turbidity and total dissolved solids in real time. I built and tested the biofilter upstream of the sensors.</>,
        ],
        images: [],
      },
      {
        category: "Engineering Projects",
        company: "Fiberglass Composite Tensile Testing",
        timeframe: "October 2026 – November 2026",
        role: "Engineering Project",
        achievements: [
          <>I vacuum-bagged two four-ply fiberglass–epoxy dog-bone specimens with 0° and 45° fiber orientations.</>,
          <>I used a data acquisition system to record quarter-bridge strain during nominal 25-lbf load steps on a universal testing machine and estimated the tensile modulus.</>,
        ],
        images: [],
      },
      {
        category: "Extracurricular Activities",
        company: "NC State High-Powered Rocketry Club",
        timeframe: "August 2026 – Present",
        role: "Member | Raleigh, NC",
        achievements: [
          <>I modeled rocket nose cones and structural components in SolidWorks and Onshape and prepared the designs for 3D printing.</>,
        ],
        images: [],
      },
      {
        category: "Extracurricular Activities",
        company: "American Institute of Aeronautics and Astronautics (AIAA)",
        timeframe: "August 2025 – Present",
        role: "Member",
        achievements: [
          <>I designed and built foam aircraft with teammates in AIAA workshops and Design Build Fly activities.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "North Carolina State University",
        description: (
          <>
            <strong>B.S. in Mechanical Engineering</strong>
            <br />
            August 2026 – Present | Raleigh, NC
            <br />
            Expected graduation December 2028 | GPA 4.0
            <br />
            <strong>Coursework</strong>
            <br />
            Engineering Statics, Dynamics, Solid Mechanics, and Thermal-Fluid Sciences
          </>
        ),
      },
      {
        name: "University of North Carolina at Charlotte",
        description: (
          <>
            August 2025 – May 2026 | Charlotte, NC
            <br />
            Completed mechanical engineering coursework before transferring to NC State.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "CAD and Manufacturing",
        description: <>SolidWorks, Onshape, Fusion 360, AutoCAD, and FDM 3D printing.</>,
        images: [],
      },
      {
        title: "Engineering and Research",
        description: <>Structural and thermal analysis, data analysis, atomic layer deposition (ALD), thin films, and electron-beam lithography.</>,
        images: [],
      },
      {
        title: "Hardware",
        description: <>Raspberry Pi, microcontrollers, sensor integration, and electronics.</>,
        images: [],
      },
      {
        title: "Software",
        description: <>Microsoft Excel (basic), MATLAB, Python, Java, HTML, NumPy, and Scikit-learn.</>,
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "I build things. I break things. I write about both.",
  description: `Read what ${person.name} has been up to recently`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Engineering projects by ${person.name}, including a water analyzer and biofilter system featuring a 3D-printed enclosure, microcontroller programming, and integrated water-quality sensors.`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
