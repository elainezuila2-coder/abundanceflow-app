'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Loader2, AlertCircle } from 'lucide-react'

export default function EntregaPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [compraValidada, setCompraValidada] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    const validarCompra = async () => {
      try {
        // Pegar parâmetros da URL (enviados pela Hotmart)
        const produtoId = searchParams.get('produto_id')
        const email = searchParams.get('comprador_email')
        const status = searchParams.get('status_venda')
        const transacaoId = searchParams.get('transacao_id')

        console.log('Dados recebidos da Hotmart:', {
          produtoId,
          email,
          status,
          transacaoId
        })

        // Validar se é uma compra real da Hotmart
        // Em produção, você pode adicionar mais validações aqui
        if (status === 'aprovada' || status === 'completed') {
          // Salvar dados do usuário no localStorage para acesso futuro
          const dadosUsuario = {
            email: email || '',
            produtoId: produtoId || '',
            transacaoId: transacaoId || '',
            dataCompra: new Date().toISOString(),
            acessoLiberado: true,
            status: 'ativo'
          }

          localStorage.setItem('usuarioFluxoAbundancia', JSON.stringify(dadosUsuario))
          localStorage.setItem('compraValidada', 'true')

          setCompraValidada(true)

          // Redirecionar automaticamente em 3 segundos
          setTimeout(() => {
            router.push('/')
          }, 3000)
        } else {
          // Compra não aprovada
          setErro('Compra não foi aprovada ou ainda está sendo processada.')
        }
      } catch (error) {
        console.error('Erro ao validar compra:', error)
        setErro('Erro ao processar sua compra. Entre em contato com o suporte.')
      } finally {
        setLoading(false)
      }
    }

    validarCompra()
  }, [searchParams, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-amber-500" />
            <h2 className="text-xl font-semibold mb-2 text-gray-800">
              Validando sua compra...
            </h2>
            <p className="text-gray-600 text-sm">
              Aguarde enquanto confirmamos seu acesso ao Fluxo de Abundância
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (erro) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-red-700 mb-2">
              Ops! Algo deu errado
            </h2>
            <p className="text-gray-600 mb-6">
              {erro}
            </p>
            <Button
              onClick={() => router.push('/')}
              variant="outline"
              className="mr-3"
            >
              Voltar ao Início
            </Button>
            <Button
              onClick={() => window.location.href = 'mailto:suporte@fluxodeabundancia.com'}
              className="bg-gradient-to-r from-amber-500 to-green-500 hover:from-amber-600 hover:to-green-600"
            >
              Contatar Suporte
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardContent className="pt-6 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-green-700 mb-2">
            🎉 Compra Confirmada!
          </h2>
          <p className="text-gray-600 mb-2">
            Parabéns! Seu acesso ao <strong>Fluxo de Abundância</strong> foi liberado com sucesso.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Você será redirecionado automaticamente para seu dashboard em alguns segundos...
          </p>
          <div className="space-y-3">
            <Button
              onClick={() => router.push('/')}
              className="w-full bg-gradient-to-r from-amber-500 to-green-500 hover:from-amber-600 hover:to-green-600 text-white"
            >
              Acessar Meu Dashboard Agora
            </Button>
            <p className="text-xs text-gray-500">
              💡 Dica: Salve este link para acessar sempre que quiser
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}