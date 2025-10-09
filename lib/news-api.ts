// Using CoinGecko API for crypto news (free, no API key required)
const BASE_URL = 'https://api.coingecko.com/api/v3'

export interface NewsArticle {
  id: string
  title: string
  description: string
  url: string
  published_at: string
  source: string
  thumb_2x?: string
}

export async function fetchCryptoNews(): Promise<NewsArticle[]> {
  try {
    const response = await fetch('/api/news')
    const data = await response.json()
    
    return data.Data?.map((article: any) => ({
      id: article.id,
      title: article.title,
      description: article.body?.substring(0, 200) + '...' || '',
      url: article.url,
      published_at: new Date(article.published_on * 1000).toISOString(),
      source: article.source_info.name,
      thumb_2x: article.imageurl
    })) || []
  } catch (error) {
    console.error('Error fetching crypto news:', error)
    return []
  }
}

export async function fetchTrendingCoins() {
  try {
    const response = await fetch('/api/trending')
    const data = await response.json()
    return data.coins?.slice(0, 10) || []
  } catch (error) {
    console.error('Error fetching trending coins:', error)
    return []
  }
}