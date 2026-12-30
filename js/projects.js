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
      "images/pipe-climber/tens7.png"
      "images/pipe-climber/robot_in_clear_tube.jpg"
      "images/pipe-climber/tens4.png"
      "images/pipe-climber/tens6.png"
      
    ],
    details: [
      { heading: "Overview", text: "Existing pipeline inspection platforms are limited in their ability to climb in a variety of conditions such as different pipe diameters, pipe orientations (horizontal/vertical), and bumps/other obstacles. This robot was created to fill that gap. Notably, it is able to climb in the largest range of pipe diameters in the state of the art." },
      { heading: "My Contribution", text: "Developed the design, created a CAD of the robot, constructed and tested the robot." },
      { heading: "Results", text: "4-12 inch diameter\nHorizontal and vertical climbing\nObstacles up to 28 degrees" },
      { heading: "What I Learned", text: "TODO: challenges, failures, and what you'd do differently." }
    ],
    videos: [
      { type: "youtube", id: "kwOtpeu9MtU", title: "Demonstration" }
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
      "images/flip-dot/1.jpg",
      "images/flip-dot/2.jpg",
      "images/flip-dot/3.jpg"
    ],
    details: [
      { heading: "Overview", text: "TODO: what the project is and why it matters, in 2-3 sentences." },
      { heading: "My Contribution", text: "TODO: what you specifically designed, built, coded, or tested." },
      { heading: "Results", text: "TODO: quantify it (cycle time, dot count, cost, etc.)." }
    ],
    videos: [{ type: "youtube", id: "kwOtpeu9MtU", title: "Demonstration" }],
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
      "images/tm-car/1.jpg",
      "images/tm-car/2.jpg"
    ],
    details: [
      { heading: "Overview", text: "TODO: description here." }
    ],
    videos: [],
    links: []
  },

  {
    id: "frc",
    title: "Swerve Drive System for FRC Competition",
    summary: "A customized swerve drive to accommodate design constraints",
    date: "2026",
    role: "Lead Designer",
    team: "10152 - Orbotics (Design Team)",
    skills: ["CAD"],
    images: [
      "images/frc/1.jpg",
      "images/frc/2.jpg",
      "images/frc/3.jpg"
    ],
    details: [
      { heading: "Overview", text: "TODO: describe the swerve drive and the design constraints." },
      { heading: "My Contribution", text: "TODO: what you designed as lead designer." }
    ],
    videos: [],
    links: []
  },

  {
    id: "hr-analysis",
    title: "Heart Rate Analysis",
    summary: "A MATLAB program that analyzes heart rates under different conditions and provides reports",
    date: "2026",
    role: "Solo Project",
    team: "",
    skills: ["MATLAB"],
    images: [
      "images/hr-analysis/1.png",
      "images/hr-analysis/2.png"
    ],
    details: [
      { heading: "Overview", text: "TODO: describe the program and what it analyzes." },
      { heading: "My Contribution", text: "TODO: what you wrote and tested." }
    ],
    videos: [],
    links: []
  }
];
