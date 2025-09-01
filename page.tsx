import Layout from '@/components/Layout';
import { ArrowRight, CreditCard, Search, Crown, Users, TrendingUp, Star, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm mb-6">
                <span className="mr-2">⚡</span>
                ACESSO PREMIUM
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Sua Central Completa de{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Cartões e Consultas
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8">
                Plataforma all-in-one com cartões premium, consultas detalhadas e o exclusivo serviço de virada de saldo. 
                Tudo com entrega imediata e máxima segurança.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/cadastro"
                  className="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105"
                >
                  <span className="mr-2">🚀</span>
                  COMEÇAR AGORA
                </Link>
                <Link 
                  href="/catalogo"
                  className="inline-flex items-center justify-center border-2 border-white/20 px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-all"
                >
                  <CreditCard className="mr-2" size={20} />
                  Ver Cartões
                  <span className="ml-2 bg-orange-500 text-xs px-2 py-1 rounded-full">8+</span>
                </Link>
              </div>
            </div>
            
            <div className="space-y-6">
              {/* Estatísticas em tempo real */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-green-400 text-sm">📊 Estatísticas em tempo real</span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">3.5K+</div>
                    <div className="text-sm text-gray-300">Cartões</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">98.7%</div>
                    <div className="text-sm text-gray-300">Aprovação</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">15K+</div>
                    <div className="text-sm text-gray-300">Usuários</div>
                  </div>
                </div>
                <div className="mt-4 text-sm text-gray-300 flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  178 usuários ativos agora
                </div>
              </div>
              
              {/* Estoque de Cartões */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm">Estoque de Cartões</span>
                  <span className="text-sm font-semibold">78% disponível</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                  <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full" style={{width: '78%'}}></div>
                </div>
                <div className="flex gap-2">
                  <span className="bg-green-500 text-xs px-2 py-1 rounded-full">FULL</span>
                  <span className="bg-blue-500 text-xs px-2 py-1 rounded-full">CONSULTÁVEL</span>
                  <span className="bg-orange-500 text-xs px-2 py-1 rounded-full">NEW</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm mb-4">
              NOSSOS SERVIÇOS
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Serviços Premium Exclusivos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos uma gama completa de soluções para todos os perfis de clientes, 
              desde cartões básicos até serviços avançados de virada de saldo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Cartões Premium */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <CreditCard className="text-blue-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Cartões Premium</h3>
              <p className="text-gray-600 mb-6">
                Cartões de diversos tipos e bandeiras com entrega imediata após pagamento.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Cartões básicos, full e consultáveis
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Diversas bandeiras disponíveis
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Entrega automatizada após pagamento
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Saldo verificado e garantido
                </li>
              </ul>
              <Link 
                href="/catalogo"
                className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Ver Cartões
                <span className="ml-2 bg-blue-500 text-xs px-2 py-1 rounded-full">1</span>
              </Link>
            </div>

            {/* Consultas Detalhadas */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Search className="text-purple-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Consultas Detalhadas</h3>
              <p className="text-gray-600 mb-6">
                Sistema completo de consultas de cartões e dados, com resultados em tempo real.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Identificação de BINs automática
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Verificação de saldos e limites
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Relatórios detalhados
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Consultas ilimitadas com planos premium
                </li>
              </ul>
              <Link 
                href="/consultas"
                className="inline-flex items-center bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Fazer Consulta
                <span className="ml-2 bg-purple-500 text-xs px-2 py-1 rounded-full">2</span>
              </Link>
            </div>

            {/* Método Elite */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow relative">
              <div className="absolute top-4 right-4">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                  VIP
                </span>
              </div>
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Crown className="text-yellow-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Método Elite</h3>
              <p className="text-gray-600 mb-6">
                Sistema exclusivo de virada de saldo com alta taxa de conversão e aprovação.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  98% de taxa de aprovação
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Receba PIX em até 15 minutos
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Alta taxa de conversão (85%)
                </li>
                <li className="flex items-center text-gray-700">
                  <CheckCircle className="text-green-500 mr-3" size={20} />
                  Suporte VIP personalizado
                </li>
              </ul>
              <Link 
                href="/metodo-elite"
                className="inline-flex items-center bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-6 py-3 rounded-lg hover:from-yellow-600 hover:to-orange-700 transition-all"
              >
                Conhecer Método
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm mb-4">
              PROCESSO SIMPLIFICADO
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Como Funciona</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Um processo simples e rápido para você começar a utilizar todos os nossos serviços em poucos minutos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                title: 'Crie sua conta',
                description: 'Cadastre-se gratuitamente em nossa plataforma com seus dados básicos.',
                icon: Users
              },
              {
                step: 2,
                title: 'Adicione saldo',
                description: 'Adicione saldo à sua conta através de pagamento PIX com confirmação instantânea.',
                icon: CreditCard
              },
              {
                step: 3,
                title: 'Escolha serviços',
                description: 'Navegue pelo catálogo e escolha os cartões ou serviços que deseja adquirir.',
                icon: Search
              },
              {
                step: 4,
                title: 'Receba instantaneamente',
                description: 'Acesse os dados imediatamente após a confirmação da compra sem esperas.',
                icon: CheckCircle
              }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                  <item.icon className="text-blue-600" size={32} />
                  <div className="absolute -top-2 -right-2 bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programa de Afiliados */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm mb-6">
                <span className="mr-2">🆕</span>
                NOVO
              </div>
              
              <h2 className="text-4xl font-bold mb-6">
                Programa de Afiliados CCPIX
              </h2>
              
              <p className="text-xl text-gray-300 mb-8">
                Transforme suas indicações em renda passiva. Nosso programa de afiliados oferece comissões generosas 
                e um sistema de níveis com benefícios exclusivos.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <TrendingUp className="text-green-400 mr-3" size={24} />
                  <span>Comissões de até 30%</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="text-green-400 mr-3" size={24} />
                  <span>Saques rápidos via PIX</span>
                </div>
                <div className="flex items-center">
                  <Star className="text-green-400 mr-3" size={24} />
                  <span>Painel de estatísticas em tempo real</span>
                </div>
              </div>

              <Link 
                href="/afiliados"
                className="inline-flex items-center bg-gradient-to-r from-green-500 to-blue-600 px-8 py-4 rounded-lg font-semibold hover:from-green-600 hover:to-blue-700 transition-all"
              >
                <Users className="mr-2" size={20} />
                Seja um Afiliado
                <span className="ml-2 bg-green-500 text-xs px-2 py-1 rounded-full">1</span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-blue-400 mb-2">587</div>
                <div className="text-sm text-gray-300">Afiliados</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-green-400 mb-2">R$157k</div>
                <div className="text-sm text-gray-300">Comissões</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">30%</div>
                <div className="text-sm text-gray-300">Máxima</div>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">1.2k</div>
                <div className="text-sm text-gray-300">Saques</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-yellow-100 text-yellow-600 px-4 py-2 rounded-full text-sm mb-4">
              DEPOIMENTOS
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Confira a opinião de quem já utilizou nossos serviços e aprovou nossa qualidade.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <div className="flex items-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-current" size={24} />
              ))}
            </div>
            <blockquote className="text-xl text-gray-700 mb-6 italic">
              "Nunca vi um sistema tão completo e fácil de usar. As consultas são rápidas e precisas, 
              e o suporte é extremamente eficiente. Recomendo a todos os profissionais da área."
            </blockquote>
            <div className="flex items-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold mr-4">
                ML
              </div>
              <div>
                <div className="font-semibold text-gray-900">Marcos L.</div>
                <div className="text-gray-600">Cliente desde 2023</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Pronto para começar?</h2>
          <p className="text-xl mb-8">
            Junte-se a milhares de clientes satisfeitos e comece a usar a plataforma mais completa 
            de serviços premium do mercado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/cadastro"
              className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Users className="mr-2" size={20} />
              Criar Conta
              <span className="ml-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">1</span>
            </Link>
            <Link 
              href="/login"
              className="inline-flex items-center justify-center border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Fazer Login
              <span className="ml-2 bg-white/20 text-xs px-2 py-1 rounded-full">2</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
