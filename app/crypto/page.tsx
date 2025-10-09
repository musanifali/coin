"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MarketStats } from "@/components/market-stats"
import { SearchBar } from "@/components/search-bar"
import { CryptoTable } from "@/components/crypto-table"

export default function CryptoPage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold mb-2">Today's Cryptocurrency Prices by Market Cap</h2>
          <p className="text-muted-foreground">
            The global cryptocurrency market cap today is $2.34 Trillion, a 1.2% change in the last 24 hours.
          </p>
        </div>

        <MarketStats />
        
        <SearchBar 
          searchTerm={searchTerm} 
          onSearchChange={setSearchTerm} 
        />
        
        <div className="bg-card rounded-lg border">
          <CryptoTable searchTerm={searchTerm} />
        </div>
      </main>
      
      <Footer />
    </div>
  )
}