"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Calculator } from "lucide-react"

export default function ROICalculatorPage() {
  const [investment, setInvestment] = useState("")
  const [buyPrice, setBuyPrice] = useState("")
  const [sellPrice, setSellPrice] = useState("")
  const [result, setResult] = useState<{roi: number, profit: number} | null>(null)

  const calculateROI = () => {
    const inv = parseFloat(investment)
    const buy = parseFloat(buyPrice)
    const sell = parseFloat(sellPrice)
    
    if (inv && buy && sell) {
      const coins = inv / buy
      const finalValue = coins * sell
      const profit = finalValue - inv
      const roi = (profit / inv) * 100
      setResult({ roi, profit })
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-2">ROI Calculator</h1>
            <p className="text-muted-foreground">
              Calculate your return on investment for cryptocurrency trades
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calculator className="mr-2 h-5 w-5" />
                Investment Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="investment">Initial Investment ($)</Label>
                <Input
                  id="investment"
                  type="number"
                  placeholder="1000"
                  value={investment}
                  onChange={(e) => setInvestment(e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="buyPrice">Buy Price ($)</Label>
                <Input
                  id="buyPrice"
                  type="number"
                  placeholder="50000"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="sellPrice">Sell Price ($)</Label>
                <Input
                  id="sellPrice"
                  type="number"
                  placeholder="60000"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(e.target.value)}
                />
              </div>
              
              <Button onClick={calculateROI} className="w-full">
                Calculate ROI
              </Button>
              
              {result && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Results:</h3>
                  <p className="text-sm">
                    <span className="font-medium">Profit/Loss:</span> 
                    <span className={result.profit >= 0 ? "text-green-600" : "text-red-600"}>
                      ${result.profit.toFixed(2)}
                    </span>
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">ROI:</span> 
                    <span className={result.roi >= 0 ? "text-green-600" : "text-red-600"}>
                      {result.roi.toFixed(2)}%
                    </span>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}