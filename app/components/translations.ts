export type Lang = "pt" | "en";

export const WA = "258841234567";

export const ui: Record<
  Lang,
  { err: string; ok: (n: string) => string; wa: string; title: string }
> = {
  pt: {
    err: "Preencha o nome, o contacto, um email válido e a mensagem.",
    ok: (n) => "Obrigado, " + n + ". A abrir o WhatsApp para enviar a sua mensagem.",
    wa: "Olá UmZero! Gostaria de solicitar um orçamento.",
    title: "UmZero | Engenharia e Tecnologia",
  },
  en: {
    err: "Please enter your name, phone, a valid email and a message.",
    ok: (n) => "Thank you, " + n + ". Opening WhatsApp to send your message.",
    wa: "Hello UmZero! I would like to request a quote.",
    title: "UmZero | Engineering & Technology",
  },
};

/** Dicionário PT -> EN extraído do objecto `D` do HTML original. */
export const dict: Record<string, string> = {
  "Serviços": "Services",
  "Sobre Nós": "About Us",
  "Contactos": "Contact",
  "Solicitar Orçamento": "Get a Quote",
  "ENGENHARIA E TECNOLOGIA": "ENGINEERING & TECHNOLOGY",
  "Soluções de Engenharia e Tecnologia": "Engineering & Technology Solutions",
  "Engenharia que transforma.": "Engineering that transforms.",
  "Tecnologia que conecta.": "Technology that connects.",
  "Desenvolvemos soluções integradas de tecnologia e engenharia para um mundo mais seguro, eficiente e conectado.":
    "We deliver integrated technology and engineering solutions for a safer, more efficient and connected world.",
  "Conheça os Serviços": "Explore Our Services",
  "Contacte-nos": "Contact Us",
  "As Nossas Áreas de Actuação": "Our Areas of Expertise",
  "Soluções completas. Um só parceiro.": "Comprehensive Solutions. One Partner.",
  "Soluções Digitais": "Digital Solutions",
  "Websites, identidade visual e marketing digital.":
    "Websites, visual identity and digital marketing.",
  "Saber Mais": "Learn More",
  "Sistemas de Segurança Electrónica": "Electronic Security Systems",
  "CCTV, controlo de acesso, portões automáticos e mais.":
    "CCTV, access control, automatic gates and more.",
  "Sistemas de Energia Solar": "Solar Energy Systems",
  "Instalação, manutenção e suporte técnico.":
    "Installation, maintenance and technical support.",
  "Porquê a UmZero?": "Why choose UmZero?",
  "Inovação. Fiabilidade. Resultados.": "Innovation. Reliability. Results.",
  "Compromisso com a qualidade e a excelência em cada projecto.":
    "A commitment to quality and excellence in every project.",
  "Qualidade Técnica": "Technical Quality",
  "Soluções construídas com experiência.": "Solutions built on experience.",
  "Inovação": "Innovation",
  "Tecnologia de ponta.": "Cutting-edge technology.",
  "Compromisso": "Commitment",
  "Parceria de longo prazo.": "Long-term partnership.",
  "Suporte Dedicado": "Dedicated Support",
  "Assistência sempre que precisar.": "Assistance whenever you need it.",
  "Os Nossos Projectos": "Our Work",
  "Conheça as nossas capacidades": "Explore Our Capabilities",
  "Projecto Web": "Website Project",
  "Identidade Visual": "Visual Identity",
  "Soluções de Segurança": "Security Solutions",
  "Energia Solar": "Solar Energy",
  "Os Nossos Serviços": "Our Services",
  "Soluções completas para um mundo mais": "Comprehensive solutions for a more",
  "seguro e conectado.": "secure and connected world.",
  "Combinamos engenharia e tecnologia para oferecer soluções eficientes, seguras e sustentáveis.":
    "We combine engineering and technology to deliver efficient, secure and sustainable solutions.",
  "Ajudamos empresas a estabelecer e fortalecer a sua presença digital através de soluções modernas e personalizadas.":
    "We help companies establish and strengthen their digital presence through modern, tailored solutions.",
  "Desenvolvimento de Websites": "Website Development",
  "Design Gráfico": "Graphic Design",
  "Marketing Digital e Redes Sociais": "Digital Marketing and Social Media",
  "Transforme a sua presença digital com a UmZero.":
    "Transform your digital presence with UmZero.",
  "Soluções integradas para proteger pessoas, bens e infraestruturas, com tecnologia de ponta.":
    "Integrated solutions to protect people, assets and infrastructure, with cutting-edge technology.",
  "CCTV e Videovigilância": "CCTV and Video Surveillance",
  "Portões Automáticos": "Automatic Gates",
  "Controlo de Acesso": "Access Control",
  "Cercas Eléctricas": "Electric Fences",
  "Mais segurança, maior tranquilidade.": "More security, greater peace of mind.",
  "Soluções de energia solar para maior eficiência, redução de custos e um futuro sustentável.":
    "Solar energy solutions for greater efficiency, lower costs and a sustainable future.",
  "Instalação de Painéis Solares": "Solar Panel Installation",
  "Manutenção e Assistência": "Maintenance and Support",
  "Comissionamento": "Commissioning",
  "Avaliação e Suporte Técnico": "Assessment and Technical Support",
  "Energia limpa para um futuro sustentável.":
    "Clean energy for a sustainable future.",
  "Engenharia, tecnologia e inovação num só parceiro.":
    "Engineering, technology and innovation in one partner.",
  "A UmZero é uma empresa de engenharia e tecnologia dedicada ao desenvolvimento e implementação de soluções que respondem às necessidades de empresas, instituições e infraestruturas modernas.":
    "UmZero is an engineering and technology company dedicated to developing and delivering solutions that meet the needs of modern businesses, institutions and infrastructure.",
  "Missão": "Mission",
  "Desenvolver e fornecer soluções integradas de engenharia e tecnologia que contribuam para a eficiência, segurança e transformação digital de empresas, instituições e infraestruturas.":
    "To develop and deliver integrated engineering and technology solutions that contribute to the efficiency, security and digital transformation of businesses, institutions and infrastructure.",
  "Visão": "Vision",
  "Ser uma empresa de referência em engenharia e tecnologia, reconhecida pela qualidade das suas soluções, capacidade de inovação e contribuição para o desenvolvimento tecnológico e sustentável.":
    "To be a leading engineering and technology company, recognised for the quality of its solutions, its capacity for innovation and its contribution to technological and sustainable development.",
  "Os nossos valores": "Our values",
  "Excelência": "Excellence",
  "Compromisso com a qualidade, precisão e melhoria contínua em tudo o que fazemos.":
    "Commitment to quality, precision and continuous improvement in everything we do.",
  "Procuramos novas tecnologias e abordagens para desenvolver soluções eficientes e relevantes.":
    "We seek new technologies and approaches to develop efficient, relevant solutions.",
  "Integridade": "Integrity",
  "Actuamos com transparência, responsabilidade e ética nas relações com clientes e parceiros.":
    "We act with transparency, responsibility and ethics in our relationships with clients and partners.",
  "Compromisso com o Cliente": "Client Commitment",
  "Procuramos compreender as necessidades de cada cliente e desenvolver soluções adequadas às suas expectativas.":
    "We seek to understand each client’s needs and develop solutions that meet their expectations.",
  "Colaboração": "Collaboration",
  "Valorizamos o trabalho em equipa e a construção de relações profissionais duradouras.":
    "We value teamwork and building lasting professional relationships.",
  "Sustentabilidade": "Sustainability",
  "Promovemos soluções e práticas que contribuam para uma utilização mais eficiente e responsável dos recursos.":
    "We promote solutions and practices that support a more efficient and responsible use of resources.",
  "Tem um projecto em mente?": "Have a Project in Mind?",
  "Fale connosco. Estamos prontos para ajudar a transformar as suas ideias em soluções.":
    "Talk to us. We are ready to help turn your ideas into solutions.",
  "Nome": "Name",
  "Área de interesse": "Area of interest",
  "Outro": "Other",
  "Mensagem": "Message",
  "Enviar pelo WhatsApp": "Send via WhatsApp",
  "Contacto (telefone)": "Contact (phone)",
  "Informações de contacto": "Contact information",
  "Maputo, Moçambique": "Maputo, Mozambique",
  "Soluções integradas de engenharia e tecnologia para um futuro mais conectado.":
    "Delivering integrated engineering and technology solutions for a more connected future.",
  "Links Rápidos": "Quick Links",
  "Parceiros": "Partners",
  "Os Nossos Parceiros": "Our Partners",
  "Colaboramos com organizações que partilham o nosso compromisso com a qualidade.":
    "We work with organisations that share our commitment to quality.",
  "Engenharia, aquisição e construção (EPC) e gestão de activos.":
    "Engineering, procurement and construction (EPC) and asset management.",
  "Visitas guiadas e turismo em Maputo.": "Guided tours and tourism in Maputo.",
  "© 2025 UmZero. Todos os direitos reservados.":
    "© 2025 UmZero. All rights reserved.",
  "Engenharia · Tecnologia · Inovação": "Engineering · Technology · Innovation",
  "Anterior": "Previous",
  "Seguinte": "Next",
};
