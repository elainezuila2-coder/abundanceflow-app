'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  BookOpen,
  Lightbulb,
  Music,
  Download,
  Play,
  Star,
  Heart,
  Zap,
  Target,
  Sparkles,
  ArrowRight,
  ExternalLink,
  CheckCircle
} from 'lucide-react';

interface BonusItem {
  id: string;
  titulo: string;
  descricao: string;
  icone: React.ComponentType<{ className?: string }>;
  tipo: 'ebook' | 'conteudo' | 'playlist';
  unlocked: boolean;
  downloadUrl?: string;
  spotifyUrl?: string;
  youtubeUrl?: string;
  beneficio: string;
}

interface Afirmacao {
  id: string;
  texto: string;
  categoria: string;
}

export default function BonusPage() {
  const [selectedBonus, setSelectedBonus] = useState<string | null>(null);
  const [afirmacaoAtual, setAfirmacaoAtual] = useState(0);

  // Afirmações do mini e-book (21 afirmações)
  const afirmacoesEbook: Afirmacao[] = [
    { id: '1', texto: 'Eu atraio abundância com naturalidade e alegria em minha vida.', categoria: 'Prosperidade Básica' },
    { id: '2', texto: 'Cada real que entra em minha vida multiplica-se abundantemente.', categoria: 'Prosperidade Básica' },
    { id: '3', texto: 'Eu sou grato(a) por cada oportunidade financeira que se manifesta.', categoria: 'Gratidão Financeira' },
    { id: '4', texto: 'Eu tomo decisões financeiras inteligentes que geram prosperidade.', categoria: 'Ação Consciente' },
    { id: '5', texto: 'Minha energia de abundância atrai mais prosperidade todos os dias.', categoria: 'Manifestação' },
    { id: '6', texto: 'Eu celebro cada pequena vitória financeira com gratidão profunda.', categoria: 'Gratidão Financeira' },
    { id: '7', texto: 'Eu administro com alegria cada valor que entra na minha vida.', categoria: 'Gestão Alegre' },
    { id: '8', texto: 'Meus investimentos crescem harmoniosamente com minha energia positiva.', categoria: 'Investimentos' },
    { id: '9', texto: 'Eu sou um ímã poderoso para oportunidades de prosperidade.', categoria: 'Atração Magnética' },
    { id: '10', texto: 'Cada despesa que faço retorna multiplicada em bênçãos.', categoria: 'Abundância Circular' },
    { id: '11', texto: 'Eu vivo com abundância em todas as áreas da minha vida.', categoria: 'Vida Abundante' },
    { id: '12', texto: 'Minhas crenças positivas criam realidade financeira próspera.', categoria: 'Crenças Positivas' },
    { id: '13', texto: 'Eu mereço e recebo prosperidade infinita em minha jornada.', categoria: 'Merecimento' },
    { id: '14', texto: 'Minha mente está alinhada com a frequência da abundância.', categoria: 'Alinhamento Mental' },
    { id: '15', texto: 'Eu sou financeiramente livre e ajudo outros a serem também.', categoria: 'Liberdade Financeira' },
    { id: '16', texto: 'Cada pensamento próspero manifesta-se em realidade tangível.', categoria: 'Manifestação Consciente' },
    { id: '17', texto: 'Eu escolho abundância em cada decisão que tomo.', categoria: 'Escolhas Prósperas' },
    { id: '18', texto: 'Minha energia financeira flui livremente e abundantemente.', categoria: 'Fluxo Energético' },
    { id: '19', texto: 'Eu sou grato(a) pelo dinheiro que tenho e pelo que está vindo.', categoria: 'Gratidão Presente' },
    { id: '20', texto: 'Minha prosperidade beneficia a todos ao meu redor.', categoria: 'Abundância Compartilhada' },
    { id: '21', texto: 'Eu vivo em harmonia perfeita com a lei da prosperidade universal.', categoria: 'Harmonia Universal' }
  ];

  // Conteúdo educativo sobre crenças
  const conteudoEducativo = [
    {
      titulo: 'O Mito "Dinheiro é Sujo"',
      descricao: 'Como essa crença inconsciente bloqueia sua prosperidade e como reprogramá-la.',
      pontos: [
        'Origem histórica dessa crença no puritanismo',
        'Como ela cria culpa inconsciente nas decisões financeiras',
        'Exercícios práticos para liberar essa crença limitante'
      ]
    },
    {
      titulo: 'Espiritualidade vs Prosperidade',
      descricao: 'Por que muitas pessoas espiritualizadas têm dificuldades financeiras.',
      pontos: [
        'O equívoco de que "espiritual = pobre"',
        'Como alinhar prosperidade material com crescimento espiritual',
        'Exemplos de mestres espirituais prósperos'
      ]
    },
    {
      titulo: 'A Traição das "Vítimas Financeiras"',
      descricao: 'Como o papel de vítima mantém você na escassez.',
      pontos: [
        'Sinais de que você está no modo "vítima financeira"',
        'Como assumir responsabilidade pela sua prosperidade',
        'Passos práticos para sair do ciclo de vitimização'
      ]
    }
  ];

  // Playlist de prosperidade
  const playlistMusicas = [
    {
      titulo: 'Om (528Hz) - Frequência da Cura',
      artista: 'Frequências Sagradas',
      duracao: '15:30',
      frequencia: '528Hz',
      beneficio: 'Cura celular e regeneração',
      spotifyUrl: '#',
      youtubeUrl: '#'
    },
    {
      titulo: 'Abundância Cósmica',
      artista: 'Música para Manifestação',
      duracao: '12:45',
      frequencia: '639Hz',
      beneficio: 'Harmoniza relacionamentos e conexões',
      spotifyUrl: '#',
      youtubeUrl: '#'
    },
    {
      titulo: 'Fluxo da Prosperidade',
      artista: 'Frequências de Abundância',
      duracao: '18:20',
      frequencia: '528Hz + 639Hz',
      beneficio: 'Atrai prosperidade e harmonia',
      spotifyUrl: '#',
      youtubeUrl: '#'
    },
    {
      titulo: 'Meditação da Manifestação',
      artista: 'Centro de Energia',
      duracao: '22:10',
      frequencia: '432Hz',
      beneficio: 'Alinha intenções com o universo',
      spotifyUrl: '#',
      youtubeUrl: '#'
    },
    {
      titulo: 'Riqueza Interior',
      artista: 'Abundância Sonora',
      duracao: '16:55',
      frequencia: '528Hz',
      beneficio: 'Ativa o centro da prosperidade',
      spotifyUrl: '#',
      youtubeUrl: '#'
    }
  ];

  const bonusItems: BonusItem[] = [
    {
      id: 'ebook',
      titulo: 'Mini E-book: 21 Afirmações de Prosperidade',
      descricao: 'Afirmações comportamentais que reprogramam suas crenças financeiras inconscientes.',
      icone: BookOpen,
      tipo: 'ebook',
      unlocked: true,
      beneficio: 'Reprogramação mental automática através de frases que geram ação real.'
    },
    {
      id: 'conteudo',
      titulo: 'Conteúdo Educativo Exclusivo',
      descricao: 'Desmistifique crenças limitantes sobre dinheiro e espiritualidade.',
      icone: Lightbulb,
      tipo: 'conteudo',
      unlocked: true,
      beneficio: 'Transformação mental imediata com conhecimento prático e aplicável.'
    },
    {
      id: 'playlist',
      titulo: 'Playlist "Frequência da Prosperidade"',
      descricao: '20 faixas com frequências 528Hz, 639Hz e sons calmantes para manifestação.',
      icone: Music,
      tipo: 'playlist',
      unlocked: true,
      spotifyUrl: '#',
      youtubeUrl: '#',
      beneficio: 'Cria ritual de uso: escute enquanto organiza finanças para potencializar manifestação.'
    }
  ];

  const renderBonusContent = () => {
    switch (selectedBonus) {
      case 'ebook':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📖</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                21 Afirmações de Prosperidade
              </h2>
              <p className="text-gray-600 mb-6">
                Afirmações comportamentais que reprogramam suas crenças financeiras
              </p>
            </div>

            {/* Navegação de afirmações */}
            <div className="flex justify-between items-center mb-6">
              <Button
                onClick={() => setAfirmacaoAtual(Math.max(0, afirmacaoAtual - 1))}
                disabled={afirmacaoAtual === 0}
                variant="outline"
              >
                Anterior
              </Button>
              <span className="text-sm text-gray-600">
                {afirmacaoAtual + 1} de {afirmacoesEbook.length}
              </span>
              <Button
                onClick={() => setAfirmacaoAtual(Math.min(afirmacoesEbook.length - 1, afirmacaoAtual + 1))}
                disabled={afirmacaoAtual === afirmacoesEbook.length - 1}
                variant="outline"
              >
                Próxima
              </Button>
            </div>

            {/* Afirmação atual */}
            <Card className="bg-gradient-to-r from-violet-50 to-purple-50 border-violet-200">
              <CardContent className="pt-6 pb-6">
                <div className="text-center">
                  <div className="text-3xl mb-4">✨</div>
                  <p className="text-xl font-medium text-violet-900 mb-4">
                    &quot;{afirmacoesEbook[afirmacaoAtual].texto}&quot;
                  </p>
                  <Badge className="bg-violet-100 text-violet-700">
                    {afirmacoesEbook[afirmacaoAtual].categoria}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Dicas de uso */}
            <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Zap className="w-5 h-5 text-amber-500 mr-2" />
                  Como Usar Essas Afirmações
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Repita 3x pela manhã ao acordar
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Use durante organização financeira
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Repita antes de dormir para programação mental
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Combine com respiração profunda para maior impacto
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Button className="w-full bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700">
              <Download className="w-4 h-4 mr-2" />
              Baixar E-book Completo (PDF)
            </Button>
          </div>
        );

      case 'conteudo':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl mb-4">💡</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Conteúdo Educativo Exclusivo
              </h2>
              <p className="text-gray-600 mb-6">
                Desmistificando crenças que bloqueiam sua prosperidade
              </p>
            </div>

            <div className="space-y-4">
              {conteudoEducativo.map((topico, index) => (
                <Card key={index} className="border-l-4 border-l-emerald-500">
                  <CardHeader>
                    <CardTitle className="text-lg">{topico.titulo}</CardTitle>
                    <p className="text-sm text-gray-600">{topico.descricao}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {topico.pontos.map((ponto, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <ArrowRight className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                          {ponto}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-emerald-50 to-green-50 border-emerald-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-3xl mb-3">🌱</div>
                  <h3 className="font-semibold text-emerald-900 mb-2">
                    Transformação Mental Imediata
                  </h3>
                  <p className="text-sm text-emerald-700 mb-4">
                    Este conteúdo foi desenvolvido para gerar mudança comportamental rápida,
                    combinando psicologia positiva com princípios práticos de finanças conscientes.
                  </p>
                  <Button className="bg-emerald-500 hover:bg-emerald-600">
                    <Download className="w-4 h-4 mr-2" />
                    Baixar Guia Completo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 'playlist':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🎵</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Playlist "Frequência da Prosperidade"
              </h2>
              <p className="text-gray-600 mb-6">
                20 faixas com frequências sagradas para manifestação e abundância
              </p>
            </div>

            {/* Benefícios */}
            <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Sparkles className="w-5 h-5 text-blue-500 mr-2" />
                  Por que essa playlist funciona?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <strong>528Hz:</strong> Frequência da cura e regeneração celular
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <strong>639Hz:</strong> Harmoniza relacionamentos e conexões prósperas
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <strong>432Hz:</strong> Alinha intenções com o fluxo universal
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    Sons calmantes criam estado meditativo ideal para manifestação
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Lista de músicas */}
            <div className="space-y-3">
              {playlistMusicas.map((musica, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{musica.titulo}</h3>
                        <p className="text-sm text-gray-600">{musica.artista}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {musica.frequencia}
                          </Badge>
                          <span className="text-xs text-gray-500">{musica.duracao}</span>
                        </div>
                        <p className="text-xs text-purple-600 mt-1">{musica.beneficio}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline" asChild>
                          <a href={musica.spotifyUrl} target="_blank" rel="noopener noreferrer">
                            <Play className="w-4 h-4" />
                          </a>
                        </Button>
                        <Button size="sm" variant="outline" asChild>
                          <a href={musica.youtubeUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Call to action */}
            <div className="grid grid-cols-1 gap-3">
              <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700">
                <Music className="w-4 h-4 mr-2" />
                Ouvir no Spotify
              </Button>
              <Button variant="outline" className="w-full">
                <Play className="w-4 h-4 mr-2" />
                Ouvir no YouTube
              </Button>
            </div>

            <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl mb-2">🎧</div>
                  <p className="text-sm text-purple-700">
                    <strong>Dica:</strong> Use fones de ouvido e escute enquanto organiza suas finanças.
                    As frequências potencializam sua energia de manifestação!
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🎁</div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                Bônus Exclusivos
              </h1>
              <p className="text-gray-600">
                Conteúdo premium para acelerar sua jornada de abundância
              </p>
            </div>

            <div className="space-y-4">
              {bonusItems.map((bonus) => (
                <Card
                  key={bonus.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    bonus.unlocked ? 'border-l-4 border-l-emerald-500' : 'opacity-60'
                  }`}
                  onClick={() => bonus.unlocked && setSelectedBonus(bonus.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`p-3 rounded-xl ${
                        bonus.unlocked ? 'bg-emerald-100' : 'bg-gray-100'
                      }`}>
                        <bonus.icone className={`w-6 h-6 ${
                          bonus.unlocked ? 'text-emerald-600' : 'text-gray-400'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {bonus.titulo}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {bonus.descricao}
                        </p>
                        <p className="text-xs text-emerald-600 font-medium">
                          {bonus.beneficio}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          {bonus.unlocked ? (
                            <>
                              <Badge className="bg-emerald-100 text-emerald-700">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Desbloqueado
                              </Badge>
                              <ArrowRight className="w-4 h-4 text-emerald-500" />
                            </>
                          ) : (
                            <Badge variant="outline">
                              Em breve
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl mb-2">⭐</div>
                  <p className="text-amber-800 font-medium">
                    "Cada bônus foi criado para potencializar sua energia de manifestação"
                  </p>
                  <p className="text-sm text-amber-600 mt-2">
                    Use-os diariamente para resultados extraordinários! ✨
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 p-4">
      <div className="max-w-md mx-auto pt-8 pb-24">
        {/* Header com botão voltar */}
        {selectedBonus && (
          <div className="mb-6">
            <Button
              onClick={() => setSelectedBonus(null)}
              variant="ghost"
              className="mb-4"
            >
              ← Voltar aos Bônus
            </Button>
          </div>
        )}

        {renderBonusContent()}
      </div>
    </div>
  );
}