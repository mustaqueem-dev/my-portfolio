import { 
  FaReact, FaNodeJs, FaPython, FaGitAlt, FaDocker, FaAws, FaLinux 
} from "react-icons/fa";
import { 
  SiNextdotjs, SiTypescript, SiTailwindcss, SiRedux, SiFramer, 
  SiExpress, SiSocketdotio, SiGraphql, SiMongodb, SiPostgresql, 
  SiRedis, SiPrisma, SiMongoose, SiNginx, SiPostman, SiJenkins 
} from "react-icons/si";
import { TbApi, TbBrandVscode, TbDatabase } from "react-icons/tb";
import { VscCode } from "react-icons/vsc";

export const skillsData = [
  {
    category: "Frontend",
    icon: <VscCode size={32} />, // Category Icon
    skills: [
      { name: "React.js", icon: FaReact, level: 95, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, level: 90, color: "#ffffff" },
      { name: "TypeScript", icon: SiTypescript, level: 85, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: 95, color: "#06B6D4" },
      { name: "Redux", icon: SiRedux, level: 80, color: "#764ABC" },
      { name: "Framer Motion", icon: SiFramer, level: 75, color: "#0055FF" },
    ]
  },
  {
    category: "Backend",
    icon: <TbApi size={32} />, // Category Icon
    skills: [
      { name: "Node.js", icon: FaNodeJs, level: 90, color: "#339933" },
      { name: "Express.js", icon: SiExpress, level: 90, color: "#ffffff" },
      { name: "Socket.io", icon: SiSocketdotio, level: 85, color: "#ffffff" },
      { name: "GraphQL", icon: SiGraphql, level: 70, color: "#E10098" },
      { name: "Python", icon: FaPython, level: 60, color: "#3776AB" },
      { name: "REST APIs", icon: TbApi, level: 95, color: "#FF5733" },
    ]
  },
  {
    category: "Database",
    icon: <TbDatabase size={32} />, // Category Icon
    skills: [
      { name: "MongoDB", icon: SiMongodb, level: 90, color: "#47A248" },
      { name: "PostgreSQL", icon: SiPostgresql, level: 80, color: "#4169E1" },
      { name: "Redis", icon: SiRedis, level: 70, color: "#DC382D" },
      { name: "Prisma", icon: SiPrisma, level: 85, color: "#2D3748" },
      { name: "Mongoose", icon: SiMongoose, level: 90, color: "#880000" },
    ]
  },
  {
    category: "DevOps & Tools",
    icon: <TbBrandVscode size={32} />, // Category Icon
    skills: [
      { name: "Git/GitHub", icon: FaGitAlt, level: 95, color: "#F05032" },
      { name: "Docker", icon: FaDocker, level: 75, color: "#2496ED" },
      { name: "AWS", icon: FaAws, level: 60, color: "#FF9900" },
      { name: "Linux", icon: FaLinux, level: 80, color: "#FCC624" },
      { name: "CI/CD", icon: SiJenkins, level: 70, color: "#D24939" },
      { name: "Postman", icon: SiPostman, level: 90, color: "#FF6C37" },
      { name: "Nginx", icon: SiNginx, level: 65, color: "#009639" },
    ]
  }
];