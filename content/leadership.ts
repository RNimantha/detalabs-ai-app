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
      bio: "As CEO of DetaLabs AI, he leads the company's strategic vision, technological innovation, and development of intelligent, scalable solutions that address real-world business challenges. With over Eight years of experience in AI, Data Science, and Analytics, his expertise spans Agentic AI, Generative AI, Large Language Models, Computer Vision, Reinforcement Learning, MLOps, and Cloud AI Architecture. He also serves as Lead AI/ML Engineer at Avonet Technologies, developing enterprise-grade AI platforms and intelligent automation solutions. He holds an MSc in Data Science and AI from the University of Sri Jayewardenepura and a BSc (Special) in Statistics from the University of Colombo. His vision is to position DetaLabs AI as a trusted technology partner, bridging advanced AI research and practical business innovation to deliver meaningful, measurable, and sustainable impact.",
      image: "/nimantha.jpg",
      profile: "https://nimantha.detalabsai.com/",
      github: "https://github.com/RNimantha",
      linkedin: "https://www.linkedin.com/in/nimantha-bandara-986192132/",
    },
    {
      name: "Dishara Hettiarachchi",
      role: "Co-founder and Director",
      bio: "As Co-founder and Director of DetaLabs AI, he leads the company's AI systems architecture, product innovation, and creative direction. His expertise spans artificial intelligence, data science, intelligent automation, and visual storytelling. He is the architect behind StelVoice and its AI-powered conversation intelligence and sentiment analysis capabilities. He also oversees the company's creative productions, combining technical precision with artistic excellence. He holds an MSc in Data Science and AI from the University of Sri Jayewardenepura and a BSc in Physics. As an award-winning artist, he brings a unique perspective that bridges technology, science, and creativity to deliver distinctive digital experiences.",
      image: "/media/team/Dishara Headshot.png",
      profile: "https://www.linkedin.com/in/disharahettiarachchi/",
      linkedin: "https://www.linkedin.com/in/disharahettiarachchi/",
    },
    {
      name: "Akila Vikum",
      role: "CTO",
      image: "/media/real-estate/founders/akila.PNG",
      bio: "As Chief Technology Officer of DetaLabs AI, he leads the company's technology strategy, software architecture, product engineering, and technical delivery. An experienced Software Engineer, he specialises in scalable software systems, digital product development, and complex technical problem-solving. His focus is on transforming innovative ideas into secure, reliable, and user-centric technology solutions that deliver measurable business value. He holds a Bachelor of Science (BSc) degree from the University of Colombo. His vision is to build sustainable technology platforms that combine engineering excellence, innovation, and exceptional user experiences.",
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
      bio: "As Head of Partnerships at DetaLabs AI, he leads strategic partnerships, business development, and relationship management, connecting the company's technology and creative capabilities with new market opportunities. With nearly five years of HR management experience at Sage Solutions and a background in marketing and fundraising at Coaches Across Continents, he brings expertise in organisational development, stakeholder engagement, and strategic relationship building. He holds an MBA from the University of Bedfordshire and a Bachelor's degree in Business Management from Northwood University. He is currently pursuing a Master's in Football Management at The Football Business Academy. His focus is on building long-term strategic partnerships, expanding the company's market presence, and creating sustainable growth opportunities across industries.",
    },
  ] satisfies Leader[],
};
