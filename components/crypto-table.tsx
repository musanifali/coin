"use client"

import { useState, useEffect } from "react"

import { CryptoCurrency, fetchCryptoData } from "@/lib/crypto-api"
import { formatPrice, formatPercentage, formatMarketCap } from "@/lib/utils"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"



interface CryptoTableProps {
  searchTerm: string
}

export function CryptoTable({ searchTerm }: CryptoTableProps) {
  const [cryptos, setCryptos] = useState<CryptoCurrency[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 50

  useEffect(() => {
    setLoading(true)
    const fetchCryptos = async () => {
      try {
        const data = await fetchCryptoData()
        setCryptos(data)
      } catch (error) {
        console.error('Error fetching crypto data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchCryptos()
    // Remove auto-refresh to prevent excessive API calls
    // const interval = setInterval(fetchCryptos, 30000)
    // return () => clearInterval(interval)
  }, [])

  const filteredCryptos = cryptos.filter(crypto =>
    crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalPages = 20 // CoinGecko has ~10,000 coins, limiting to 20 pages for performance

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>24h %</TableHead>

            <TableHead>Market Cap</TableHead>
            <TableHead>Volume (24h)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredCryptos.map((crypto, index) => (
            <TableRow key={`${crypto.id}-${crypto.symbol}-${index}`}>
              <TableCell className="font-medium">
                {crypto.market_cap_rank}
              </TableCell>
              <TableCell>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {crypto.symbol.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium">{crypto.name}</div>
                    <div className="text-sm text-muted-foreground uppercase">
                      {crypto.symbol}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="font-mono">
                {formatPrice(crypto.current_price)}
              </TableCell>
              <TableCell>
                <span
                  className={`font-medium ${
                    crypto.price_change_percentage_24h >= 0
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {formatPercentage(crypto.price_change_percentage_24h)}
                </span>
              </TableCell>

              <TableCell className="font-mono">
                {formatMarketCap(crypto.market_cap)}
              </TableCell>
              <TableCell className="font-mono">
                {formatMarketCap(crypto.total_volume)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      <div className="mt-6">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
            
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
              return (
                <PaginationItem key={pageNum}>
                  <PaginationLink
                    onClick={() => setCurrentPage(pageNum)}
                    isActive={currentPage === pageNum}
                    className="cursor-pointer"
                  >
                    {pageNum}
                  </PaginationLink>
                </PaginationItem>
              )
            })}
            
            <PaginationItem>
              <PaginationNext 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}