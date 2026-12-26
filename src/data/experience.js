export const professional = [
  {
    title: "Robotics Integration Engineer",
    company: "Trener Robotics",
    location: "Trondheim, Norway",
    dates: "Jun 2026 - Present",
    logo: "/images/logos/logo_trener_robotics.jpeg",
    description:
      "Split deployment code into a shared baseline and thin per-site layers, so each new site reuses most of it. Integrating motion planning, vision, and device communication into robot cells across different vendors (UR, Fanuc, ABB). Proposed and implemented a custom HMI framework that lets partners adapt the platform to more sites and use cases.",
  },
  {
    title: "Robotics Software Engineer",
    company: "Meili Robots",
    location: "Copenhagen, Denmark",
    dates: "Oct 2023 - Nov 2025",
    logo: "/images/logos/logo_meili_robots.png",
    description:
      "Developed ROS 2 software to integrate robots with the company's fleet management system. Owned the microservice handling pathfinding, collision management, and mission-allocation optimisation across the robotic fleet. Backend development in Python and Django to extend fleet features including traffic control, mission planning, and new mission types. Used Gazebo to spawn and test multiple robots simultaneously for software validation. Stack includes Docker, PostgreSQL, OPC UA, and MQTT.",
  },
  {
    title: "Embedded Software Developer",
    company: "Nordic Semiconductor",
    location: "Krakow, Poland",
    dates: "Sep 2022 - Aug 2023",
    logo: "/images/logos/logo_nordic_semiconductor.png",
    description:
      "Firmware development in Embedded C for SoCs and Power Management ICs - both Zephyr RTOS integration and bare-metal implementations. Wrote automated and manual tests, and worked closely with the documentation, hardware, application, and testing teams. Contributed to products across the full development cycle, from early prototyping through release.",
  },
  {
    title: "Embedded Software Developer Intern",
    company: "Nordic Semiconductor",
    location: "Krakow, Poland",
    dates: "May 2022 - Aug 2022",
    logo: "/images/logos/logo_nordic_semiconductor.png",
    description:
      "Developed a repository of sample applications demonstrating nrfx driver usage within Zephyr RTOS to support developers integrating Nordic's SDK. Tested SoC compatibility with the newly developed Matter protocol using automated and manual methods, documenting and reporting failures. Presented project progress and technical findings to an international team.",
    links: [
      { label: "Sample applications repository", url: "https://github.com/zephyrproject-rtos/hal_nordic/tree/master/nrfx/samples" },
    ],
  },
  {
    title: "Robotics Instructor",
    company: "Planeta Robotów (\"Planet of Robots\")",
    logo: "/images/logos/logo_planeta_robotow.png",
    location: "Bielsko-Biała, Poland",
    dates: "Summer 2021",
    description:
      "Conducted summer day camp classes teaching children aged 7-14 basic concepts of robotics and computer science using Lego Mindstorms and the educational version of Minecraft.",
  },
]

export const education = [
  {
    title: "MSc in Engineering - Autonomous Systems",
    company: "Technical University of Denmark",
    logo: "/images/logos/logo_dtu.png",
    location: "Kongens Lyngby, Denmark",
    dates: "2023 - 2025",
    description:
      "Master's programme in Autonomous Systems, where I specialised in motion planning, computer vision, and machine learning. Coursework covered control theory, localisation, sensor fusion, and robot autonomy - applied across drones, mobile robots, and manipulators. Thesis conducted in NRT Lab - developed an end-to-end pick-and-place pipeline for a 7-DOF arm, combining custom path planners, YOLO-based object detection, and predictive Kalman tracking. Participated in hackathons.",
  },
  {
    title: "Exchange Semester - Robotics",
    company: "Swiss Federal Institute of Technology Lausanne (EPFL)",
    logo: "/images/logos/logo_epfl.png",
    location: "Lausanne, Switzerland",
    dates: "Fall 2024",
    description:
      "Exchange semester deepening knowledge in robotics, intelligent systems, and computer vision. Coursework included deep learning, quantitative imaging, and hands-on robotics practicals.",
  },
  {
    title: "BEng in Automatics and Robotics",
    company: "AGH University of Science and Technology",
    logo: "/images/logos/logo_agh.png",
    location: "Krakow, Poland",
    dates: "2019 - 2023",
    description:
      "Bachelor's degree covering control systems, automation, and robotics - including PLC programming, real-time systems, signal processing, embedded systems, and industrial automation. Active in hackathons, AZS (University Sports Association), and the Academic Sailing Club.",
  },
]

export const courses = [
  {
    title: "NNE/DTU RoboTech Challenge",
    provider: "Novo Nordisk Engineering & Technical University of Denmark",
    logo: "/images/logos/logo_robotech.png",
    dates: "2024",
    description:
      "A 2-week industry challenge to design and build an autonomous sorting and inspection robot for a pharmaceutical production line. Used a UR3e collaborative robot, SICK code reader and inspection camera, and a Siemens Simatic S7-1500 PLC as the main controller.",
  },
  {
    title: "Robotics Summer School",
    provider: "University of Southern Denmark",
    logo: "/images/logos/logo_sdu.png",
    dates: "August 2024",
    description:
      "Two-week programme collecting 50 students from around the world to work on advanced robotics topics. Coursework focuses on collaborative industrial robots, with special focus on advanced algorithms for mobile robots and robot manipulators. Students and professors from MIT, Stanford, Berkeley, TUM, KAIST, Seoul National University, and other leading universities.",
    links: [
      { label: "Summer School webpage", url: "https://robotelite.sdu.dk/" },
    ],
  },
  {
    title: "AGH Racing - Deputy PM, Powertrain Electric Dept.",
    provider: "AGH University of Science and Technology",
    logo: "/images/logos/logo_agh_racing.png",
    dates: "2021 - 2023",
    description:
      "Led a multidisciplinary team of 10 people responsible for a torque-vectoring system for a Formula Student EV implemented on STM32. Worked on inverter & motor control, planetary gear design, and basic FEA. Operated with HV systems up to 600 V.",
  },
  {
    title: "KN Integra - Autonomous Vehicle Research Group",
    provider: "AGH University of Science and Technology",
    logo: "/images/logos/logo_kn_integra.png",
    dates: "2020 - 2021",
    description:
      "Worked on autonomous driving algorithms for a multifunctional vehicle. Designed and manufactured various components. Responsible for electronics in the autonomous platform project.",
  },
]
