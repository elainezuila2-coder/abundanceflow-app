"use client";

/*
 * 💰 PLANNER FINANCEIRO LoA: Dashboard Principal
 *
 * Dashboard do planner que combina método 50/30/20 com linguagem LoA:
 * - Resumo dos 3 baldes (Essenciais/Prazeres/Abundância)
 * - Visual "copo enchendo" do fundo de emergência
 * - Micro-ação LoA diária
 * - Mensagens motivacionais gentis
 */

import React, { useState, useEffect } from "react";
import {
  Wallet,
  Heart,
  Sparkles,
  Plus,
  TrendingUp,
  Gift,
  Target,
  Coffee,
  Smile,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

interface FinancialData {
  rendaFixa: number;
  rendaVariavel: number;
  essenciais: number;
  prazeres: number;
  abundancia: number;
  fundoEmergencia: number;
  metaEmergencia: number;
}

interface MicroAcaoLoA {
  titulo: string;
  descricao: string;
  icon: React.ComponentType<{ className?: string }>;
  categoria: "dinheiro" | "energia" | "gratidao";
}

const Home: React.FC = () => {
  const { user } = useAuth();
  const router = useRouter();

  // Estado dos dados financeiros (temporário - depois virá do BaaS)
  const [financialData] = useState<FinancialData>({
    rendaFixa: 3500,
    rendaVariavel: 800,
    essenciais: 2150, // 50% de 4300
    prazeres: 1290,   // 30% de 4300  
    abundancia: 860,  // 20% de 4300
    fundoEmergencia: 2500,
    metaEmergencia: 12900, // 3x renda total
  });

  const [microAcaoAtual, setMicroAcaoAtual] = useState<MicroAcaoLoA | null>(null);

  // Definir micro-ações como constante para evitar warning do useEffect
  const microAcoesLoA = React.useMemo((): MicroAcaoLoA[] => [
    {
      titulo: "Guardar R$ 5 hoje",
      descricao: "Separe R$ 5 e declare: 'Minha abundância cresce a cada dia'",
      icon: Wallet,
      categoria: "dinheiro",
    },
    {
      titulo: "Gratidão financeira",
      descricao: "Anote 3 coisas pelas quais você é grato financeiramente",
      icon: Heart,
      categoria: "gratidao",
    },
    {
      titulo: "Pedir desconto",
      descricao: "Peça um desconto em alguma compra hoje com confiança",
      icon: Gift,
      categoria: "energia",
    },
    {
      titulo: "Visualizar abundância",
      descricao: "Passe 2 minutos visualizando suas metas financeiras realizadas",
      icon: Star,
      categoria: "energia",
    },
    {
      titulo: "Revisar gastos",
      descricao: "Revise um gasto com amor, sem julgamento, apenas consciência",
      icon: Target,
      categoria: "dinheiro",
    },
    {
      titulo: "Investir em você",
      descricao: "Faça um pequeno investimento em seu bem-estar hoje",
      icon: Sparkles,
      categoria: "energia",
    },
  ], []);

  useEffect(() => {
    // Escolhe uma micro-ação baseada no dia
    const hoje = new Date().getDate();
    const indice = hoje % microAcoesLoA.length;
    setMicroAcaoAtual(microAcoesLoA[indice]);
  }, [microAcoesLoA]);

  const rendaTotal = financialData.rendaFixa + financialData.rendaVariavel;
  const progressoEmergencia = (financialData.fundoEmergencia / financialData.metaEmergencia) * 100;
  
  const getEmergencyMessage = (): string => {
    if (progressoEmergencia >= 100) {
      return "🌟 Sua reserva de emergência está completa! Que energia abundante!";
    }
    if (progressoEmergencia >= 75) {
      return "✨ Quase lá! Sua energia de abundância está se manifestando lindamente";
    }
    if (progressoEmergencia >= 50) {
      return "🌱 Sua reserva está crescendo! Continue nutrindo essa energia próspera";
    }
    if (progressoEmergencia >= 25) {
      return "🌅 Cada R$ guardado é um passo em direção à sua segurança financeira";
    }
    return "🌿 Você está começando sua jornada de abundância. Cada início é sagrado!";
  };

  const getGreeting = (): string => {
    const hour = new Date().getHours();
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold">
                {getGreeting()}
                {user?.displayName ? `, ${user.displayName.split(" ")[0]}` : ""}!
              </h1>
              <p className="text-emerald-100 text-sm">
                Sua jornada de abundância consciente
              </p>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1">
                <Sparkles className="h-4 w-4" />
                <span className="font-bold">R$ {rendaTotal.toLocaleString()}</span>
              </div>
              <p className="text-xs text-emerald-100">renda mensal</p>
            </div>
          </div>

          {/* Progresso do Fundo de Emergência - Visual "Copo Enchendo" */}
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Balde da Abundância</span>
              <span className="text-sm font-bold">
                R$ {financialData.fundoEmergencia.toLocaleString()} / R$ {financialData.metaEmergencia.toLocaleString()}
              </span>
            </div>
            
            {/* Visual do Copo Enchendo */}
            <div className="relative">
              <div className="w-full bg-white/20 rounded-full h-6 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-full h-6 transition-all duration-1000 flex items-center justify-end pr-2"
                  style={{ width: `${Math.min(progressoEmergencia, 100)}%` }}
                >
                  {progressoEmergencia > 15 && (
                    <span className="text-xs font-bold text-yellow-800">
                      {Math.round(progressoEmergencia)}%
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <p className="text-xs text-emerald-100 mt-2">
              {getEmergencyMessage()}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 pb-20 space-y-6">
        {/* Os 3 Baldes */}
        <section>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="h-5 w-5" />
            Seus 3 Baldes da Prosperidade
          </h2>
          
          <div className="space-y-3">
            {/* Essenciais */}
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                      <Wallet className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Essenciais (50%)</h3>
                      <p className="text-sm text-muted-foreground">Necessidades básicas</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600">
                      R$ {financialData.essenciais.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">disponível</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Prazeres */}
            <Card className="border-l-4 border-l-pink-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-pink-100 dark:bg-pink-900/30 p-2 rounded-lg">
                      <Heart className="h-5 w-5 text-pink-600 dark:text-pink-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Prazeres (30%)</h3>
                      <p className="text-sm text-muted-foreground">Desejos e diversão</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-pink-600">
                      R$ {financialData.prazeres.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">para aproveitar</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Abundância */}
            <Card className="border-l-4 border-l-emerald-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-lg">
                      <Sparkles className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Abundância (20%)</h3>
                      <p className="text-sm text-muted-foreground">Futuro próspero</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-emerald-600">
                      R$ {financialData.abundancia.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">investindo</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Micro-ação LoA do Dia */}
        {microAcaoAtual && (
          <section>
            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-yellow-800 dark:text-yellow-200">
                  <microAcaoAtual.icon className="h-5 w-5" />
                  Micro-gesto de Prosperidade Hoje
                </CardTitle>
              </CardHeader>
              <CardContent>
                <h3 className="font-semibold mb-2">{microAcaoAtual.titulo}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {microAcaoAtual.descricao}
                </p>
                <Button 
                  size="sm"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white"
                >
                  <Smile className="h-4 w-4 mr-2" />
                  Feito! ✨
                </Button>
              </CardContent>
            </Card>
          </section>
        )}

        {/* Ações Rápidas */}
        <section>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Coffee className="h-5 w-5" />
            Ações Rápidas
          </h2>
          
          <div className="grid grid-cols-2 gap-3">
            <Card 
              className="cursor-pointer hover:shadow-lg transition-all active:scale-95"
              onClick={() => router.push('/renda')}
            >
              <CardContent className="p-4 text-center">
                <Plus className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Atualizar Renda</h3>
                <p className="text-xs text-muted-foreground">Cadastrar entradas</p>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg transition-all active:scale-95"
              onClick={() => router.push('/progress')}
            >
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <h3 className="font-semibold text-sm">Ver Progresso</h3>
                <p className="text-xs text-muted-foreground">Acompanhar evolução</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Mensagem Motivacional */}
        <section>
          <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border-purple-200 dark:border-purple-800">
            <CardContent className="p-4 text-center">
              <Sparkles className="h-6 w-6 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
              <h3 className="font-semibold text-purple-800 dark:text-purple-200 mb-2">
                💫 Lembrete de Abundância
              </h3>
              <p className="text-sm text-purple-700 dark:text-purple-300">
                Sua relação saudável com o dinheiro está se fortalecendo a cada dia. 
                Continue nutrindo essa energia próspera com consciência e gratidão!
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Home;