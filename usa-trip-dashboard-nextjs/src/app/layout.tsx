
export const metadata = { title: 'USA Trip Dashboard', description: 'Editable budget + itinerary for USA trip' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background antialiased">{children}</body>
    </html>
  );
}
