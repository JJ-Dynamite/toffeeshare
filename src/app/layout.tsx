import './globals.css'
export const metadata = { title: 'ToffeeShare - Encrypted P2P File Transfer', description: 'Encrypted P2P file transfer' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="antialiased">{children}</body></html>)
}
