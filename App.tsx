import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Check, Calendar, ArrowRight, Instagram, Phone } from 'lucide-react';
import { OWNER, NAV_ITEMS, SERVICES, FAQS, CONTACT_INFO, IMAGE_PROMPTS } from './constants';
import Button from './components/Button';
import Section from './components/Section';

// --- Header Component ---
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex flex-col">
          <h1 className="font-serif text-2xl text-brand-800 font-semibold tracking-tight">{OWNER.name}</h1>
          <span className="text-xs tracking-widest text-brand-500 uppercase">Psicologia Clínica</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-sm text-brand-700 hover:text-brand-500 transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
          <a href={OWNER.whatsappLink} target="_blank" rel="noreferrer">
            <Button variant="outline" className="px-6 py-2 text-xs">Agendar Sessão</Button>
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-800"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-6 px-6 flex flex-col space-y-4 border-t border-brand-100 animate-in fade-in slide-in-from-top-5">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-brand-700 text-lg font-medium py-2 border-b border-brand-50"
            >
              {item.label}
            </a>
          ))}
          <a href={OWNER.whatsappLink} target="_blank" rel="noreferrer" className="pt-2">
            <Button fullWidth>Agendar Sessão</Button>
          </a>
        </div>
      )}
    </header>
  );
};

// --- Hero Component ---
const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1920" 
          alt="Psicóloga em atendimento acolhedor" 
          className="w-full h-full object-cover object-center opacity-90"
          aria-label={IMAGE_PROMPTS.hero}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-100/95 via-brand-100/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="max-w-xl space-y-8 animate-in fade-in slide-in-from-left-10 duration-1000">
          <span className="inline-block px-3 py-1 bg-brand-200 text-brand-800 text-xs font-semibold tracking-wider uppercase rounded-full">
            Atendimento Online e Presencial
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-900 leading-tight">
            Resgate seu bem-estar e <span className="text-brand-500 italic">transforme</span> sua história.
          </h2>
          <p className="text-lg text-brand-700 leading-relaxed max-w-md">
            Um espaço de escuta qualificada e acolhimento ético. Através da Terapia Cognitivo Comportamental, ajudo você a construir caminhos mais leves para sua vida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href={OWNER.whatsappLink} target="_blank" rel="noreferrer">
              <Button>Agendar Sessão</Button>
            </a>
            <a href={OWNER.whatsappLink} target="_blank" rel="noreferrer">
              <Button variant="secondary" className="bg-white/50 backdrop-blur-sm border border-brand-200">
                Fale comigo no WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- About Component ---
const About = () => {
  return (
    <Section id="sobre" background="white">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 md:order-1">
          <div className="absolute -inset-4 bg-brand-100 rounded-2xl transform -rotate-2 -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" 
            alt={OWNER.name} 
            className="w-full h-[500px] object-cover rounded-2xl shadow-xl grayscale-[10%] hover:grayscale-0 transition-all duration-700"
            aria-label={IMAGE_PROMPTS.profile}
          />
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur p-4 rounded-lg shadow-lg border-l-4 border-brand-500">
             <p className="font-serif text-brand-900 font-bold text-lg">{OWNER.name}</p>
             <p className="text-sm text-brand-600">{OWNER.crp}</p>
          </div>
        </div>
        
        <div className="space-y-6 order-1 md:order-2">
          <h3 className="text-brand-500 font-bold tracking-widest uppercase text-sm">Sobre Mim</h3>
          <h2 className="font-serif text-4xl text-brand-900 mb-6">Acolhimento humano e prática baseada em evidências</h2>
          <div className="space-y-4 text-brand-700 leading-relaxed text-lg font-light">
            <p>
              Olá, sou <strong>{OWNER.name}</strong>. Minha jornada na psicologia é guiada pelo propósito de auxiliar pessoas a reencontrarem seu equilíbrio emocional.
            </p>
            <p>
              Acredito que a terapia é um ato de coragem e autocuidado. Em meu consultório, prezo por criar um ambiente seguro, ético e livre de julgamentos, onde cada história é ouvida com o respeito que merece.
            </p>
            <p>
              Atuo com a <strong>Terapia Cognitivo Comportamental (TCC)</strong>, uma abordagem prática e colaborativa que nos permite identificar e transformar padrões que geram sofrimento, promovendo autonomia e qualidade de vida.
            </p>
          </div>
          <div className="pt-4">
             <img src="https://picsum.photos/seed/sign/200/80" alt="Assinatura" className="opacity-60 h-16" />
          </div>
        </div>
      </div>
    </Section>
  );
};

