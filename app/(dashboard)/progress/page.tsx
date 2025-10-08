'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Target, Calendar, Award, Flame, BarChart3, Star } from 'lucide-react';

interface RendaData {
  total: number;
  essenciais: number;
  prazeres: number;
  abundancia: number;
}

interface ProgressData {
  dia: string;
  economizado: number;
  investido: number;
  gratidao: number;
}

export default function ProgressPage() {
  const [rendaData, setRendaData] = useState<RendaData | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('rendaData');
      if (savedData) {
        setRendaData(JSON.parse(savedData));
      }
    }
  }, []);

  // Dados simulados de progresso financeiro
  const progressData: ProgressData[] = [
    { dia: 'Seg', economizado: 45, investido: 20, gratidao: 3 },
    { dia: 'Ter', economizado: 67, investido: 35, gratidao: 5 },
    { dia: 'Qua', economizado: 23, investido: 15, gratidao: 2 },
    { dia: 'Qui', economizado: 89, investido: 50, gratidao: 7 },
    { dia: 'Sex', economizado: 34, investido: 25, gratidao: 4 },
    { dia: 'Sáb', economizado: 78, investido: 40, gratidao: 6 },
    { dia: 'Dom', economizado: 56, investido: 30, gratidao: 5 },
  ];

  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  };

  const conquistas = [
    {
      id: 1,
      titulo: 'Primeira Economia',
      descricao: 'Guardou seu primeiro R$ 5 de abundância',
      icone: Star,
      conquistada: true,
      cor: 'text-yellow-500',
    },
    {
      id: 2,
      titulo: 'Mestre da Gratidão',
      descricao: 'Praticou gratidão financeira por 7 dias',
      icone: Flame,
      conquistada: true,
      cor: 'text-orange-500',
    },
    {
      id: 3,
      titulo: 'Investidor Consciente',
      descricao: 'Aplicou 20% da renda em investimentos',
      icone: Target,
      conquistada: false,
      cor: 'text-green-500',
    },
    {
      id: 4,
      titulo: 'Manifestador',
      descricao: 'Atingiu R$ 1.000 em reserva de emergência',
      icone: Award,
      conquistada: false,
      cor: 'text-purple-500',
    },
  ];

  const maxEconomizado = Math.max(...progressData.map(d => d.economizado));
  const maxInvestido = Math.max(...progressData.map(d => d.investido));

  if (!rendaData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 p-4">
        <div className="max-w-md mx-auto pt-8">
          <div className="text-center">
            <div className="text-6xl mb-4">📊</div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Progresso da Abundância
            </h1>
            <p className="text-gray-600 mb-6">
              Você ainda não cadastrou sua renda para acompanhar seu progresso financeiro.
            </p>
            <a
              href="/renda"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg font-medium hover:from-purple-600 hover:to-violet-700 transition-all duration-200"
            >
              Cadastrar Renda
            </a>
          </div>
        </div>
      </div>
    );
  }

  const progressoReserva = (rendaData.abundancia * 0.6); // Simulação de reserva acumulada
  const metaReserva = rendaData.total * 6; // Meta de 6 meses de renda

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 p-4">
      <div className="max-w-md mx-auto pt-8 pb-24">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">📈</div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent mb-2">
            Progresso da Abundância
          </h1>
          <p className="text-gray-600">
            Sua jornada de manifestação financeira em números
          </p>
        </div>

        {/* Reserva de Emergência */}
        <Card className="mb-6 bg-gradient-to-r from-emerald-50 to-green-100 border-emerald-300">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-lg">
              <Target className="w-5 h-5 text-emerald-600 mr-2" />
              Reserva de Emergência
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-900 mb-2">
                {formatarMoeda(progressoReserva)}
              </div>
              <div className="bg-gray-200 rounded-full h-3 mb-2">
                <div
                  className="bg-gradient-to-r from-emerald-400 to-green-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((progressoReserva / metaReserva) * 100, 100)}%` }}
                />
              </div>
              <p className="text-sm text-emerald-700">
                Meta: {formatarMoeda(metaReserva)} (6 meses de renda)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Estatísticas da Semana */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="bg-gradient-to-r from-amber-50 to-amber-100 border-amber-300">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-900">
                  R$ 392
                </div>
                <p className="text-sm text-amber-700">
                  Economizado esta semana
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-50 to-violet-100 border-purple-300">
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-900">
                  32
                </div>
                <p className="text-sm text-purple-700">
                  Momentos de gratidão
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Gráfico de Progresso Semanal */}
        <Card className="mb-6 bg-white border-gray-200">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center text-lg">
              <BarChart3 className="w-5 h-5 text-gray-600 mr-2" />
              Atividades da Semana
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {progressData.map((dia, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 text-xs font-medium text-gray-600">
                    {dia.dia}
                  </div>
                  <div className="flex-1 space-y-1">
                    {/* Barra de Economia */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-amber-100 rounded h-3 overflow-hidden">
                        <div
                          className="bg-amber-500 h-full transition-all"
                          style={{ width: `${(dia.economizado / maxEconomizado) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-amber-600 w-8">
                        R$ {dia.economizado}
                      </span>
                    </div>
                    {/* Barra de Investimento */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-emerald-100 rounded h-3 overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full transition-all"
                          style={{ width: `${(dia.investido / maxInvestido) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-emerald-600 w-8">
                        R$ {dia.investido}
                      </span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-purple-600">
                      {dia.gratidao}
                    </div>
                    <div className="text-xs text-purple-500">
                      ❤️
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Conquistas */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Award className="w-6 h-6 text-yellow-500 mr-2" />
            Conquistas de Abundância
          </h2>

          <div className="space-y-3">
            {conquistas.map((conquista) => (
              <Card
                key={conquista.id}
                className={`${
                  conquista.conquistada
                    ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      conquista.conquistada ? 'bg-yellow-100' : 'bg-gray-100'
                    }`}>
                      <conquista.icone className={`w-5 h-5 ${
                        conquista.conquistada ? conquista.cor : 'text-gray-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-medium ${
                        conquista.conquistada ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {conquista.titulo}
                      </h3>
                      <p className={`text-sm ${
                        conquista.conquistada ? 'text-gray-700' : 'text-gray-400'
                      }`}>
                        {conquista.descricao}
                      </p>
                    </div>
                    {conquista.conquistada && (
                      <div className="text-yellow-500">
                        <Star className="w-5 h-5 fill-current" />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mensagem Motivacional */}
        <Card className="bg-gradient-to-r from-violet-50 to-purple-50 border-violet-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl mb-2">🌟</div>
              <p className="text-emerald-800 font-medium">
                "Cada pequeno passo de gratidão multiplica sua energia de abundância"
              </p>
              <p className="text-sm text-violet-600 mt-2">
                Continue nutrindo sua relação com o dinheiro! 💰✨
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}