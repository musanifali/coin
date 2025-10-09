// Crypto API integration using personal API
const BASE_URL = 'https://swap21.ddns.net/api'

export interface CryptoCurrency {
  id: string
  name: string
  symbol: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_percentage_24h: number
  total_volume: number
  image: string
}



export async function fetchCryptoData(): Promise<CryptoCurrency[]> {
  try {
    const response = await fetch(`${BASE_URL}/v1/pairs_volume/`)
    const data = await response.json()
    
    const pairs = data.pairs || []
    
    const cryptoData = pairs.map((pair: any, index: number) => {
      const price = pair.price || 0
      const change24h = pair.price_24h || 0
      
      return {
        id: `${pair.pair_data.base.code.toLowerCase()}-${pair.pair_data.code}`,
        name: pair.pair_data.base.code,
        symbol: pair.pair_data.base.code.toUpperCase(),
        current_price: price,
        market_cap: price * 1000000,
        market_cap_rank: index + 1,
        price_change_percentage_24h: change24h,
        total_volume: pair.volume || pair.base_volume || 0,
        image: ''
      }
    })
    
    return cryptoData
  } catch (error) {
    console.error('Error fetching crypto data:', error)
    return []
  }
}

export async function fetchGlobalStats() {
  try {
    const [pairsResponse, priceResponse] = await Promise.all([
      fetch(`${BASE_URL}/v1/pairs_volume/`),
      fetch(`${BASE_URL}/v1/homepage-external-price/`)
    ])
    
    const pairsData = await pairsResponse.json()
    const priceData = await priceResponse.json()
    
    const pairs = pairsData.pairs || []
    
    // Calculate total market cap from all pairs
    const totalMarketCap = pairs.reduce((sum: number, pair: any) => {
      const price = pair.price || 0
      const marketCap = price * 1000000 // Approximate market cap
      return sum + marketCap
    }, 0)
    
    // Calculate total volume
    const totalVolume = pairs.reduce((sum: number, pair: any) => {
      return sum + (pair.volume || pair.base_volume || 0)
    }, 0)
    
    // Get BTC data for dominance calculation
    const btcPair = pairs.find((pair: any) => 
      pair.pair_data?.base?.code === 'BTC' || pair.pair_data?.code?.includes('BTC')
    )
    const btcPrice = btcPair?.price || priceData.btc_usdt_price || 0
    const btcMarketCap = btcPrice * 19700000 // Approximate BTC supply
    const btcDominance = totalMarketCap > 0 ? (btcMarketCap / totalMarketCap) * 100 : 52.3
    
    // Get 24h change from BTC data
    const marketCapChange = btcPair?.price_24h || priceData.btc_usdt_percent || 0
    
    return {
      total_market_cap: { usd: totalMarketCap },
      total_volume: { usd: totalVolume },
      market_cap_percentage: { btc: btcDominance },
      market_cap_change_percentage_24h_usd: marketCapChange,
      active_cryptocurrencies: pairs.length
    }
  } catch (error) {
    console.error('Error fetching global stats:', error)
    return {
      total_market_cap: { usd: 0 },
      total_volume: { usd: 0 },
      market_cap_percentage: { btc: 0 },
      market_cap_change_percentage_24h_usd: 0,
      active_cryptocurrencies: 0
    }
  }
}