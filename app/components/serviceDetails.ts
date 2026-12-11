export type Bilingual = { pt: string; en: string };

export type ServiceSlug = "seguranca" | "digital" | "solar";

export type ServiceDetailData = {
  acc: string;
  hero: string;
  eb: Bilingual;
  h1: Bilingual;
  p: Bilingual;
  se: Bilingual;
  sh: Bilingual;
  ss: Bilingual;
  cards: [string, Bilingual, Bilingual][];
  we: Bilingual;
  wh: Bilingual;
  wp: Bilingual;
  wl: Bilingual[];
  wi: string;
  pe: Bilingual;
  ph: Bilingual;
  ps: Bilingual;
  pr: [string, Bilingual, Bilingual][];
  ct: Bilingual;
  cs: Bilingual;
};

/** Dados das paginas de detalhe, extraidos do objeto P no HTML original. */
export const serviceDetails = {
  "seguranca": {
    "acc": "#073B83",
    "hero": "hsec",
    "eb": {
      "pt": "Sistemas de Segurança Electrónica",
      "en": "Electronic Security Systems"
    },
    "h1": {
      "pt": "Protecção Inteligente. Tranquilidade Garantida.",
      "en": "Smart Protection. Guaranteed Peace of Mind."
    },
    "p": {
      "pt": "Soluções avançadas de segurança electrónica para proteger pessoas, bens e operações, com tecnologia de ponta e suporte especializado.",
      "en": "Advanced electronic security solutions to protect people, assets and operations, with cutting-edge technology and specialist support."
    },
    "se": {
      "pt": "As Nossas Soluções",
      "en": "Our Solutions"
    },
    "sh": {
      "pt": "Sistemas de Segurança à Sua Medida",
      "en": "Security Systems Tailored to You"
    },
    "ss": {
      "pt": "Oferecemos soluções completas e integradas para diferentes necessidades:",
      "en": "We offer complete, integrated solutions for different needs:"
    },
    "cards": [
      [
        "cam",
        {
          "pt": "CCTV e Videovigilância",
          "en": "CCTV and Video Surveillance"
        },
        {
          "pt": "Monitorização inteligente para maior controlo e segurança.",
          "en": "Smart monitoring for greater control and safety."
        }
      ],
      [
        "gear",
        {
          "pt": "Portões Automáticos",
          "en": "Automatic Gates"
        },
        {
          "pt": "Acesso prático e seguro com tecnologia de confiança.",
          "en": "Practical, secure access with reliable technology."
        }
      ],
      [
        "shield",
        {
          "pt": "Controlo de Acesso",
          "en": "Access Control"
        },
        {
          "pt": "Gestão eficiente de entradas e saídas.",
          "en": "Efficient management of entries and exits."
        }
      ],
      [
        "fence",
        {
          "pt": "Cercas Eléctricas",
          "en": "Electric Fences"
        },
        {
          "pt": "Protecção perimetral avançada.",
          "en": "Advanced perimeter protection."
        }
      ],
      [
        "hand",
        {
          "pt": "Sistemas Integrados",
          "en": "Integrated Systems"
        },
        {
          "pt": "Soluções combinadas para segurança total.",
          "en": "Combined solutions for total security."
        }
      ]
    ],
    "we": {
      "pt": "Porquê escolher a UmZero",
      "en": "Why choose UmZero"
    },
    "wh": {
      "pt": "Segurança com Engenharia e Tecnologia",
      "en": "Security with Engineering and Technology"
    },
    "wp": {
      "pt": "A UmZero combina experiência em engenharia com soluções tecnológicas avançadas, oferecendo sistemas de segurança fiáveis, eficientes e fáceis de gerir.",
      "en": "UmZero combines engineering experience with advanced technology solutions, delivering reliable, efficient and easy-to-manage security systems."
    },
    "wl": [
      {
        "pt": "Soluções personalizadas para cada cliente",
        "en": "Tailored solutions for every client"
      },
      {
        "pt": "Tecnologia de última geração",
        "en": "Latest-generation technology"
      },
      {
        "pt": "Instalação e suporte técnico especializado",
        "en": "Specialist installation and technical support"
      },
      {
        "pt": "Compromisso com a qualidade e a segurança",
        "en": "Commitment to quality and safety"
      }
    ],
    "wi": "smon",
    "pe": {
      "pt": "Os Nossos Projectos",
      "en": "Our Projects"
    },
    "ph": {
      "pt": "Projectos Realizados em Segurança Electrónica",
      "en": "Electronic Security Projects Delivered"
    },
    "ps": {
      "pt": "Soluções implementadas com sucesso para empresas, instituições e residências.",
      "en": "Solutions successfully delivered for businesses, institutions and homes."
    },
    "pr": [
      [
        "sp1",
        {
          "pt": "Edifício Corporativo – Maputo",
          "en": "Corporate Building – Maputo"
        },
        {
          "pt": "Sistema CCTV e controlo de acesso",
          "en": "CCTV and access control system"
        }
      ],
      [
        "sp2",
        {
          "pt": "Residência Privada – Maputo",
          "en": "Private Residence – Maputo"
        },
        {
          "pt": "Portão Automático e CCTV",
          "en": "Automatic gate and CCTV"
        }
      ],
      [
        "sp3",
        {
          "pt": "Instalações Empresariais – Maputo",
          "en": "Business Premises – Maputo"
        },
        {
          "pt": "Cerca Eléctrica e Videovigilância",
          "en": "Electric fence and video surveillance"
        }
      ]
    ],
    "ct": {
      "pt": "Proteja o que mais importa.",
      "en": "Protect what matters most."
    },
    "cs": {
      "pt": "Solicite um orçamento e descubra a solução ideal para as suas necessidades.",
      "en": "Request a quote and discover the ideal solution for your needs."
    }
  },
  "digital": {
    "acc": "#087BCB",
    "hero": "hdig",
    "eb": {
      "pt": "Soluções Digitais",
      "en": "Digital Solutions"
    },
    "h1": {
      "pt": "Transforme a sua presença digital.",
      "en": "Transform your digital presence."
    },
    "p": {
      "pt": "Desenvolvemos soluções digitais modernas e eficientes, ajudando a sua empresa a crescer no mundo online.",
      "en": "We build modern, efficient digital solutions that help your business grow online."
    },
    "se": {
      "pt": "Os Nossos Serviços",
      "en": "Our Services"
    },
    "sh": {
      "pt": "Soluções Digitais Completas",
      "en": "Complete Digital Solutions"
    },
    "ss": {
      "pt": "Da ideia à implementação, oferecemos um conjunto de serviços para a sua presença digital.",
      "en": "From idea to implementation, we offer a full range of services for your digital presence."
    },
    "cards": [
      [
        "code",
        {
          "pt": "Desenvolvimento de Websites",
          "en": "Website Development"
        },
        {
          "pt": "Sites modernos, rápidos e optimizados para todos os dispositivos.",
          "en": "Modern, fast websites optimised for every device."
        }
      ],
      [
        "bulb",
        {
          "pt": "Design e Identidade Visual",
          "en": "Design and Visual Identity"
        },
        {
          "pt": "Uma imagem profissional para destacar a sua marca.",
          "en": "A professional image that makes your brand stand out."
        }
      ],
      [
        "chart",
        {
          "pt": "Marketing Digital",
          "en": "Digital Marketing"
        },
        {
          "pt": "Estratégias eficazes para alcançar o seu público.",
          "en": "Effective strategies to reach your audience."
        }
      ],
      [
        "hand",
        {
          "pt": "Gestão de Redes Sociais",
          "en": "Social Media Management"
        },
        {
          "pt": "Conecte-se com os seus clientes de forma inteligente.",
          "en": "Connect with your customers intelligently."
        }
      ]
    ],
    "we": {
      "pt": "Porquê escolher a UmZero",
      "en": "Why choose UmZero"
    },
    "wh": {
      "pt": "Tecnologia ao serviço do seu negócio",
      "en": "Technology at the service of your business"
    },
    "wp": {
      "pt": "Combinamos engenharia e tecnologia para oferecer soluções digitais que são eficientes, seguras e fáceis de gerir.",
      "en": "We combine engineering and technology to deliver digital solutions that are efficient, secure and easy to manage."
    },
    "wl": [
      {
        "pt": "Soluções personalizadas às suas necessidades",
        "en": "Solutions tailored to your needs"
      },
      {
        "pt": "Design moderno e focado no utilizador",
        "en": "Modern, user-focused design"
      },
      {
        "pt": "Suporte técnico especializado",
        "en": "Specialist technical support"
      },
      {
        "pt": "Compromisso com a qualidade e resultados",
        "en": "Commitment to quality and results"
      }
    ],
    "wi": "ddesk",
    "pe": {
      "pt": "Os Nossos Trabalhos",
      "en": "Our Work"
    },
    "ph": {
      "pt": "Projectos que fazem a diferença",
      "en": "Projects that make a difference"
    },
    "ps": {
      "pt": "Conheça alguns dos nossos projectos de soluções digitais.",
      "en": "Explore some of our digital solutions projects."
    },
    "pr": [
      [
        "dp1",
        {
          "pt": "Website Institucional",
          "en": "Corporate Website"
        },
        {
          "pt": "Empresa de Serviços",
          "en": "Services company"
        }
      ],
      [
        "dp2",
        {
          "pt": "Identidade Visual",
          "en": "Visual Identity"
        },
        {
          "pt": "Marca Corporativa",
          "en": "Corporate brand"
        }
      ],
      [
        "dp3",
        {
          "pt": "Gestão de Redes Sociais",
          "en": "Social Media Management"
        },
        {
          "pt": "Empresa Local",
          "en": "Local business"
        }
      ]
    ],
    "ct": {
      "pt": "Vamos transformar a sua presença digital?",
      "en": "Shall we transform your digital presence?"
    },
    "cs": {
      "pt": "Fale connosco e descubra como as nossas soluções podem fazer a diferença.",
      "en": "Talk to us and discover how our solutions can make a difference."
    }
  },
  "solar": {
    "acc": "#087BCB",
    "hero": "hsol",
    "eb": {
      "pt": "Soluções de Energia Solar",
      "en": "Solar Energy Solutions"
    },
    "h1": {
      "pt": "Energia limpa. Um futuro sustentável.",
      "en": "Clean energy. A sustainable future."
    },
    "p": {
      "pt": "Instalamos soluções solares eficientes e confiáveis, ajudando a reduzir custos e a promover um Moçambique mais sustentável.",
      "en": "We install efficient, reliable solar solutions that help cut costs and build a more sustainable Mozambique."
    },
    "se": {
      "pt": "Os Nossos Serviços",
      "en": "Our Services"
    },
    "sh": {
      "pt": "Soluções Completas de Energia Solar",
      "en": "Complete Solar Energy Solutions"
    },
    "ss": {
      "pt": "Da concepção à manutenção, oferecemos um serviço completo e personalizado.",
      "en": "From design to maintenance, we offer a complete, tailored service."
    },
    "cards": [
      [
        "sun",
        {
          "pt": "Instalação de Sistemas Solares",
          "en": "Solar System Installation"
        },
        {
          "pt": "Soluções adaptadas às suas necessidades energéticas.",
          "en": "Solutions adapted to your energy needs."
        }
      ],
      [
        "wrench",
        {
          "pt": "Manutenção",
          "en": "Maintenance"
        },
        {
          "pt": "Garantia de desempenho e maior durabilidade.",
          "en": "Performance assurance and longer lifespan."
        }
      ],
      [
        "gear",
        {
          "pt": "Comissionamento",
          "en": "Commissioning"
        },
        {
          "pt": "Sistemas certificados e prontos a operar.",
          "en": "Certified systems, ready to operate."
        }
      ],
      [
        "head",
        {
          "pt": "Suporte Técnico",
          "en": "Technical Support"
        },
        {
          "pt": "Assistência especializada sempre que precisar.",
          "en": "Specialist assistance whenever you need it."
        }
      ]
    ],
    "we": {
      "pt": "Porquê escolher a UmZero?",
      "en": "Why choose UmZero?"
    },
    "wh": {
      "pt": "Energia Solar com Confiança",
      "en": "Solar Energy You Can Trust"
    },
    "wp": {
      "pt": "Combinamos engenharia e tecnologia para oferecer soluções solares eficientes, sustentáveis e economicamente vantajosas.",
      "en": "We combine engineering and technology to deliver solar solutions that are efficient, sustainable and cost-effective."
    },
    "wl": [
      {
        "pt": "Redução dos custos de energia",
        "en": "Lower energy costs"
      },
      {
        "pt": "Soluções personalizadas",
        "en": "Tailored solutions"
      },
      {
        "pt": "Instalação profissional e segura",
        "en": "Professional, safe installation"
      },
      {
        "pt": "Contribuição para um ambiente mais verde",
        "en": "A contribution to a greener environment"
      }
    ],
    "wi": "shouse",
    "pe": {
      "pt": "Os Nossos Projectos",
      "en": "Our Projects"
    },
    "ph": {
      "pt": "Projectos de Energia Solar",
      "en": "Solar Energy Projects"
    },
    "ps": {
      "pt": "Conheça alguns dos nossos projectos realizados em Moçambique.",
      "en": "Explore some of our projects delivered in Mozambique."
    },
    "pr": [
      [
        "lp1",
        {
          "pt": "Instalação Residencial",
          "en": "Residential Installation"
        },
        {
          "pt": "Sistema de 5 kWp para residência privada.",
          "en": "5 kWp system for a private home."
        }
      ],
      [
        "lp2",
        {
          "pt": "Solução Empresarial",
          "en": "Business Solution"
        },
        {
          "pt": "Sistema de 15 kWp para empresa.",
          "en": "15 kWp system for a company."
        }
      ],
      [
        "lp3",
        {
          "pt": "Projecto Institucional",
          "en": "Institutional Project"
        },
        {
          "pt": "Sistema de 20 kWp para instituição.",
          "en": "20 kWp system for an institution."
        }
      ]
    ],
    "ct": {
      "pt": "Invista em Energia Solar.",
      "en": "Invest in Solar Energy."
    },
    "cs": {
      "pt": "Reduza custos, preserve o ambiente e garanta energia para o seu negócio.",
      "en": "Cut costs, protect the environment and secure energy for your business."
    }
  }
} as unknown as Record<ServiceSlug, ServiceDetailData>;

export const serviceSlugs: ServiceSlug[] = ["digital", "seguranca", "solar"];
