"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { fetchTrendingCoins } from "@/lib/news-api"
import { TrendingUp, BarChart3, Target } from "lucide-react"

export default function MarketAnalysisPage() {
  const [trending, setTrending] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTrending = async () => {
      const coins = await fetchTrendingCoins()
      setTrending(coins)
      setLoading(false)
    }
    loadTrending()
  }, [])

  const analysisArticles = [
    {
      title: "Bitcoin Market Dominance Analysis",
      content: "Bitcoin continues to maintain its position as the leading cryptocurrency with over 50% market dominance. Recent institutional adoption and regulatory clarity have strengthened its position as digital gold.",
      insights: ["Strong institutional support", "Regulatory clarity improving", "Store of value narrative strengthening"]
    },
    {
      title: "Altcoin Season Indicators",
      content: "Several metrics suggest we may be entering an altcoin season. The altcoin market cap ratio and Bitcoin dominance trends indicate potential rotation into alternative cryptocurrencies.",
      insights: ["Altcoin/Bitcoin ratio increasing", "DeFi tokens showing strength", "Layer 1 competition intensifying"]
    },
    {
      title: "Market Sentiment Analysis",
      content: "Current market sentiment shows cautious optimism. Fear & Greed Index indicates neutral territory, suggesting balanced market conditions with potential for growth.",
      insights: ["Neutral sentiment prevailing", "Volume patterns stabilizing", "Technical indicators mixed"]
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 flex items-center">
            <BarChart3 className="mr-3 h-8 w-8" />
            Market Analysis
          </h1>
          <p className="text-muted-foreground">
            In-depth analysis of cryptocurrency market trends and patterns
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            {analysisArticles.map((article, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="mr-2 h-5 w-5" />
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{article.content}</p>
                  <div>
                    <h4 className="font-semibold mb-2">Key Insights:</h4>
                    <ul className="space-y-1">
                      {article.insights.map((insight, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-center">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                          {insight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Trending Coins
                </CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="animate-pulse space-y-2">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-4 bg-gray-200 rounded"></div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {trending.map((coin, index) => (
                      <div key={coin.item.id} className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-muted-foreground">#{index + 1}</span>
                        <img src={coin.item.thumb} alt={coin.item.name} className="w-6 h-6" />
                        <div>
                          <div className="font-medium text-sm">{coin.item.name}</div>
                          <div className="text-xs text-muted-foreground">{coin.item.symbol}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}