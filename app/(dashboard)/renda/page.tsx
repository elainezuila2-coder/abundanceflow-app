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
  Home,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

export default function RendaPage() {
  const [fixedIncome, setFixedIncome] = useState("")
  const [variableIncome, setVariableIncome] = useState("")
  const router = useRouter()

  const totalIncome = (parseFloat(fixedIncome) || 0) + (parseFloat(variableIncome) || 0)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const handleSave = () => {
    if (totalIncome > 0) {
      // Salvar no localStorage por enquanto
      localStorage.setItem('totalIncome', totalIncome.toString())
      localStorage.setItem('fixedIncome', fixedIncome)
      localStorage.setItem('variableIncome', variableIncome)
      
      // Redirecionar para home
      router.push('/home')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-purple-50 to-emerald-50 dark:from-amber-950/20 dark:via-purple-950/20 dark:to-emerald-950/20 p-4">
      <div className="max-w-md mx-auto pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 dark:from-purple-400 dark:to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-purple-800 dark:text-purple-200 mb-2">
            Cadastre sua Renda
          </h1>
          <p className="text-purple-600 dark:text-purple-300 text-sm">
            Vamos alinhar sua energia financeira com o fluxo de abundância
          </p>
        </div>

        {/* Formulário */}
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl p-6 border border-purple-200 dark:border-purple-700/50 shadow-lg">
          <div className="space-y-6">
            {/* Renda Fixa */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-amber-800 dark:text-amber-200 flex items-center gap-2">
                <Home className="w-4 h-4" />
                Renda Fixa (Salário, Aposentadoria)
              </label>
              <input
                type="number"
                value={fixedIncome}
                onChange={(e) => setFixedIncome(e.target.value)}
                className="w-full p-4 rounded-xl border-2 border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-100 placeholder:text-amber-500 dark:placeholder:text-amber-400 focus:border-amber-400 dark:focus:border-amber-500 focus:outline-none transition-colors"
                placeholder="Ex: 3000"
              />
            </div>

            {/* Renda Variável */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Renda Variável (Extras, Freelances)
              </label>
              <input
                type="number"
                value={variableIncome}
                onChange={(e) => setVariableIncome(e.target.value)}
                className="w-full p-4 rounded-xl border-2 border-emerald-200 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-100 placeholder:text-emerald-500 dark:placeholder:text-emerald-400 focus:border-emerald-400 dark:focus:border-emerald-500 focus:outline-none transition-colors"
                placeholder="Ex: 500"
              />
            </div>

            {/* Total Automático */}
            {totalIncome > 0 && (
              <div className="bg-gradient-to-r from-purple-100 to-violet-100 dark:from-purple-900/30 dark:to-violet-900/30 p-4 rounded-xl border border-purple-200 dark:border-purple-700/50">
                <div className="text-center">
                  <p className="text-sm text-purple-600 dark:text-purple-300 mb-1">
                    ✨ Fluxo Total de Abundância
                  </p>
                  <p className="text-2xl font-bold text-purple-800 dark:text-purple-200">
                    {formatCurrency(totalIncome)}
                  </p>
                </div>
              </div>
            )}

            {/* Botão Salvar */}
            <button
              onClick={handleSave}
              disabled={totalIncome === 0}
              className="w-full bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 disabled:from-gray-300 disabled:to-gray-400 dark:disabled:from-gray-600 dark:disabled:to-gray-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Ativar Fluxo de Abundância
            </button>
          </div>
        </div>

        {/* Mensagem Motivacional */}
        <div className="text-center mt-6 p-4 bg-gradient-to-r from-emerald-100 to-green-100 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl border border-emerald-200 dark:border-emerald-700/50">
            <p className="text-emerald-700 dark:text-emerald-300 text-sm italic">
              &quot;O que você foca cresce. Estamos direcionando sua energia para a prosperidade.&quot; 🌱
            </p>
          </div>
      </div>
    </div>
  );
}