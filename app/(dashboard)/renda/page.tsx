'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from 'next/navigation'
import { DollarSign, TrendingUp, Sparkles } from 'lucide-react'

export default function RendaPage() {
  const [rendaFixa, setRendaFixa] = useState('')
  const [rendaVariavel, setRendaVariavel] = useState('')
  const router = useRouter()

  const handleSalvar = () => {
    const rendaTotal = parseFloat(rendaFixa || '0') + parseFloat(rendaVariavel || '0')
    
    // Salva no localStorage
    localStorage.setItem('rendaData', JSON.stringify({
      rendaFixa: parseFloat(rendaFixa || '0'),
      rendaVariavel: parseFloat(rendaVariavel || '0'),
      rendaTotal,
      essenciais: rendaTotal * 0.5,
      prazeres: rendaTotal * 0.3,
      abundancia: rendaTotal * 0.2,
      createdAt: new Date().toISOString()
    }))

    // Redireciona para a página principal onde os dados serão exibidos
    router.push('/')
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="max-w-md mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-amber-100 to-yellow-200 dark:from-amber-900 dark:to-yellow-800">
            <DollarSign className="w-8 h-8 text-amber-600 dark:text-amber-300" />
          </div>
          <h1 className="text-2xl font-bold text-stone-800 dark:text-stone-200">
            Manifestando Abundância
          </h1>
          <p className="text-stone-600 dark:text-stone-400">
            Configure sua energia financeira mensal
          </p>
        </div>

        {/* Formulário */}
        <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-amber-50 dark:from-stone-800 dark:to-stone-900">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-stone-800 dark:text-stone-200">
              <TrendingUp className="w-5 h-5 text-green-600" />
              Fluxo de Entrada
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Renda Fixa */}
            <div className="space-y-2">
              <Label className="text-stone-700 dark:text-stone-300 font-medium">
                💼 Renda Fixa (Salário, benefícios)
              </Label>
              <Input
                type="number"
                placeholder="R$ 0,00"
                value={rendaFixa}
                onChange={(e) => setRendaFixa(e.target.value)}
                className="text-lg font-semibold border-amber-200 focus:border-amber-400 dark:border-amber-700"
              />
            </div>

            {/* Renda Variável */}
            <div className="space-y-2">
              <Label className="text-stone-700 dark:text-stone-300 font-medium">
                ✨ Renda Variável (Freelances, vendas)
              </Label>
              <Input
                type="number"
                placeholder="R$ 0,00"
                value={rendaVariavel}
                onChange={(e) => setRendaVariavel(e.target.value)}
                className="text-lg font-semibold border-purple-200 focus:border-purple-400 dark:border-purple-700"
              />
            </div>

            {/* Preview */}
            {(rendaFixa || rendaVariavel) && (
              <div className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-700">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-700 dark:text-green-300">
                    Energia Total Mensal
                  </span>
                </div>
                <div className="text-2xl font-bold text-green-800 dark:text-green-200">
                  {new Intl.NumberFormat('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  }).format((parseFloat(rendaFixa || '0') + parseFloat(rendaVariavel || '0')))}
                </div>
              </div>
            )}

            {/* Botão */}
            <Button 
              onClick={handleSalvar}
              disabled={!rendaFixa && !rendaVariavel}
              className="w-full bg-gradient-to-r from-amber-500 to-green-600 hover:from-amber-600 hover:to-green-700 text-white font-semibold py-3 text-lg shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Ativar Abundância
            </Button>
          </CardContent>
        </Card>

        {/* Motivação */}
        <div className="text-center p-4 rounded-lg bg-gradient-to-r from-violet-50 to-purple-100 dark:from-violet-900/20 dark:to-purple-900/20">
          <p className="text-sm text-purple-600 dark:text-purple-300 mb-6 px-4">
            Como funciona o método 50/30/20 com linguagem LoA:
            <br />• 50% para Essenciais (habitação, alimentação básica)
            <br />• 30% para Prazeres (lazer, desejos, hobbies) 
            <br />• 20% para Abundância (investimentos, poupança, dívidas)
            <br /><br />
            Exemplo: Se você ganha R$ 3.000, serão R$ 1.500 para essenciais, R$ 900 para prazeres e R$ 600 para abundância.
            <br /><br />
            &ldquo;Não é sobre o quanto você ganha, mas como você distribui sua energia financeira.&rdquo; ✨
          </p>
        </div>
      </div>
    </div>
  )
}