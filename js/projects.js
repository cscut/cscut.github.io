// The first image is the cover. The next two show as small thumbnails on the card.
// All images show in the gallery on the project page.
const PROJECTS = [
  {
    id: "pipe-climber",
    title: "Tensegrity-Based Pipe Climbing Robot",
    summary: "A robot designed to inspect pipes, including a variety of conditions",
    date: "2026",
    role: "Researcher, First Author",
    team: "Stony Brook University, Soft Flyers Group",
    skills: ["Soft Robotics", "Robotics", "CAD", "3D Printing", "Prototyping", "Circuits"],
    images: [
      "images/pipe-climber/Robot.png",
      "images/pipe-climber/RobotinPipe.png",
      "images/pipe-climber/tens-7.png",
      "images/pipe-climber/robot_in_clear_tube.jpg",
      "images/pipe-climber/tens-4.png",
      "images/pipe-climber/tens6.png"
    ],
    details: [
      { heading: "Overview", text: "Existing pipeline inspection platforms are limited in their ability to climb in a variety of conditions such as different pipe diameters, pipe orientations (horizontal/vertical), and bumps/other obstacles. This robot was created to fill that gap. Notably, it is able to climb in the largest range of pipe diameters in the state of the art." },
      { heading: "My Contribution", text: "Developed the design, created a CAD of the robot, constructed and tested the robot." },
      { heading: "Results", text: "Published as first author at IEEE IROS 2026\n\n• 4-12 inch pipe diameters\n• Horizontal and vertical climbing\n• Obstacles up to 28 degrees" },
      { heading: "What I Learned", text: "• Iterative design and prototyping\n• Advanced CAD assemblies\n• Writing and publishing academic papers" }
    ],
    videos: [
      { type: "youtube", id: "kwOtpeu9MtU", title: "Simple Demonstration" },
      { type: "youtube", id: "Ptfug1-3RQs", title: "Explanation and Showcase" }
    ],
    links: [
      { label: "IROS Paper (PDF)", url: "docs/Tensegrity_Pipe_Climbing_IROS2026.pdf" }
    ]
  },

  {
    id: "flip-dot",
    title: "Custom Flip-Dot Display",
    summary: "A flip-dot display built with custom 3D printed parts and electromagnets",
    date: "2026",
    role: "Research and Design, Group Project",
    team: "Senior Capstone: Benjamin Harris, Rudolf Tseng",
    skills: ["CAD", "3D Printing", "Prototyping", "Circuits", "Physics"],
    images: [
      "images/flipdot/IMG_20261230_191443_205.jpg",
      "images/flipdot/IMG_20261230_191443_205_1.jpg",
      "images/flipdot/IMG_20261230_191443_205_2.jpg"
    ],
    details: [
      { heading: "Overview", text: "To explore my interest in display technologies, I built this flip dot from scratch with a partner. This type of technology has promise and is in use in outdoor applications with harsh lighting.\n\nThe goal of this project was to develop a mass-producible flip dot unit that could be easily grown into larger displays." },
      { heading: "My Contribution", text: "Most of my work fit into two roles.\n\nResearch: I spent considerable time exploring different flip dots and previous attempts at 3D printing them. This was extremely helpful in the design and build process. I also researched and purchased the necessary materials.\n\nDesigner: Using knowledge from research, I designed a 3D printable flip dot. This included a frame that could be repeated, a dual-sided dot with an embedded magnet, and two electromagnets for actuation.\n\nI also helped manufacture the electromagnets and assemble and test the flip dots." },
      { heading: "Results", text: "• Successfully created a fully 3D printable flip dot (one of two known designs) that functions to quickly flip sides\n• Created dual-colored dots for high contrast\n• Made a prototype 2x2 design to showcase repeatability" }
    ],
    videos: [
      { type: "youtube", id: "WhT5FG6-I3g", title: "Demonstration" }
    ],
    links: []
  },

  {
    id: "tm-car",
    title: "Electric Toy Car",
    summary: "Electric car made as a demonstration of manufacturing methods",
    date: "2026",
    role: "Solo project",
    team: "",
    skills: ["CAD", "3D Printing", "Machining", "Lathe", "Laser Cutting"],
    images: [
      "images/tm-car/image.png",
      "images/tm-car/img2.png",
      "images/tm-car/tmcarfinal.png"
    ],
    details: [
      { heading: "Overview", text: "To demonstrate and practice various manufacturing methods for Boston University's Terrier Motorsport, I created this car that uses:\n• Lathe (wheels)\n• Laser cutting (frame)\n• 3D printing (mounts)" },
      { heading: "My Contribution", text: "I designed this car from scratch, obtained the necessary approval, and conducted all manufacturing myself." },
      { heading: "Results", text: "• Created a functioning car\n• Successfully incorporated three manufacturing techniques" }
    ],
    videos: [
      { type: "youtube", id: "GXS0GKo0uRI", title: "Demonstration" }
    ],
    links: []
  },

  {
    id: "frc",
    title: "Swerve Drive System for FRC Competition",
    summary: "A customized swerve drive to accommodate design constraints",
    date: "2026",
    role: "Lead Designer",
    team: "10152 - Orbotics (Design Team)",
    skills: ["CAD", "Mechanical Design", "Robotics"],
    images: [
      "images/frc/frcbotcad.png",
      "images/frc/20260304_155643.jpg",
      "images/frc/20260309_155604.jpg",
      "images/frc/20260312_160201.jpg",
      "images/frc/20260318_154807.jpg"
    ],
    details: [
      { heading: "Overview", text: "A swerve drive system consisting of 8 motors (4 steering, 4 drive) that allow the robot to move, both autonomously and under driver control, in any direction, as well as make rapid direction changes or changes in orientation." },
      { heading: "My Contribution", text: "Lead designer" }
    ],
    videos: [
      { type: "youtube", id: "f0iazX-0WAE", title: "Demonstration" }
    ],
    links: []
  },

  {
    id: "hr-analysis",
    title: "Heart Rate Analysis",
    summary: "A MATLAB program that analyzes heart rates under different conditions and provides reports",
    date: "2026",
    role: "Solo Project",
    team: "",
    skills: ["MATLAB", "Data Analysis", "Signal Processing"],
    images: [
      "images/hr-analysis/beat_overlay.png",
      "images/hr-analysis/hr_boxchart.png",
      "images/hr-analysis/hr_histograms.png",
      "images/hr-analysis/rpeaks_exercise.png",
      "images/hr-analysis/all_conditions_60s.png"
    ],
    details: [
      { heading: "Overview", text: "A MATLAB project that takes in and analyzes a given heart rate file (ECG) and runs various analyses, including:\n• Finding BPM\n• Mapping BPM on a histogram\n• Graphing various conditions (resting, box breathing, exercise)\n• Overlaying all beats on top of each other\n• Finding beat peaks\n• Much more!" },
      { heading: "My Contribution", text: "Created all code given the heart rate data." }
    ],
    videos: [],
    links: [
      { label: "GitHub Repo", url: "https://github.com/cscut/hr-analysis" }
    ]
  },
  {
    id: "bb-jig",
    title: "Battery Box Jig",
    summary: "A laser cut jig to weld a battery box for an electric race car",
    date: "2026",
    role: "Duo Project, Design and Build",
    team: "",
    skills: ["CAD", "Laser Cutting", "Jig"],
    images: [
      "images/bb-jig/IMG_3071.jpg",
      "images/bb-jig/IMG_2308.jpg",
      "images/bb-jig/Screenshot 2026-11-19 170853.png",
      "images/bb-jig/Screenshot 2026-11-21 113842.png",
      "images/bb-jig/IMG_2369.jpg",
      "images/bb-jig/IMG_3069.jpg"
    ],
    details: [
      { heading: "Overview", text: "A MATLAB project that takes in and analyzes a given heart rate file (ECG) and runs various analyses, including:\n• Finding BPM\n• Mapping BPM on a histogram\n• Graphing various conditions (resting, box breathing, exercise)\n• Overlaying all beats on top of each other\n• Finding beat peaks\n• Much more!" },
      { heading: "My Contribution", text: "Created all code given the heart rate data." }
    ],
    videos: [],
    links: [
      { label: "GitHub Repo", url: "https://github.com/cscut/hr-analysis" }
    ]
  }
];
