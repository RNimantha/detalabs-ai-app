export type Leader = {
  name: string;
  role: string;
  bio: string;
  image?: string;
  profile?: string;
  github?: string;
  linkedin?: string;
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
      image: "/media/real-estate/founders/akila.PNG",
      bio: "Leads how DetaLabs products are designed, built, and delivered. An experienced Software Engineer specialising in scalable software architecture, innovative digital products, and complex technical problem-solving. Passionate about transforming ideas into reliable, user-focused solutions that deliver meaningful business value. Holds a Bachelor of Science (BSc) degree from the University of Colombo.",
      profile:
        "https://www.linkedin.com/in/akila-vikum-wickramasinghe-374002204/",
      linkedin:
        "https://www.linkedin.com/in/akila-vikum-wickramasinghe-374002204/",
    },
    {
      name: "Antoine Ockersz",
      role: "Head of Partnerships",
      image: "/media/team/Smiling Professional Corporate Headshot.png",
      profile: "https://lk.linkedin.com/in/antoine-ockersz",
      linkedin: "https://lk.linkedin.com/in/antoine-ockersz",
      bio: "Finds and builds the partnerships that grow DetaLabs, from property developers and agencies to brands ready to put AI to work. Nearly five years as HR Manager at Sage Solutions and a marketing and fundraising role with Coaches Across Continents taught him how organisations decide and commit. MBA (University of Bedfordshire), Bachelor's in Business Management (Northwood University), and currently studying Masters in Football Management at The Football Business Academy.",
    },
  ] satisfies Leader[],
};
