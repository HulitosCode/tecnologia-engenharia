import type { Lang } from "./translations";

export type Bilingual = { pt: string; en: string };
export type ServiceSlug = "seguranca" | "digital" | "solar";

export type Solution = {
  icon: string;
  title: Bilingual;
  description: Bilingual;
};

export type Project = {
  image: string;
  imagePosition?: string;
  title: Bilingual;
  description: Bilingual;
};

export type ServiceDetailData = {
  slug: ServiceSlug;
  accent: string;
  heroImage: string;
  eyebrow: Bilingual;
  title: Bilingual;
  intro: Bilingual;
  solutions: {
    eyebrow: Bilingual;
    title: Bilingual;
    text: Bilingual;
    cards: Solution[];
  };
  why: {
    eyebrow: Bilingual;
    title: Bilingual;
    text: Bilingual;
    image: string;
    points: Bilingual[];
  };
  projects: {
    eyebrow: Bilingual;
    title: Bilingual;
    text: Bilingual;
    items: Project[];
  };
  cta: {
    title: Bilingual;
    text: Bilingual;
  };
};

export function pick(value: Bilingual, lang: Lang): string {
  return value[lang];
}

export const serviceDetails: Record<ServiceSlug, ServiceDetailData> = {
  seguranca: {
    slug: "seguranca",
    accent: "#073B83",
    heroImage: "/images/cam3.jpg",
    eyebrow: {
      pt: "Sistemas de Segurança Electrónica",
      en: "Electronic Security Systems",
    },
    title: {
      pt: "Protecção Inteligente. Tranquilidade Garantida.",
      en: "Smart Protection. Guaranteed Peace of Mind.",
    },
    intro: {
      pt: "Soluções avançadas de segurança electrónica para proteger pessoas, bens e operações, com tecnologia de ponta e suporte especializado.",
      en: "Advanced electronic security solutions to protect people, assets and operations, with cutting-edge technology and specialist support.",
    },
    solutions: {
      eyebrow: { pt: "As Nossas Soluções", en: "Our Solutions" },
      title: {
        pt: "Sistemas de Segurança à Sua Medida",
        en: "Security Systems Tailored to You",
      },
      text: {
        pt: "Oferecemos soluções completas e integradas para diferentes necessidades:",
        en: "We offer complete, integrated solutions for different needs:",
      },
      cards: [
        {
          icon: "cam",
          title: { pt: "CCTV e Videovigilância", en: "CCTV and Video Surveillance" },
          description: {
            pt: "Monitorização inteligente para maior controlo e segurança.",
            en: "Smart monitoring for greater control and safety.",
          },
        },
        {
          icon: "gear",
          title: { pt: "Portões Automáticos", en: "Automatic Gates" },
          description: {
            pt: "Acesso prático e seguro com tecnologia de confiança.",
            en: "Practical, secure access with reliable technology.",
          },
        },
        {
          icon: "shield",
          title: { pt: "Controlo de Acesso", en: "Access Control" },
          description: {
            pt: "Gestão eficiente de entradas e saídas.",
            en: "Efficient management of entries and exits.",
          },
        },
        {
          icon: "fence",
          title: { pt: "Cercas Eléctricas", en: "Electric Fences" },
          description: {
            pt: "Protecção perimetral avançada.",
            en: "Advanced perimeter protection.",
          },
        },
        {
          icon: "hand",
          title: { pt: "Sistemas Integrados", en: "Integrated Systems" },
          description: {
            pt: "Soluções combinadas para segurança total.",
            en: "Combined solutions for total security.",
          },
        },
      ],
    },
    why: {
      eyebrow: { pt: "Porquê escolher a UmZero", en: "Why choose UmZero" },
      title: {
        pt: "Segurança com Engenharia e Tecnologia",
        en: "Security with Engineering and Technology",
      },
      text: {
        pt: "A UmZero combina experiência em engenharia com soluções tecnológicas avançadas, oferecendo sistemas de segurança fiáveis, eficientes e fáceis de gerir.",
        en: "UmZero combines engineering experience with advanced technology solutions, delivering reliable, efficient and easy-to-manage security systems.",
      },
      image: "/images/job2.jpg",
      points: [
        {
          pt: "Soluções personalizadas para cada cliente",
          en: "Tailored solutions for every client",
        },
        {
          pt: "Tecnologia de última geração",
          en: "Latest-generation technology",
        },
        {
          pt: "Instalação e suporte técnico especializado",
          en: "Specialist installation and technical support",
        },
        {
          pt: "Compromisso com a qualidade e a segurança",
          en: "Commitment to quality and safety",
        },
      ],
    },
    projects: {
      eyebrow: { pt: "Os Nossos Projectos", en: "Our Projects" },
      title: {
        pt: "Projectos Realizados em Segurança Electrónica",
        en: "Electronic Security Projects Delivered",
      },
      text: {
        pt: "Soluções implementadas com sucesso para empresas, instituições e residências.",
        en: "Solutions successfully delivered for businesses, institutions and homes.",
      },
      items: [
        {
          image: "/images/job4.jpg",
          title: {
            pt: "Edifício Corporativo – Maputo",
            en: "Corporate Building – Maputo",
          },
          description: {
            pt: "Sistema CCTV e controlo de acesso",
            en: "CCTV and access control system",
          },
        },
        {
          image: "/images/job5.jpg",
          title: {
            pt: "Residência Privada – Maputo",
            en: "Private Residence – Maputo",
          },
          description: {
            pt: "Portão Automático e CCTV",
            en: "Automatic gate and CCTV",
          },
        },
        {
          image: "/images/job3.jpg",
          title: {
            pt: "Instalações Empresariais – Maputo",
            en: "Business Premises – Maputo",
          },
          description: {
            pt: "Cerca Eléctrica e Videovigilância",
            en: "Electric fence and video surveillance",
          },
        },
      ],
    },
    cta: {
      title: { pt: "Proteja o que mais importa.", en: "Protect what matters most." },
      text: {
        pt: "Solicite um orçamento e descubra a solução ideal para as suas necessidades.",
        en: "Request a quote and discover the ideal solution for your needs.",
      },
    },
  },

  digital: {
    slug: "digital",
    accent: "#087BCB",
    heroImage: "/images/inova.jpg",
    eyebrow: { pt: "Soluções Digitais", en: "Digital Solutions" },
    title: {
      pt: "Transforme a sua presença digital.",
      en: "Transform your digital presence.",
    },
    intro: {
      pt: "Desenvolvemos soluções digitais modernas e eficientes, ajudando a sua empresa a crescer no mundo online.",
      en: "We build modern, efficient digital solutions that help your business grow online.",
    },
    solutions: {
      eyebrow: { pt: "Os Nossos Serviços", en: "Our Services" },
      title: {
        pt: "Soluções Digitais Completas",
        en: "Complete Digital Solutions",
      },
      text: {
        pt: "Da ideia à implementação, oferecemos um conjunto de serviços para a sua presença digital.",
        en: "From idea to implementation, we offer a full range of services for your digital presence.",
      },
      cards: [
        {
          icon: "code",
          title: { pt: "Desenvolvimento de Websites", en: "Website Development" },
          description: {
            pt: "Sites modernos, rápidos e optimizados para todos os dispositivos.",
            en: "Modern, fast websites optimised for every device.",
          },
        },
        {
          icon: "bulb",
          title: { pt: "Design e Identidade Visual", en: "Design and Visual Identity" },
          description: {
            pt: "Uma imagem profissional para destacar a sua marca.",
            en: "A professional image that makes your brand stand out.",
          },
        },
        {
          icon: "chart",
          title: { pt: "Marketing Digital", en: "Digital Marketing" },
          description: {
            pt: "Estratégias eficazes para alcançar o seu público.",
            en: "Effective strategies to reach your audience.",
          },
        },
        {
          icon: "hand",
          title: { pt: "Gestão de Redes Sociais", en: "Social Media Management" },
          description: {
            pt: "Conecte-se com os seus clientes de forma inteligente.",
            en: "Connect with your customers intelligently.",
          },
        },
      ],
    },
    why: {
      eyebrow: { pt: "Porquê escolher a UmZero", en: "Why choose UmZero" },
      title: {
        pt: "Tecnologia ao serviço do seu negócio",
        en: "Technology at the service of your business",
      },
      text: {
        pt: "Combinamos engenharia e tecnologia para oferecer soluções digitais que são eficientes, seguras e fáceis de gerir.",
        en: "We combine engineering and technology to deliver digital solutions that are efficient, secure and easy to manage.",
      },
      image: "/images/pro.jpg",
      points: [
        {
          pt: "Soluções personalizadas às suas necessidades",
          en: "Solutions tailored to your needs",
        },
        { pt: "Design moderno e focado no utilizador", en: "Modern, user-focused design" },
        { pt: "Suporte técnico especializado", en: "Specialist technical support" },
        {
          pt: "Compromisso com a qualidade e resultados",
          en: "Commitment to quality and results",
        },
      ],
    },
    projects: {
      eyebrow: { pt: "Os Nossos Trabalhos", en: "Our Work" },
      title: {
        pt: "Projectos que fazem a diferença",
        en: "Projects that make a difference",
      },
      text: {
        pt: "Conheça alguns dos nossos projectos de soluções digitais.",
        en: "Explore some of our digital solutions projects.",
      },
      items: [
        {
          image: "/images/vendix.png",
          title: { pt: "Website Institucional", en: "Corporate Website" },
          description: { pt: "Empresa de Serviços", en: "Services company" },
        },
        {
          image: "/images/xofer.png",
          title: { pt: "Identidade Visual", en: "Visual Identity" },
          description: { pt: "Marca Corporativa", en: "Corporate brand" },
        },
        {
          image: "/images/social.jpg",
          title: { pt: "Gestão de Redes Sociais", en: "Social Media Management" },
          description: { pt: "Empresa Local", en: "Local business" },
        },
      ],
    },
    cta: {
      title: {
        pt: "Vamos transformar a sua presença digital?",
        en: "Shall we transform your digital presence?",
      },
      text: {
        pt: "Fale connosco e descubra como as nossas soluções podem fazer a diferença.",
        en: "Talk to us and discover how our solutions can make a difference.",
      },
    },
  },

  solar: {
    slug: "solar",
    accent: "#087BCB",
    heroImage: "/images/solar-hero.jpg",
    eyebrow: { pt: "Soluções de Energia Solar", en: "Solar Energy Solutions" },
    title: {
      pt: "Energia limpa. Um futuro sustentável.",
      en: "Clean energy. A sustainable future.",
    },
    intro: {
      pt: "Instalamos soluções solares eficientes e confiáveis, ajudando a reduzir custos e a promover um Moçambique mais sustentável.",
      en: "We install efficient, reliable solar solutions that help cut costs and build a more sustainable Mozambique.",
    },
    solutions: {
      eyebrow: { pt: "Os Nossos Serviços", en: "Our Services" },
      title: {
        pt: "Soluções Completas de Energia Solar",
        en: "Complete Solar Energy Solutions",
      },
      text: {
        pt: "Da concepção à manutenção, oferecemos um serviço completo e personalizado.",
        en: "From design to maintenance, we offer a complete, tailored service.",
      },
      cards: [
        {
          icon: "sun",
          title: { pt: "Instalação de Sistemas Solares", en: "Solar System Installation" },
          description: {
            pt: "Soluções adaptadas às suas necessidades energéticas.",
            en: "Solutions adapted to your energy needs.",
          },
        },
        {
          icon: "wrench",
          title: { pt: "Manutenção", en: "Maintenance" },
          description: {
            pt: "Garantia de desempenho e maior durabilidade.",
            en: "Performance assurance and longer lifespan.",
          },
        },
        {
          icon: "gear",
          title: { pt: "Comissionamento", en: "Commissioning" },
          description: {
            pt: "Sistemas certificados e prontos a operar.",
            en: "Certified systems, ready to operate.",
          },
        },
        {
          icon: "head",
          title: { pt: "Suporte Técnico", en: "Technical Support" },
          description: {
            pt: "Assistência especializada sempre que precisar.",
            en: "Specialist assistance whenever you need it.",
          },
        },
      ],
    },
    why: {
      eyebrow: { pt: "Porquê escolher a UmZero?", en: "Why choose UmZero?" },
      title: { pt: "Energia Solar com Confiança", en: "Solar Energy You Can Trust" },
      text: {
        pt: "Combinamos engenharia e tecnologia para oferecer soluções solares eficientes, sustentáveis e economicamente vantajosas.",
        en: "We combine engineering and technology to deliver solar solutions that are efficient, sustainable and cost-effective.",
      },
      image: "/images/solar1.jpg",
      points: [
        { pt: "Redução dos custos de energia", en: "Lower energy costs" },
        { pt: "Soluções personalizadas", en: "Tailored solutions" },
        {
          pt: "Instalação profissional e segura",
          en: "Professional, safe installation",
        },
        {
          pt: "Contribuição para um ambiente mais verde",
          en: "A contribution to a greener environment",
        },
      ],
    },
    projects: {
      eyebrow: { pt: "Os Nossos Projectos", en: "Our Projects" },
      title: { pt: "Projectos de Energia Solar", en: "Solar Energy Projects" },
      text: {
        pt: "Conheça alguns dos nossos projectos realizados em Moçambique.",
        en: "Explore some of our projects delivered in Mozambique.",
      },
      items: [
        {
          image: "/images/solar-project-1.jpg",
          title: { pt: "Instalação Residencial", en: "Residential Installation" },
          description: {
            pt: "Sistema de 5 kWp para residência privada.",
            en: "5 kWp system for a private home.",
          },
        },
        {
          image: "/images/solar-project-2.jpg",
          imagePosition: "50% 30%",
          title: { pt: "Solução Empresarial", en: "Business Solution" },
          description: {
            pt: "Sistema de 15 kWp para empresa.",
            en: "15 kWp system for a company.",
          },
        },
        {
          image: "/images/solar-project-3.jpg",
          title: { pt: "Projecto Institucional", en: "Institutional Project" },
          description: {
            pt: "Sistema de 20 kWp para instituição.",
            en: "20 kWp system for an institution.",
          },
        },
      ],
    },
    cta: {
      title: { pt: "Invista em Energia Solar.", en: "Invest in Solar Energy." },
      text: {
        pt: "Reduza custos, preserve o ambiente e garanta energia para o seu negócio.",
        en: "Cut costs, protect the environment and secure energy for your business.",
      },
    },
  },
};
