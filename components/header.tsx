"use client"

import { useState } from "react"
import { TrendingUp, ChevronDown, Sun, Moon, Calculator, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const [isDark, setIsDark] = useState(false)
  const [currency, setCurrency] = useState("USD")

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 rounded-full p-2">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">ChainMarketCapX</h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">CRYPTO</a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">STOCKS</a>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
                  <span>TOOLS</span>
                  <span className="bg-blue-600 text-xs px-2 py-0.5 rounded text-white">NEW</span>
                  <ChevronDown className="h-3 w-3" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuItem>
                  <Calculator className="mr-2 h-4 w-4" />
                  <div>
                    <div className="font-medium">ROI Calculator</div>
                    <div className="text-xs text-muted-foreground">Compare which coin was most profitable to invest</div>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <TrendingDown className="mr-2 h-4 w-4" />
                  <div>
                    <div className="font-medium">Crypto Profit Calculator</div>
                    <div className="text-xs text-muted-foreground">Quick profit estimates for your crypto trades</div>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">
                  <span>BLOG</span>
                  <ChevronDown className="h-3 w-3" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Market Analysis</DropdownMenuItem>
                <DropdownMenuItem>Trading Tips</DropdownMenuItem>
                <DropdownMenuItem>News & Updates</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors">ADVERTISE</a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsDark(!isDark)}
              className="text-gray-700 hover:bg-gray-100"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center space-x-1 bg-gray-100 rounded px-3 py-1 text-gray-700 hover:bg-gray-200 transition-colors">
                  <span className="text-sm font-medium">{currency}</span>
                  <ChevronDown className="h-3 w-3" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setCurrency("USD")}>USD - US Dollar</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrency("EUR")}>EUR - Euro</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrency("GBP")}>GBP - British Pound</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrency("JPY")}>JPY - Japanese Yen</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setCurrency("BTC")}>BTC - Bitcoin</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}