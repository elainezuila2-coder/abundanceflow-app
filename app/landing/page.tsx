'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, Check, Star, DollarSign, TrendingUp, Heart, Sparkles, Users, Clock, Shield } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 dark:from-gray-900 dark:via-amber-900/20 dark:to-green-900/20">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 relative">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="50%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
                <path 
                  d="M20 4 C12 8, 8 12, 12 20 C16 28, 20 32, 28 28 C36 24, 32 16, 28 12 C24 8, 20 4, 20 4"
                  fill="url(#logoGradient)"
                  stroke="none"
                />
                <circle cx="12" cy="16" r="1.5" fill="#F59E0B" opacity="0.8">
                  <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="28" cy="20" r="1.5" fill="#10B981" opacity="0.8">
                  <animate attributeName="opacity" values="0.4;1;0.4" dur="2.5s" repeatCount="indefinite"/>
                </circle>
                <circle cx="20" cy="28" r="1.5" fill="#059669" opacity="0.8">
                  <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite"/>
                </circle>
              </svg>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-green-600 bg-clip-text text-transparent">
              Fluxo de Abundância
            </span>
          </div>
          
          <Button className="bg-gradient-to-r from-amber-500 to-green-500 hover:from-amber-600 hover:to-green-600 text-white">
            Começar Agora
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-6 bg-gradient-to-r from-amber-100 to-green-100 text-amber-800 dark:from-amber-900 dark:to-green-900 dark:text-amber-200">
            🌟 Método 50/30/20 + Lei da Atração
          </Badge>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-600 via-orange-600 to-green-600 bg-clip-text text-transparent">
            Transforme Sua Relação com o Dinheiro
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Pare de &quot;atrair prosperidade&quot; sem prática real. Nosso planner une <strong>Lei da Atração</strong> com 
            <strong> estratégia financeira comprovada</strong> para resultados reais.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="bg-gradient-to-r from-amber-500 to-green-500 hover:from-amber-600 hover:to-green-600 text-white px-8 py-4 text-lg">
              <Sparkles className="w-5 h-5 mr-2" />
              Começar Minha Transformação
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <p className="text-sm text-gray-600 dark:text-gray-400">
              ✨ Sem truques, sem ilusão - apenas abundância real
            </p>
          </div>
          
          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-2" />
              +1.247 pessoas transformadas
            </div>
            <div className="flex items-center">
              <Star className="w-4 h-4 mr-2 text-yellow-500" />
              4.9/5 estrelas
            </div>
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Garantia de 30 dias
            </div>
          </div>
        </div>
      </section>

      {/* Problema Section */}
      <section className="py-16 px-4 bg-white/50 dark:bg-gray-800/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              Você Já Tentou &quot;Atrair Prosperidade&quot; Mas...
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-6 border-red-200 dark:border-red-900">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Continua Endividado</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Visualiza, afirma, manifesta... mas as contas continuam no vermelho e a ansiedade só cresce.
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-6 border-orange-200 dark:border-orange-900">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Sente Culpa & Frustração</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  &quot;Por que não consigo manifestar abundância? Deve ser minha vibração baixa...&quot; A culpa destrói sua autoestima.
                </p>
              </CardContent>
            </Card>
            
            <Card className="p-6 border-yellow-200 dark:border-yellow-900">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Perde Tempo Preciosa</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Anos tentando &quot;elevar a frequência&quot; sem ação prática. Enquanto isso, as oportunidades passam.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solução */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6">
            A Solução: Lei da Atração + Pé no Chão
          </h2>
          
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-12 max-w-3xl mx-auto">
            Nosso método revolucionário combina a <strong>espiritualidade da Lei da Atração</strong> com 
            a <strong>estratégia financeira comprovada 50/30/20</strong> para criar abundância real.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Método 50/30/20 Automatizado</h4>
                  <p className="text-gray-600 dark:text-gray-400">50% essenciais, 30% prazeres, 20% balde da abundância. O app calcula tudo automaticamente.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Micro-rituais LoA Diários</h4>
                  <p className="text-gray-600 dark:text-gray-400">Ações práticas de abundância: guardar R$ 5, anotar gratidão financeira, pedir desconto.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-r from-amber-500 to-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Visual &quot;Copo Enchendo&quot;</h4>
                  <p className="text-gray-600 dark:text-gray-400">Acompanhe sua abundância crescendo visualmente. Celebre cada centavo conquistado!</p>
                </div>
              </div>
            </div>
            
            {/* Mock da interface */}
            <div className="bg-gray-900 rounded-3xl p-6 shadow-2xl">
              <div className="bg-gradient-to-br from-amber-50 to-green-50 rounded-2xl p-6 space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-800">Seus Baldes da Prosperidade</h3>
                </div>
                
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gradient-to-b from-amber-100 to-amber-200 p-3 rounded-lg text-center">
                    <div className="text-xs text-amber-800 mb-1">Essenciais</div>
                    <div className="font-bold text-amber-800">R$ 2.500</div>
                    <div className="text-xs text-amber-600">50%</div>
                  </div>
                  
                  <div className="bg-gradient-to-b from-purple-100 to-purple-200 p-3 rounded-lg text-center">
                    <div className="text-xs text-purple-800 mb-1">Prazeres</div>
                    <div className="font-bold text-purple-800">R$ 1.500</div>
                    <div className="text-xs text-purple-600">30%</div>
                  </div>
                  
                  <div className="bg-gradient-to-b from-green-100 to-green-200 p-3 rounded-lg text-center">
                    <div className="text-xs text-green-800 mb-1">Abundância</div>
                    <div className="font-bold text-green-800">R$ 1.000</div>
                    <div className="text-xs text-green-600">20%</div>
                  </div>
                </div>
                
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-700 mb-2">💫 Micro-ação de hoje:</div>
                  <div className="text-xs bg-gradient-to-r from-amber-50 to-green-50 p-2 rounded">
                    &quot;Anote 3 gratidões financeiras no seu celular&quot;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-16 px-4 bg-gradient-to-r from-amber-50 to-green-50 dark:from-amber-900/20 dark:to-green-900/20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              O Que Você Vai Conquistar
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Sai do Vermelho",
                description: "Em 30 dias você terá controle total das suas finanças e um plano claro para crescer.",
                color: "text-green-600"
              },
              {
                icon: Heart,
                title: "Autoestima Elevada", 
                description: "Pare de se culpar. Cada pequena vitória reconstrói sua confiança e autoestima.",
                color: "text-pink-600"
              },
              {
                icon: Sparkles,
                title: "Abundância Tangível",
                description: "Veja seu 'copo da abundância' encher todo mês. Prosperidade que você pode tocar!",
                color: "text-amber-600"
              },
              {
                icon: Shield,
                title: "Paz Mental",
                description: "Durma tranquilo sabendo que tem reserva de emergência e está no controle.",
                color: "text-blue-600"
              }
            ].map((benefit, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 bg-gray-100 dark:bg-gray-800`}>
                    <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
                  </div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              Histórias de Transformação Real
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Marina Silva",
                role: "Terapeuta Holística",
                content: "Em 2 meses saí de R$ 3.000 de dívida e hoje tenho R$ 1.200 de reserva. O método funciona porque une espiritualidade COM ação prática!",
                stars: 5
              },
              {
                name: "Carlos Mendes", 
                role: "Coach de Vida",
                content: "Finalmente um app que fala a minha linguagem! As micro-ações LoA mudaram minha relação com dinheiro. Recomendo para todos os meus clientes.",
                stars: 5
              },
              {
                name: "Ana Beatriz",
                role: "Consultora em Feng Shui", 
                content: "Deixei de me culpar por 'não conseguir manifestar'. Agora manifesto R$ 500-800 extras todo mês seguindo o método 50/30/20!",
                stars: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <div className="flex text-yellow-500 mb-4">
                    {[...Array(testimonial.stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-gray-200">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Preço e CTA Principal */}
      <section className="py-16 px-4 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 dark:from-amber-900/30 dark:via-orange-900/30 dark:to-yellow-900/30">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              Transforme Sua Vida Financeira Hoje
            </h2>
            
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl mb-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 line-through">De R$ 197/mês</div>
                    <div className="text-4xl font-bold text-amber-600 mb-2">R$ 97<span className="text-lg">/mês</span></div>
                    <div className="text-sm text-green-600 font-semibold">📈 51% OFF - Oferta Limitada</div>
                  </div>
                  
                  <div className="space-y-3 text-left">
                    <div className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">Método 50/30/20 automatizado</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">Micro-rituais LoA personalizados</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">Visual "copo da abundância"</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">Alertas motivacionais diários</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">Suporte via WhatsApp</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">Garantia incondicional 30 dias</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <Button size="lg" className="w-full bg-gradient-to-r from-amber-500 to-green-500 hover:from-amber-600 hover:to-green-600 text-white py-4 text-lg">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Começar Minha Transformação
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    ✨ Acesso imediato • Sem compromisso • Cancele quando quiser
                  </p>
                  
                  <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg">
                    <div className="text-sm text-green-800 dark:text-green-200 font-semibold mb-2">🔒 Garantia Total de 30 Dias</div>
                    <div className="text-xs text-green-700 dark:text-green-300">
                      Se não sair do vermelho ou não sentir mais confiança com seu dinheiro, devolvemos 100% do seu investimento.
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Mais de <strong>1.200 pessoas</strong> já transformaram suas finanças. 
              Você será a próxima? 🌟
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white dark:bg-gray-900">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              Perguntas Frequentes
            </h2>
          </div>
          
          <div className="space-y-6">
            {[
              {
                q: "Não acredito em Lei da Atração. O app funciona mesmo assim?",
                a: "Sim! O método 50/30/20 é cientificamente comprovado. A linguagem LoA apenas torna o processo mais motivante e positivo."
              },
              {
                q: "Quanto tempo leva para ver resultados?", 
                a: "A maioria das pessoas sente mais controle em 7-14 dias. Em 30 dias, você já terá uma reserva crescendo e estará no azul."
              },
              {
                q: "E se eu ganhar muito pouco? O método funciona?",
                a: "Funciona com qualquer renda! Já tivemos transformações incríveis com pessoas ganhando desde R$ 800 até R$ 15.000."
              },
              {
                q: "Posso cancelar quando quiser?",
                a: "Claro! Sem fidelidade, sem multa. E ainda tem 30 dias de garantia total para testar sem risco."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">{faq.q}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-4 bg-gradient-to-br from-amber-600 to-green-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Sua Abundância Está a Um Clique de Distância
          </h2>
          
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Pare de tentar "atrair" sem estratégia. Junte-se às mais de 1.200 pessoas 
            que já transformaram suas vidas financeiras com nosso método único.
          </p>
          
          <Button size="lg" className="bg-white text-amber-600 hover:bg-gray-100 px-8 py-4 text-lg mb-6">
            <Sparkles className="w-5 h-5 mr-2" />
            Sim, Quero Transformar Minha Vida
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          
          <p className="text-sm opacity-80">
            ✨ Oferta válida apenas hoje • Última chance • Vagas limitadas
          </p>
        </div>
      </section>

      {/* Footer simples */}
      <footer className="py-8 px-4 bg-gray-900 text-gray-400 text-center">
        <div className="container mx-auto">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <defs>
                  <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                </defs>
                <path 
                  d="M20 4 C12 8, 8 12, 12 20 C16 28, 20 32, 28 28 C36 24, 32 16, 28 12 C24 8, 20 4, 20 4"
                  fill="url(#footerGradient)"
                />
              </svg>
            </div>
            <span className="text-lg font-semibold text-white">Fluxo de Abundância</span>
          </div>
          <p className="text-sm">
            © 2024 Fluxo de Abundância. Transformando vidas através da abundância consciente.
          </p>
        </div>
      </footer>
    </div>
  )
}