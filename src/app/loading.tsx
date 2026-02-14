export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-royal-green to-emerald-800">
      <div className="text-center text-cream-white">
        <div className="w-20 h-20 mx-auto mb-6 relative">
          <div className="w-20 h-20 border-4 border-cream-white/30 rounded-full"></div>
          <div className="w-20 h-20 border-4 border-cream-white border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
        </div>
        <h2 className="text-3xl font-playfair font-bold mb-2">Manak Paan Palace</h2>
        <p className="text-cream-white/80 text-lg">Loading premium experience...</p>
        <div className="mt-4 flex justify-center space-x-2">
          <div className="w-2 h-2 bg-cream-white rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-cream-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-cream-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  );
}
