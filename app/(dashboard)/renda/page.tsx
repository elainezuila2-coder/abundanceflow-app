"use client";

/*
 * 💰 CADASTRO DE RENDA: Página de entrada de valores
 *
 * Permite ao usuário cadastrar renda fixa e variável,
 * com cálculo automático da divisão 50/30/20
 */

import React, { useState } from "react";
import {
  DollarSign,
  Sparkles,
  Save,
  Calculator,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

const RendaPage: React.FC = () => {
  const router = useRouter();
  
  const [rendaFixa, setRendaFixa] = useState<string>("");
  const [rendaVariavel, setRendaVariavel] = useState<string>("");
  const [showCalculation, setShowCalculation] = useState(false);

  const formatCurrency = (value: string): string => {
    // Remove tudo exceto números
    const numericValue = value.replace(/\D/g, '');
    
    if (!numericValue) return '';
    
    // Converte para número e formata
    const formatted = (Number(numericValue) / 100).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    
    return formatted;
  };

  const parseFormattedValue = (formatted: string): number => {
    return Number(formatted.replace(/\./g, '').replace(',', '.')) || 0;
  };

  const handleRendaFixaChange = (value: string) => {
    setRendaFixa(formatCurrency(value));
    setShowCalculation(false);
  };

  const handleRendaVariavelChange = (value: string) => {
    setRendaVariavel(formatCurrency(value));
    setShowCalculation(false);
  };

  const rendaTotal = parseFormattedValue(rendaFixa) + parseFormattedValue(rendaVariavel);
  const essenciais = rendaTotal * 0.5;
  const prazeres = rendaTotal * 0.3;
  const abundancia = rendaTotal * 0.2;

  const calcular = () => {
    if (rendaTotal > 0) {
      setShowCalculation(true);
    }
  };

  const salvar = () => {
    // Aqui salvaríamos no BaaS
    console.log('Salvando:', { rendaFixa: parseFormattedValue(rendaFixa), rendaVariavel: parseFormattedValue(rendaVariavel) });
    router.push('/home');
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-6">
        <div className="max-w-md mx-auto">
          <h1 className="text-xl font-bold mb-2">
            💰 Cadastrar Renda
          </h1>
          <p className="text-emerald-100 text-sm">
            Informe suas fontes de renda para começar sua jornada de abundância
          </p>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 pb-20 space-y-6">
        {/* Formulário de Renda */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-600" />
                Suas Fontes de Renda
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Renda Fixa */}
              <div className="space-y-2">
                <Label htmlFor="renda-fixa">Renda Fixa Mensal</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                    R$
                  </span>
                  <Input
                    id="renda-fixa"
                    type="text"
                    placeholder="0,00"
                    value={rendaFixa}
                    onChange={(e) => handleRendaFixaChange(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Salário, aposentadoria, aluguel recebido, etc.
                </p>
              </div>

              {/* Renda Variável */}
              <div className="space-y-2">
                <Label htmlFor="renda-variavel">Renda Variável Mensal (Média)</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                    R$
                  </span>
                  <Input
                    id="renda-variavel"
                    type="text"
                    placeholder="0,00"
                    value={rendaVariavel}
                    onChange={(e) => handleRendaVariavelChange(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Freelances, comissões, vendas, renda extra, etc.
                </p>
              </div>

              {/* Renda Total */}
              {rendaTotal > 0 && (
                <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-emerald-800 dark:text-emerald-200">
                      Renda Total Mensal:
                    </span>
                    <span className="text-lg font-bold text-emerald-600">
                      R$ {rendaTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Botão Calcular */}
        {rendaTotal > 0 && !showCalculation && (
          <Button 
            onClick={calcular}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            size="lg"
          >
            <Calculator className="h-5 w-5 mr-2" />
            Calcular Divisão dos Baldes
          </Button>
        )}

        {/* Resultado do Cálculo - Visualização dos 3 Baldes */}
        {showCalculation && (
          <section className="space-y-4">
            <div className="text-center">
              <h2 className="text-lg font-semibold mb-2">
                ✨ Seus Baldes da Prosperidade
              </h2>
              <p className="text-sm text-muted-foreground">
                Divisão automática pelo método 50/30/20
              </p>
            </div>

            {/* Balde Essenciais */}
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-blue-800 dark:text-blue-200">
                      Essenciais (50%)
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Moradia, alimentação, transporte, contas básicas
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-blue-600">
                      R$ {essenciais.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Balde Prazeres */}
            <Card className="border-l-4 border-l-pink-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-pink-800 dark:text-pink-200">
                      Prazeres (30%)
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Lazer, restaurantes, roupas, hobbies
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-pink-600">
                      R$ {prazeres.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Balde Abundância */}
            <Card className="border-l-4 border-l-emerald-500">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-emerald-800 dark:text-emerald-200">
                      Abundância (20%)
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Poupança, investimentos, quitação de dívidas
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-emerald-600">
                      R$ {abundancia.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mensagem Motivacional */}
            <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-800">
              <CardContent className="p-4 text-center">
                <Sparkles className="h-6 w-6 text-yellow-600 dark:text-yellow-400 mx-auto mb-2" />
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                  🌟 Energia de Abundância Ativada!
                </h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  Sua renda está organizada de forma consciente. Cada real tem seu propósito 
                  e trabalha para atrair mais prosperidade em sua vida!
                </p>
              </CardContent>
            </Card>

            {/* Botões de Ação */}
            <div className="flex gap-3">
              <Button 
                variant="outline"
                onClick={() => setShowCalculation(false)}
                className="flex-1"
              >
                Editar Valores
              </Button>
              
              <Button 
                onClick={salvar}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                <Save className="h-4 w-4 mr-2" />
                Salvar e Continuar
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default RendaPage;