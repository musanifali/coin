"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, Shield, TrendingUp, AlertTriangle } from "lucide-react"

export default function TradingTipsPage() {
  const tips = [
    {
      icon: Shield,
      title: "Risk Management",
      content: "Never invest more than you can afford to lose. Set stop-losses and take-profits to protect your capital.",
      tips: ["Use only 1-2% of portfolio per trade", "Set stop-loss at 5-10% below entry", "Take profits at predetermined levels"]
    },
    {
      icon: TrendingUp,
      title: "Technical Analysis",
      content: "Learn to read charts and identify key support and resistance levels for better entry and exit points.",
      tips: ["Study candlestick patterns", "Use moving averages for trend direction", "Watch for volume confirmation"]
    },
    {
      icon: Lightbulb,
      title: "Dollar-Cost Averaging",
      content: "Invest a fixed amount regularly regardless of price to reduce the impact of volatility over time.",
      tips: ["Set up automatic purchases", "Stick to your schedule", "Don't try to time the market"]
    },
    {
      icon: AlertTriangle,
      title: "Emotional Control",
      content: "Keep emotions in check. Fear and greed are the biggest enemies of successful trading.",
      tips: ["Have a trading plan and stick to it", "Don't FOMO into trades", "Take breaks during volatile periods"]
    }
  ]

  const strategies = [
    {
      name: "HODLing",
      description: "Long-term holding strategy for strong projects",
      pros: ["Less stressful", "Lower fees", "Potential for large gains"],
      cons: ["Requires patience", "May miss short-term opportunities"]
    },
    {
      name: "Swing Trading",
      description: "Hold positions for days to weeks to capture price swings",
      pros: ["Good risk/reward ratio", "Less time intensive", "Captures medium-term trends"],
      cons: ["Requires technical analysis", "Overnight risk"]
    },
    {
      name: "Day Trading",
      description: "Buy and sell within the same day",
      pros: ["No overnight risk", "Quick profits possible", "High activity"],
      cons: ["Very risky", "Requires full attention", "High stress"]
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 flex items-center">
            <Lightbulb className="mr-3 h-8 w-8" />
            Trading Tips & Strategies
          </h1>
          <p className="text-muted-foreground">
            Essential tips and strategies for successful cryptocurrency trading
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {tips.map((tip, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <tip.icon className="mr-2 h-5 w-5" />
                  {tip.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{tip.content}</p>
                <div>
                  <h4 className="font-semibold mb-2">Key Points:</h4>
                  <ul className="space-y-1">
                    {tip.tips.map((point, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center">
                        <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Trading Strategies Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {strategies.map((strategy, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <h3 className="font-semibold text-lg mb-2">{strategy.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{strategy.description}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-green-600 text-sm">Pros:</h4>
                      <ul className="text-xs space-y-1">
                        {strategy.pros.map((pro, i) => (
                          <li key={i} className="flex items-center">
                            <span className="w-1 h-1 bg-green-600 rounded-full mr-2"></span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-red-600 text-sm">Cons:</h4>
                      <ul className="text-xs space-y-1">
                        {strategy.cons.map((con, i) => (
                          <li key={i} className="flex items-center">
                            <span className="w-1 h-1 bg-red-600 rounded-full mr-2"></span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
      
      <Footer />
    </div>
  )
}