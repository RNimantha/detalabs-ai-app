export type Leader = {
  name: string;
  role: string;
  bio: string;
  image?: string;
  profile: string;
  github?: string;
  linkedin: string;
};

export const leadership = {
  title: "Our leadership team",
  description: "Meet the people leading DetaLabs AI.",
  directNote:
    "You speak directly to the founders. Based in Sri Lanka (GMT+5:30), calls booked in your working hours.",
  profileLabel: "Profile",
  githubLabel: "GitHub",
  linkedinLabel: "LinkedIn",
  members: [
    {
      name: "Nimantha Bandara",
      role: "Founder and CEO",
      bio: "Six years in data science and analytics, specialising in AI agents, computer vision, reinforcement learning and Azure AI. He is also Lead AI/ML Engineer at Avonet Technologies. MSc in Data Science and AI (University of Sri Jayewardenepura) and BSc (Special) in Statistics (University of Colombo).",
      image: "/nimantha.jpg",
      profile: "https://nimantha.detalabsai.com/",
      github: "https://github.com/RNimantha",
      linkedin: "https://www.linkedin.com/in/nimantha-bandara-986192132/",
    },
    {
      name: "Dishara Hettiarachchi",
      role: "Co-founder and Director",
      bio: "Leads AI systems architecture and creative direction. He designed StelVoice and its call sentiment engine, and directs every property film we make. MSc in Data Science and AI (University of Sri Jayewardenepura), BSc in Physics, and an award-winning painter, which is why our work is built like software and framed like art.",
      image: "/dishara.jpeg",
      profile: "https://www.linkedin.com/in/disharahettiarachchi/",
      linkedin: "https://www.linkedin.com/in/disharahettiarachchi/",
    },
    {
      name: "Akila Vikum",
      role: "CTO",
      image: "/akila.jpg",
      bio: "Software engineer who leads how our products are designed, built, and shipped. Experienced in building modern web applications with Angular and JavaScript technologies. Studied at the University of Colombo.",
      profile:
        "https://www.linkedin.com/in/akila-vikum-wickramasinghe-374002204/",
      linkedin:
        "https://www.linkedin.com/in/akila-vikum-wickramasinghe-374002204/",
    },
  ] satisfies Leader[],
};
