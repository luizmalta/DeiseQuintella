import { 
  Brain, 
  Heart, 
  Globe, 
  MapPin, 
  MessageCircle, 
  Mail, 
  Clock,
  CalendarCheck
} from 'lucide-react';
import { NavItem, ServiceItem, FAQItem, SocialLink } from './types';

export const OWNER = {
  name: "Deise Quintella",
  role: "Psicóloga Clínica",
  crp: "CRP 03/XXXXX", // Placeholder as requested
  approach: "Terapia Cognitivo Comportamental (TCC)",
  location: "Salvador - BA",
  email: "deisequintellapisc@gmail.com",
  phone: "+55 71 98845-7970",
  whatsappLink: "https://wa.me/5571988457970"
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Início", href: "#hero" },
  { label: "Sobre Mim", href: "#sobre" },
  { label: "Abordagem", href: "#abordagem" },
  { label: "Serviços", href: "#servicos" },
  { label: "Dúvidas", href: "#faq" },
  { label: "Contato", href: "#contato" },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Terapia Individual",
    description: "Um espaço seguro e acolhedor para explorar seus pensamentos e emoções. Focado no autoconhecimento e na resolução de conflitos internos.",
    icon: Brain
  },
  {
    title: "Atendimento Online",
    description: "Realize suas sessões do conforto da sua casa, com a mesma eficácia e sigilo do presencial. Ideal para quem busca flexibilidade.",
    icon: Globe
  },
  {
    title: "Ansiedade e Depressão",
    description: "Tratamento focado na reestruturação cognitiva para lidar com sintomas de ansiedade, crises de pânico e estados depressivos.",
    icon: Heart
  },
  {
    title: "Atendimento Presencial",
    description: "Consultório localizado em área nobre de Salvador, proporcionando um ambiente tranquilo e reservado para o seu processo.",
    icon: MapPin
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Como funciona a primeira sessão?",
    answer: "A primeira sessão é um momento de acolhimento e conhecimento mútuo. Conversaremos sobre o que te trouxe à terapia, suas expectativas e como a TCC pode te ajudar. É um espaço livre de julgamentos para você se sentir à vontade."
  },
  {
    question: "Aceita convênio médico?",
    answer: "Atuo exclusivamente na modalidade particular para garantir a qualidade e a personalização do atendimento. No entanto, forneço recibo para que você possa solicitar o reembolso junto ao seu plano de saúde."
  },
  {
    question: "Qual a duração e frequência das sessões?",
    answer: "As sessões têm duração média de 50 minutos e ocorrem, geralmente, uma vez por semana. A frequência pode ser ajustada conforme a necessidade e a evolução do processo terapêutico."
  },
  {
    question: "O atendimento online é seguro?",
    answer: "Sim. Utilizo plataformas criptografadas e sigo rigorosamente o Código de Ética Profissional para garantir o sigilo e a confidencialidade de todas as informações compartilhadas durante as sessões."
  },
  {
    question: "O que é Terapia Cognitivo Comportamental (TCC)?",
    answer: "A TCC é uma abordagem da psicologia baseada em evidências que foca na relação entre pensamentos, emoções e comportamentos. O objetivo é identificar padrões de pensamento que causam sofrimento e desenvolver estratégias práticas para modificá-los."
  },
  {
    question: "Como agendar um horário?",
    answer: "O agendamento é simples e pode ser feito diretamente pelo WhatsApp. Basta clicar no botão 'Agendar Sessão' aqui no site, e você será direcionado para conversar comigo e verificar a disponibilidade."
  }
];

export const CONTACT_INFO: SocialLink[] = [
  {
    platform: "WhatsApp",
    url: OWNER.whatsappLink,
    icon: MessageCircle,
    display: "(71) 98845-7970"
  },
  {
    platform: "Email",
    url: `mailto:${OWNER.email}`,
    icon: Mail,
    display: OWNER.email
  },
  {
    platform: "Localização",
    url: "#",
    icon: MapPin,
    display: "Salvador - BA"
  },
  {
    platform: "Horários",
    url: "#",
    icon: Clock,
    display: "Segunda a Sexta, 08h às 19h"
  }
];

// --- AI IMAGE PROMPTS FOR DEVELOPER/CONTENT CREATOR ---
export const IMAGE_PROMPTS = {
  hero: "Professional photography, soft lighting, warm beige and earthy tones. A calm, inviting modern therapy office interior with a comfortable armchair, a plant in the corner, and soft sunlight streaming through a sheer curtain. Cinematic composition, depth of field, evokes feelings of safety and hope.",
  profile: "Portrait of a friendly female psychologist, Brazilian features, professional yet approachable attire (light blazer or knitwear). Warm smile, soft focus background, natural lighting. Expresses empathy and competence.",
  texture: "Abstract background texture, watercolor paper feel, soft washes of sage green and warm sand. Minimalist, organic shapes, not distracting.",
  meeting: "Close up of hands holding a warm cup of tea or a notebook, sitting on a textured sofa. Cozy, comforting atmosphere, evoking a sense of being heard.",
  tcc: "Conceptual minimalist photography. Balanced stones or a gentle light breaking through clouds. Symbolizing balance, clarity, and cognitive restructuring."
};