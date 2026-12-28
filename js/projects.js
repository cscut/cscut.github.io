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
      "images/pipe-climber/robot_in_clear_tube.jpg"
    ],
    details: [
      { heading: "Overview", text: "Existing pipeline inspection platforms are limited in their ability to climb in a variety of conditions such as different pipe diameters, pipe oreintations (horizontal/vertical), and bumps/other obstacles. This robot was created to fill that gap. Notably, it is able to climb in the largest range of pipe diameters in the state of the art." },
      { heading: "My Contribution", text: "Developed the design, created a CAD of the robot, constructed and tested the robot." },
      { heading: "Results", text: "4-12 inch diameter \nHorizontal and Vertical Climbing \nObstacles up to 28 degrees" },
      { heading: "What I Learned", text: "Challenges, failures, and what you'd do differently." }
    ],
    videos: [
      { type: "youtube", id: "kwOtpeu9MtU ", title: "Demonstration" }
    ],
    links: [
      { label: "Optimization Code", url: "https://github.com/YOUR-USERNAME/soft-gripper" },
      { label: "IROS Paper (PDF)", url: "docs/Tensegrity_Pipe_Climbing_IROS2026.pdf" }
    ]
  },
  
{
    id: "pipe-climber",               
    title: "Tensegrity-Based Pipe Climbing Robot",
    summary: "A novel robot that uses concepts of tensegrity structures to climb in a diverse range of pipe conditions",
    date: "2026",
    role: "Researcher, First Author",
    team: "Stony Brook University, Soft Flyers Group",
    skills: ["Soft Robotics", "Robotics", "CAD", "3D Printing", "Prototyping", "Circuits"],
    images: [
      "images/pipe-climber/Robot.png",
      "images/pipe-climber/RobotinPipe.png",
      "images/pipe-climber/robot_in_clear_tube.jpg"
    ],
    details: [
      { heading: "Overview", text: "What the project is and why it matters, in 2-3 sentences." },
      { heading: "My Contribution", text: "What YOU specifically designed, built, coded, or tested." },
      { heading: "Results", text: "Quantify it: payload, cycle time, accuracy, cost, etc." },
      { heading: "What I Learned", text: "Challenges, failures, and what you'd do differently." }
    ],
    videos: [
      { type: "youtube", id: "YOUTUBE_VIDEO_ID", title: "Demo" },
      { type: "file", src: "images/soft-gripper/test.mp4", title: "Testing footage" }
    ],
    links: [
      { label: "IROS Paper", url: "https://github.com/YOUR-USERNAME/soft-gripper" },
      { label: "Report (PDF)", url: "docs/soft-gripper-report.pdf" }
    ]
  },
  {
    id: "python-data-viz",
    title: "Sensor Data Visualization Tool",
    summary: "Python tool that reads sensor logs and generates plots and summary stats.",
    date: "2026",
    role: "Solo project",
    team: "",
    skills: ["Python", "NumPy", "Matplotlib", "Data Analysis"],
    images: ["images/python-data-viz/1.jpg", "images/python-data-viz/2.jpg"],
    details: [
      { heading: "Overview", text: "Description here." }
    ],
    videos: [],
    links: []
  }
];