// --- Approach (TCC) Component ---
const Approach = () => {
  return (
    <Section id="abordagem" background="light" className="relative overflow-hidden">
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <h3 className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-3">Minha Abordagem</h3>
        <h2 className="font-serif text-3xl md:text-4xl text-brand-900 mb-6">Por que a Terapia Cognitivo Comportamental?</h2>
        <p className="text-brand-700 text-lg leading-relaxed">
          A TCC é considerada o "padrão ouro" para diversos tratamentos psicológicos. Ela se baseia na ideia de que não são os fatos em si que nos afetam, mas sim a maneira como os interpretamos.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 relative z-10">
        {[
          {
            title: "Pensamentos",
            text: "Identificamos padrões de pensamento automáticos que podem ser distorcidos e gerar sofrimento.",
            step: "01"
          },
          {
            title: "Emoções",
            text: "Compreendemos como esses pensamentos influenciam o que você sente (ansiedade, tristeza, raiva).",
            step: "02"
          },
          {
            title: "Comportamentos",
            text: "Trabalhamos em novas formas de agir para quebrar ciclos negativos e promover mudanças reais.",
            step: "03"
          }
        ].map((item) => (
          <div key={item.step} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-brand-100 group">
            <span className="text-6xl font-serif text-brand-100 group-hover:text-brand-200 transition-colors absolute top-4 right-4 font-bold select-none">
              {item.step}
            </span>
            <h4 className="font-serif text-2xl text-brand-800 mb-4 relative z-10">{item.title}</h4>
            <p className="text-brand-600 leading-relaxed relative z-10">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

// --- Services Component ---
const Services = () => {
  return (
    <Section id="servicos" background="white">
      <div className="text-center mb-16">
        <h3 className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-3">Como posso ajudar</h3>
        <h2 className="font-serif text-4xl text-brand-900">Serviços Especializados</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SERVICES.map((service, idx) => (
          <div key={idx} className="bg-brand-50 p-8 rounded-xl hover:-translate-y-2 transition-transform duration-300 border border-brand-100 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-brand-200 rounded-full flex items-center justify-center text-brand-700 mb-6">
              <service.icon size={28} strokeWidth={1.5} />
            </div>
            <h4 className="font-serif text-xl text-brand-800 mb-3">{service.title}</h4>
            <p className="text-brand-600 text-sm leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-brand-500 rounded-2xl p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between shadow-xl">
        <div className="text-white max-w-2xl mb-6 md:mb-0">
          <h3 className="font-serif text-2xl md:text-3xl mb-2">Pronto para dar o primeiro passo?</h3>
          <p className="text-brand-100">Agende uma conversa inicial e tire suas dúvidas sobre o processo terapêutico.</p>
        </div>
        <a href={OWNER.whatsappLink} target="_blank" rel="noreferrer">
          <Button variant="secondary" className="bg-white text-brand-800 hover:bg-brand-100">Falar no WhatsApp</Button>
        </a>
      </div>
    </Section>
  );
};

// --- FAQ Component ---
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" background="light">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl text-brand-900 mb-4">Dúvidas Frequentes</h2>
          <p className="text-brand-600">Entenda melhor como funciona o processo de terapia.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-sm overflow-hidden border border-brand-200">
              <button
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none hover:bg-brand-50/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="font-serif text-lg text-brand-800 font-medium pr-8">{faq.question}</span>
                <ChevronDown 
                  size={20} 
                  className={`text-brand-400 transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`} 
                />
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-brand-600 leading-relaxed border-t border-brand-100 mt-2">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

// --- Scheduling & Contact Component ---
const Contact = () => {
  return (
    <Section id="contato" background="white">
      <div className="grid lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-brand-500 font-bold tracking-widest uppercase text-sm mb-3">Contato</h3>
            <h2 className="font-serif text-4xl text-brand-900 mb-6">Vamos conversar?</h2>
            <p className="text-brand-700 text-lg leading-relaxed mb-8">
              Estou à disposição para esclarecer suas dúvidas e agendar sua sessão. Você pode entrar em contato diretamente pelo WhatsApp ou E-mail.
            </p>
          </div>

          <div className="space-y-6">
            {CONTACT_INFO.map((item) => (
              <a 
                key={item.platform} 
                href={item.url}
                target={item.url.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="flex items-start space-x-4 p-4 rounded-xl hover:bg-brand-50 transition-colors group"
              >
                <div className="bg-brand-100 p-3 rounded-full text-brand-600 group-hover:bg-brand-200 transition-colors">
                  <item.icon size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-800">{item.platform}</h4>
                  <p className="text-brand-600">{item.display}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Scheduling Explanation Card */}
        <div className="bg-brand-50 rounded-2xl p-8 md:p-12 border border-brand-100 shadow-lg h-fit">
          <h3 className="font-serif text-2xl text-brand-800 mb-6 flex items-center">
            <Calendar className="mr-3 text-brand-500" />
            Como agendar
          </h3>
          
          <div className="space-y-6 relative">
            <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-brand-200"></div>
            
            {[
              "Clique no botão 'Agendar Sessão' abaixo.",
              "Você será direcionado para o meu WhatsApp Profissional.",
              "Enviarei um breve formulário (Google Forms) para cadastro inicial.",
              "Definiremos o melhor horário e confirmaremos na agenda."
            ].map((step, idx) => (
              <div key={idx} className="relative flex items-center space-x-4">
                <div className="w-6 h-6 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs z-10 font-bold flex-shrink-0">
                  {idx + 1}
                </div>
                <p className="text-brand-700 text-sm md:text-base">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-brand-200">
             <p className="text-xs text-brand-500 mb-4 uppercase tracking-wide font-bold">Integrações do Sistema</p>
             <div className="flex space-x-4 opacity-60 grayscale hover:grayscale-0 transition-all">
                <span className="text-xs border border-brand-300 px-2 py-1 rounded text-brand-600">Google Calendar</span>
                <span className="text-xs border border-brand-300 px-2 py-1 rounded text-brand-600">Google Meet</span>
                <span className="text-xs border border-brand-300 px-2 py-1 rounded text-brand-600">Google Forms</span>
             </div>
          </div>

          <div className="mt-8">
            <a href={OWNER.whatsappLink} target="_blank" rel="noreferrer">
              <Button fullWidth variant="whatsapp">
                <span className="flex items-center justify-center">
                  <Instagram className="mr-2" size={18} /> Agendar via WhatsApp
                </span>
              </Button>
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

// --- Footer Component ---
const Footer = () => {
  return (
    <footer className="bg-brand-900 text-brand-100 py-16 border-t border-brand-800">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h4 className="font-serif text-2xl text-white mb-4">{OWNER.name}</h4>
            <p className="text-brand-300 text-sm leading-relaxed mb-4">
              Psicologia Clínica com base em evidências. Dedicação, ética e acolhimento para sua jornada de autoconhecimento.
            </p>
            <p className="text-brand-400 text-sm font-semibold">{OWNER.crp}</p>
          </div>
          
          <div>
            <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Links Rápidos</h5>
            <ul className="space-y-2 text-sm text-brand-300">
              {NAV_ITEMS.map(item => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-white transition-colors">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
             <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Aviso Legal</h5>
             <div className="text-xs text-brand-400 space-y-3 leading-relaxed">
                <p>
                  <strong>Importante:</strong> Este site não oferece tratamento para situações de emergência. Em caso de crise suicida ou surto psicótico, procure o hospital mais próximo ou ligue para o CVV (188) ou SAMU (192).
                </p>
                <p>
                  Todos os atendimentos seguem rigorosamente o Código de Ética Profissional do Psicólogo. O sigilo é absoluto.
                </p>
             </div>
          </div>
        </div>

        <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-500">
          <p>&copy; {new Date().getFullYear()} {OWNER.name}. Todos os direitos reservados.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
             <a href="#" className="hover:text-brand-300">Política de Privacidade</a>
             <a href="#" className="hover:text-brand-300">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App Component ---
export default function App() {
  return (
    <div className="font-sans text-brand-800 bg-brand-50">
      <Header />
      <main>
        <Hero />
        <About />
        <Approach />
        <Services />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}