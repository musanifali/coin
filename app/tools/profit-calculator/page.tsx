"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { TrendingUp } from "lucide-react"

export default function ProfitCalculatorPage() {
  const [coins, setCoins] = useState("")
  const [buyPrice, setBuyPrice] = useState("")
  const [sellPrice, setSellPrice] = useState("")
  const [result, setResult] = useState<{profit: number, percentage: number} | null>(null)

  const calculateProfit = () => {
    const coinAmount = parseFloat(coins)
    const buy = parseFloat(buyPrice)
    const sell = parseFloat(sellPrice)
    
    if (coinAmount && buy && sell) {
      const buyValue = coinAmount * buy
      const sellValue = coinAmount * sell
      const profit = sellValue - buyValue
      const percentage = (profit / buyValue) * 100
      setResult({ profit, percentage })
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-2">Crypto Profit Calculator</h1>
            <p className="text-muted-foreground">
              Calculate profit/loss from your cryptocurrency trades
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="mr-2 h-5 w-5" />
                Profit Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="coins">Number of Coins</Label>
                <Input
                  id="coins"
                  type="number"
                  placeholder="0.5"
                  value={coins}
                  onChange={(e) => setCoins(e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="buyPrice">Buy Price per Coin ($)</Label>
                <Input
                  id="buyPrice"
                  type="number"
                  placeholder="50000"
                  value={buyPrice}
                  onChange={(e) => setBuyPrice(e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="sellPrice">Sell Price per Coin ($)</Label>
                <Input
                  id="sellPrice"
                  type="number"
                  placeholder="60000"
                  value={sellPrice}
                  onChange={(e) => setSellPrice(e.target.value)}
                />
              </div>
              
              <Button onClick={calculateProfit} className="w-full">
                Calculate Profit
              </Button>
              
              {result && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Results:</h3>
                  <p className="text-sm">
                    <span className="font-medium">Total Profit/Loss:</span> 
                    <span className={result.profit >= 0 ? "text-green-600" : "text-red-600"}>
                      ${result.profit.toFixed(2)}
                    </span>
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Percentage:</span> 
                    <span className={result.percentage >= 0 ? "text-green-600" : "text-red-600"}>
                      {result.percentage.toFixed(2)}%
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