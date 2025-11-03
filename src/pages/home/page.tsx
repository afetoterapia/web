
import { useState } from 'react';

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(0);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    idade_crianca: '',
    mensagem: ''
  });

  const services = [
    {
      title: 'Avaliação Inicial',
      description: 'Avaliação completa das habilidades motoras, cognitivas e sensoriais da criança',
      icon: 'ri-search-line'
    },
    {
      title: 'Terapia Individual',
      description: 'Sessões personalizadas focadas nas necessidades específicas de cada criança',
      icon: 'ri-user-heart-line'
    },
    {
      title: 'Integração Sensorial de Ayres',
      description: 'Técnicas especializadas para melhorar o processamento sensorial',
      icon: 'ri-brain-line'
    },
    {
      title: 'Atividades de Vida Diária',
      description: 'Desenvolvimento de autonomia e independência nas atividades cotidianas',
      icon: 'ri-home-heart-line'
    }
  ];

  const testimonials = [
    {
      name: 'Maria Silva',
      text: 'A Clínica Afeto transformou a vida do meu filho. Hoje ele é muito mais independente e confiante.',
      rating: 5
    },
    {
      name: 'João Santos',
      text: 'Profissionais extremamente qualificados e um ambiente acolhedor. Recomendo de coração.',
      rating: 5
    },
    {
      name: 'Ana Costa',
      text: 'O progresso da minha filha tem sido incrível. Muito obrigada por todo o carinho e dedicação.',
      rating: 5
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.nome || !formData.email || !formData.telefone) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d42cdvumj2r470qad0pg', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        setFormData({
          nome: '',
          email: '',
          telefone: '',
          idade_crianca: '',
          mensagem: ''
        });
      } else {
        alert('Erro ao enviar mensagem. Tente novamente.');
      }
    } catch (error) {
      alert('Erro ao enviar mensagem. Tente novamente.');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center">
                <i className="ri-heart-line text-white text-xl"></i>
              </div>
              <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: '"Pacifico", serif' }}>
                Clínica Afeto
              </h1>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">Início</a>
              <a href="#sobre" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">Sobre</a>
              <a href="#servicos" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">Serviços</a>
              <a href="#depoimentos" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">Depoimentos</a>
              <a href="#contato" className="bg-teal-600 text-white px-6 py-2 rounded-full hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap">
                Agendar Consulta
              </a>
            </nav>

            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-2xl text-gray-700`}></i>
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-100">
              <nav className="flex flex-col space-y-4 pt-4">
                <a href="#inicio" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">Início</a>
                <a href="#sobre" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">Sobre</a>
                <a href="#servicos" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">Serviços</a>
                <a href="#depoimentos" className="text-gray-700 hover:text-teal-600 transition-colors cursor-pointer">Depoimentos</a>
                <a href="#contato" className="bg-teal-600 text-white px-6 py-2 rounded-full hover:bg-teal-700 transition-colors cursor-pointer text-center whitespace-nowrap">
                  Agendar Consulta
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center bg-gradient-to-br from-teal-50 to-blue-50" 
               style={{
                 backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20pediatric%20therapy%20clinic%20with%20children%20playing%20and%20learning%2C%20bright%20colorful%20environment%20with%20therapeutic%20toys%20and%20equipment%2C%20professional%20therapists%20working%20with%20autistic%20children%2C%20warm%20welcoming%20atmosphere%2C%20natural%20lighting%2C%20contemporary%20healthcare%20facility%20design%2C%20soft%20pastel%20colors%2C%20educational%20materials%20and%20sensory%20tools%20visible&width=1920&height=1080&seq=hero-clinica-afeto&orientation=landscape')`,
                 backgroundSize: 'cover',
                 backgroundPosition: 'center'
               }}>
        <div className="absolute inset-0 bg-white/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
              Cuidado especializado para crianças 
              <span className="text-teal-600"> autistas</span> e 
              <span className="text-teal-600"> neurodivergentes</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Na Clínica Afeto, oferecemos terapia ocupacional personalizada para promover o desenvolvimento, 
              autonomia e qualidade de vida das crianças e suas famílias.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contato" className="bg-teal-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-teal-700 transition-colors cursor-pointer text-center whitespace-nowrap">
                Agendar Avaliação
              </a>
              <a href="#sobre" className="border-2 border-teal-600 text-teal-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-teal-600 hover:text-white transition-colors cursor-pointer text-center whitespace-nowrap">
                Saiba Mais
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold text-gray-800 mb-6">
                Sobre a <span className="text-teal-600">Clínica Afeto</span>
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                Somos uma clínica especializada em terapia ocupacional para crianças autistas e com outras 
                neurodivergências. Nossa missão é proporcionar um ambiente acolhedor e terapêutico onde cada 
                criança possa desenvolver suas habilidades e alcançar seu máximo potencial.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-1">
                    <i className="ri-check-line text-teal-600 text-sm"></i>
                  </div>
                  <p className="text-gray-700">Equipe especializada em transtorno do espectro autista</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-1">
                    <i className="ri-check-line text-teal-600 text-sm"></i>
                  </div>
                  <p className="text-gray-700">Abordagens baseadas em evidências científicas</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-1">
                    <i className="ri-check-line text-teal-600 text-sm"></i>
                  </div>
                  <p className="text-gray-700">Atendimento personalizado e humanizado</p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center mt-1">
                    <i className="ri-check-line text-teal-600 text-sm"></i>
                  </div>
                  <p className="text-gray-700">Suporte integral às famílias</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20occupational%20therapist%20working%20with%20autistic%20child%20in%20modern%20therapy%20room%2C%20colorful%20therapeutic%20toys%20and%20sensory%20equipment%2C%20warm%20caring%20interaction%2C%20bright%20natural%20lighting%2C%20contemporary%20healthcare%20setting%2C%20educational%20materials%20and%20developmental%20tools%2C%20peaceful%20healing%20environment&width=600&height=400&seq=sobre-clinica&orientation=landscape"
                alt="Terapia ocupacional para crianças autistas na Clínica Afeto"
                className="rounded-lg shadow-lg object-cover w-full h-96"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              Nossos <span className="text-teal-600">Serviços</span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferecemos uma gama completa de serviços especializados em terapia ocupacional 
              para atender às necessidades únicas de cada criança.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`bg-white p-6 rounded-lg shadow-lg cursor-pointer transition-all duration-300 ${
                  selectedService === index ? 'ring-2 ring-teal-500 transform scale-105' : 'hover:shadow-xl'
                }`}
                onClick={() => setSelectedService(index)}
              >
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <i className={`${service.icon} text-teal-600 text-xl`}></i>
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h4>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h4 className="text-2xl font-bold text-gray-800 mb-4">
                  {services[selectedService].title}
                </h4>
                <p className="text-gray-600 mb-6">
                  {services[selectedService].description}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <i className="ri-time-line text-teal-600"></i>
                    <span className="text-gray-700">Sessões de 45 minutos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-user-line text-teal-600"></i>
                    <span className="text-gray-700">Atendimento individualizado</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="ri-heart-line text-teal-600"></i>
                    <span className="text-gray-700">Abordagem humanizada</span>
                  </div>
                </div>
              </div>
              <div>
                <img 
                  src="https://readdy.ai/api/search-image?query=Occupational%20therapy%20session%20with%20autistic%20child%20using%20sensory%20integration%20techniques%2C%20colorful%20therapeutic%20equipment%20and%20toys%2C%20professional%20therapist%20guiding%20child%20development%2C%20modern%20clinic%20environment%2C%20educational%20materials%20and%20developmental%20tools%2C%20warm%20caring%20atmosphere&width=500&height=400&seq=servico-detalhes&orientation=landscape"
                  alt="Serviços de terapia ocupacional"
                  className="rounded-lg shadow-md object-cover w-full h-64"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              O que dizem as <span className="text-teal-600">famílias</span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Veja os depoimentos de famílias que confiaram no nosso trabalho e 
              viram o progresso de seus filhos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400 text-lg"></i>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center mr-3">
                    <i className="ri-user-line text-teal-600"></i>
                  </div>
                  <span className="font-semibold text-gray-800">{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 bg-teal-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-800 mb-4">
              Entre em <span className="text-teal-600">Contato</span>
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Agende uma avaliação e descubra como podemos ajudar seu filho 
              a desenvolver suas habilidades e alcançar seu potencial.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-2xl font-bold text-gray-800 mb-6">Informações de Contato</h4>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <i className="ri-phone-line text-teal-600 text-xl"></i>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Telefone</h5>
                    <p className="text-gray-600">(11) 94580-6319</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <i className="ri-mail-line text-teal-600 text-xl"></i>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">E-mail</h5>
                    <p className="text-gray-600">contato@afetoterapia.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                    <i className="ri-time-line text-teal-600 text-xl"></i>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-800">Horário de Funcionamento</h5>
                    <p className="text-gray-600">Segunda a Sexta: 8h às 18h</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h4 className="text-2xl font-bold text-gray-800 mb-6">Agende sua Consulta</h4>
              <form onSubmit={handleSubmit} data-readdy-form id="contato-clinica-afeto">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      id="telefone"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                  <div>
                    <label htmlFor="idade_crianca" className="block text-sm font-medium text-gray-700 mb-2">
                      Idade da Criança
                    </label>
                    <input
                      type="text"
                      id="idade_crianca"
                      name="idade_crianca"
                      value={formData.idade_crianca}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                      placeholder="Ex: 5 anos"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleInputChange}
                    rows={4}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm resize-none"
                    placeholder="Conte-nos um pouco sobre as necessidades da criança..."
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">{formData.mensagem.length}/500 caracteres</p>
                </div>
                <button
                  type="submit"
                  className="w-full bg-teal-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                  <i className="ri-heart-line text-white"></i>
                </div>
                <h5 className="text-xl font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
                  Clínica Afeto
                </h5>
              </div>
              <p className="text-gray-300 mb-4">
                Cuidado especializado e humanizado para crianças autistas e neurodivergentes.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors cursor-pointer">
                  <i className="ri-facebook-fill"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors cursor-pointer">
                  <i className="ri-instagram-line"></i>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors cursor-pointer">
                  <i className="ri-whatsapp-line"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h6 className="text-lg font-semibold mb-4">Serviços</h6>
              <ul className="space-y-2">
                <li><a href="#servicos" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Avaliação Inicial</a></li>
                <li><a href="#servicos" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Terapia Individual</a></li>
                <li><a href="#servicos" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Integração Sensorial de Ayres</a></li>
                <li><a href="#servicos" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Atividades de Vida Diária</a></li>
              </ul>
            </div>
            
            <div>
              <h6 className="text-lg font-semibold mb-4">Links Úteis</h6>
              <ul className="space-y-2">
                <li><a href="#sobre" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Sobre Nós</a></li>
                <li><a href="#depoimentos" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Depoimentos</a></li>
                <li><a href="#contato" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Contato</a></li>
                <li><a href="#" className="text-gray-300 hover:text-teal-400 transition-colors cursor-pointer">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h6 className="text-lg font-semibold mb-4">Contato</h6>
              <div className="space-y-2 text-gray-300">
                <p><i className="ri-phone-line mr-2"></i>(11) 94580-6319</p>
                <p><i className="ri-mail-line mr-2"></i>contato@afetoterapia.com</p>
                <p><i className="ri-time-line mr-2"></i>Seg-Sex: 8h-18h</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-300">
              © 2025 Clínica Afeto. Todos os direitos reservados. | 
              <a href="https://readdy.ai/?origin=logo" className="text-teal-400 hover:text-teal-300 ml-1 cursor-pointer">
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
