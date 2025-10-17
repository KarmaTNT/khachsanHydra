export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src="/luxury-hotel-room.png" alt="Hydra Hotel Room" className="w-full h-auto object-cover" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
              About <span className="text-primary">Hydra</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hydra Hotel stands as a beacon of luxury and elegance, offering an unforgettable experience to discerning
              travelers from around the world. Our commitment to excellence is reflected in every detail, from our
              meticulously designed rooms to our world-class dining establishments.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With over two decades of hospitality excellence, we pride ourselves on delivering personalized service
              that exceeds expectations. Each guest is treated as a valued member of our extended family.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Luxury Rooms</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">20+</p>
                <p className="text-sm text-muted-foreground">Years Excellence</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">5★</p>
                <p className="text-sm text-muted-foreground">Star Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
