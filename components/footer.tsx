export function Footer() {
  return (
    <footer className="border-t bg-muted/50 mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold mb-3">CryptoTracker</h3>
            <p className="text-sm text-muted-foreground">
              Real-time cryptocurrency tracking with market data powered by CoinGecko API.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">API Documentation</a></li>
              <li><a href="#" className="hover:text-foreground">Market Data</a></li>
              <li><a href="#" className="hover:text-foreground">Price Alerts</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground">About</a></li>
              <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          © 2024 CryptoTracker. Data provided by CoinGecko.
        </div>
      </div>
    </footer>
  )
}