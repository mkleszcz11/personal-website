// First group: the core skills, each with evidence of where it was applied.
// Second group: everything else, one short line per area (name = area, context = list).
export const skills = [
  {
    category: "Core",
    items: [
      {
        name: "Motion Planning",
        context: "Developed the fleet path planning service at Meili Robots, replacing rule-based traffic handling with a roadmap planner (PRM with A*). Wrote custom path planners for a 7-DOF Franka arm in my M.Sc. thesis.",
      },
      {
        name: "ROS 2",
        context: "Used daily at Trener Robotics and Meili Robots, and throughout my M.Sc. thesis.",
      },
      {
        name: "Industrial Robot Arms (UR, Fanuc, ABB)",
        context: "Integrating arms from different vendors into the company's platform at Trener Robotics.",
      },
      {
        name: "Robot Learning (RL, Imitation Learning)",
        context: "Where most of my personal project time goes.",
      },
      {
        name: "Python",
        context: "Primary language across all roles - backend at Meili Robots, firmware testing at Nordic Semiconductor, and throughout my thesis and personal projects.",
      },
    ],
  },
  {
    category: "Also work with",
    items: [
      {
        name: "Languages",
        context: "C, C++ (17)",
      },
      {
        name: "Simulation",
        context: "Gazebo, MuJoCo / MJX, Isaac Sim",
      },
      {
        name: "Systems",
        context: "Linux, Docker, CI/CD, Zephyr RTOS",
      },
      {
        name: "Device Communication",
        context: "OPC UA, MQTT, Modbus",
      },
      {
        name: "Perception",
        context: "OpenCV, object detection and tracking",
      },
      {
        name: "Hardware",
        context: "CAD (Inventor, Fusion 360), electronics",
      },
    ],
  },
]
