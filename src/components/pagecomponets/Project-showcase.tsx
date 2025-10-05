import BrowserPreview from '@/components/pagecomponets/BrowserPreview'

export default function BrowserPreviewDemo() {
  const portfolioUrls = [
    "https://portfolio-assets-vercel-v1.vercel.app/",
    "https://netlify.com"
  ];

  return (
    <div 
      className="min-h-screen p-4 sm:p-8" 
      style={{ 
        background: 'radial-gradient(ellipse at top, rgb(16,24,40) 0%, rgb(12,20,36) 50%, rgb(8,16,32) 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          {/* Responsive Grid Section */}
          <div>
            <h2 className="text-3xl font-semibold mb-6 text-center text-[rgb(116,129,250)] lg:text-5xl">Projects</h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="transform hover:scale-[1.02] transition-transform duration-300">
                <BrowserPreview 
                  urls={[portfolioUrls[0]]}
                  width="100%"
                  height={400}
                />
              </div>
              <div className="transform hover:scale-[1.02] transition-transform duration-300">
                <BrowserPreview 
                  urls={[portfolioUrls[1]]}
                  width="100%"
                  height={400}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}