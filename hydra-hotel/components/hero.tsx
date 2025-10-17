export default function Hero() {
  return (
    <section className="pt-20 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted to-background">
      <div className="max-w-7xl mx-auto text-center">
        <div className="space-y-6">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Welcome to <span className="text-primary">Hydra</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Experience unparalleled luxury and sophistication at our premier 5-star destination
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold text-lg">
              Reserve Your Stay
            </button>
            <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors font-semibold text-lg">
              Explore More
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-2xl">
          <img src="/luxury-hotel-lobby-with-elegant-design.jpg" alt="Hydra Hotel Lobby" className="w-full h-auto object-cover" />
        </div>
      </div>
    </section>
  )
}
