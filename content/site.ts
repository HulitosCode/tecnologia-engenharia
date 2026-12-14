export type NavItem = { id: string; label: string; href: string };

export const NAV: NavItem[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "servicos", label: "Serviços", href: "/servicos" },
  { id: "sobre", label: "Sobre Nós", href: "/#sobre" },
  { id: "contactos", label: "Contactos", href: "/contactos" },
];

export const FOOTER_LINKS = NAV;

export const FOOTER_SERVICES = [
  { href: "/servicos/digital", label: "Soluções Digitais" },
  { href: "/servicos/seguranca", label: "Sistemas de Segurança Electrónica" },
  { href: "/servicos/solar", label: "Sistemas de Energia Solar" },
];

export type HomeArea = {
  img: string;
  href: string;
  title: string;
  desc: string;
  imagePosition?: string;
};

export const HOME_AREAS: HomeArea[] = [
  {
    img: "/images/web.jpg",
    href: "/servicos/digital",
    title: "Soluções Digitais",
    desc: "Websites, identidade visual e marketing digital.",
  },
  {
    img: "/images/security.jpg",
    href: "/servicos/seguranca",
    title: "Sistemas de Segurança Electrónica",
    desc: "CCTV, controlo de acesso, portões automáticos e mais.",
    imagePosition: "22% 40%",
  },
  {
    img: "/images/solar.jpg",
    href: "/servicos/solar",
    title: "Sistemas de Energia Solar",
    desc: "Instalação, manutenção e suporte técnico.",
  },
];

export const WHY_ITEMS = [
  {
    icon: "i-gear",
    title: "Qualidade Técnica",
    desc: "Soluções construídas com experiência.",
  },
  { icon: "i-bulb", title: "Inovação", desc: "Tecnologia de ponta." },
  { icon: "i-hand", title: "Compromisso", desc: "Parceria de longo prazo." },
  {
    icon: "i-shield",
    title: "Suporte Dedicado",
    desc: "Assistência sempre que precisar.",
  },
];

export const PARTNERS = [
  {
    img: "/images/partner-vektor.jpg",
    width: 620,
    height: 234,
    alt: "Vektor – EPC & Asset Management",
  },
  {
    img: "/images/partner-maputo-tour.jpg",
    width: 420,
    height: 365,
    alt: "Maputo Tour Guides",
  },
];

export const MISSION_VISION = [
  {
    title: "Missão",
    desc: "Desenvolver e fornecer soluções integradas de engenharia e tecnologia que contribuam para a eficiência, segurança e transformação digital de empresas, instituições e infraestruturas.",
  },
  {
    title: "Visão",
    desc: "Ser uma empresa de referência em engenharia e tecnologia, reconhecida pela qualidade das suas soluções, capacidade de inovação e contribuição para o desenvolvimento tecnológico e sustentável.",
  },
];

export const VALUES = [
  {
    title: "Excelência",
    desc: "Compromisso com a qualidade, precisão e melhoria contínua em tudo o que fazemos.",
  },
  {
    title: "Inovação",
    desc: "Procuramos novas tecnologias e abordagens para desenvolver soluções eficientes e relevantes.",
  },
  {
    title: "Integridade",
    desc: "Actuamos com transparência, responsabilidade e ética nas relações com clientes e parceiros.",
  },
  {
    title: "Compromisso com o Cliente",
    desc: "Procuramos compreender as necessidades de cada cliente e desenvolver soluções adequadas às suas expectativas.",
  },
  {
    title: "Colaboração",
    desc: "Valorizamos o trabalho em equipa e a construção de relações profissionais duradouras.",
  },
  {
    title: "Sustentabilidade",
    desc: "Promovemos soluções e práticas que contribuam para uma utilização mais eficiente e responsável dos recursos.",
  },
];

export const HOME_PROJECTS = [
  { img: "/images/vendix.png", label: "Projecto Web" },
  { img: "/images/pro.jpg", label: "Identidade Visual" },
  { img: "/images/security-hero.jpg", label: "Soluções de Segurança" },
  { img: "/images/solar1.jpg", label: "Energia Solar" },
];

export const CONTACT_AREAS = [
  "Soluções Digitais",
  "Sistemas de Segurança Electrónica",
  "Sistemas de Energia Solar",
  "Outro",
];

export type ServiceTone = "light" | "alt";

export type ServiceOverview = {
  slug: string;
  img: string;
  href: string;
  icon: string;
  accent: string;
  tone: ServiceTone;
  title: string;
  desc: string;
  items: string[];
  quote: string;
};

export const SERVICE_OVERVIEW: ServiceOverview[] = [
  {
    slug: "digital",
    img: "/images/web.jpg",
    href: "/servicos/digital",
    icon: "i-web",
    accent: "#087BCB",
    tone: "light",
    title: "Soluções Digitais",
    desc: "Ajudamos empresas a estabelecer e fortalecer a sua presença digital através de soluções modernas e personalizadas.",
    items: [
      "Desenvolvimento de Websites",
      "Design Gráfico",
      "Identidade Visual",
      "Marketing Digital e Redes Sociais",
    ],
    quote: "Transforme a sua presença digital com a UmZero.",
  },
  {
    slug: "seguranca",
    img: "/images/security.jpg",
    href: "/servicos/seguranca",
    icon: "i-shield",
    accent: "#073B83",
    tone: "alt",
    title: "Sistemas de Segurança Electrónica",
    desc: "Soluções integradas para proteger pessoas, bens e infraestruturas, com tecnologia de ponta.",
    items: [
      "CCTV e Videovigilância",
      "Portões Automáticos",
      "Controlo de Acesso",
      "Cercas Eléctricas",
    ],
    quote: "Mais segurança, maior tranquilidade.",
  },
  {
    slug: "solar",
    img: "/images/solar.jpg",
    href: "/servicos/solar",
    icon: "i-sun",
    accent: "#087BCB",
    tone: "light",
    title: "Sistemas de Energia Solar",
    desc: "Soluções de energia solar para maior eficiência, redução de custos e um futuro sustentável.",
    items: [
      "Instalação de Painéis Solares",
      "Manutenção e Assistência",
      "Comissionamento",
      "Avaliação e Suporte Técnico",
    ],
    quote: "Energia limpa para um futuro sustentável.",
  },
];
