const contactEmail = "aswiinrajm@gmail.com";
const inquirySubject = encodeURIComponent("Portfolio Inquiry");

export const personalData = {
  email: contactEmail,
  gmailComposeUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${inquirySubject}`,
  name: "Aswin Raj M",
  logo: "ASWIN RAJ M.",
  title: "MERN Stack Developer",
  status: "AVAILABLE FOR OPPORTUNITIES",
  greeting: "Hi, I'm Aswin Raj M.",
  headingGradient: ["MERN Stack", "Developer"],
  roles: [
    "MERN Stack Developer",
    "React Developer",
    "Full Stack Developer",
    "Creative Problem Solver"
  ],
  description:
    "I build fast, scalable and interactive web applications using modern technologies and clean, maintainable code.",
  codeVisual: {
    name: "Aswin Raj M",
    role: "MERN Stack Developer",
    stack: ["React", "Node.js", "MongoDB"],
    passion: "Building for the web"
  },
  techBadges: ["React", "Node.js", "MongoDB", "JavaScript", "Express"],
  socials: {
    github: "https://github.com/AswinRaj-M",
    linkedin: "https://www.linkedin.com/in/aswin-raj-m-894068323/",
    instagram: "https://www.instagram.com/laaaluhhh",
    email: `mailto:${contactEmail}?subject=${inquirySubject}`
  }
};
