export default function Amenities() {
  const amenities = [
    {
      icon: "🏊",
      name: "Olympic Pool",
      description: "State-of-the-art swimming facilities with heated water",
    },
    {
      icon: "🍽️",
      name: "Fine Dining",
      description: "Michelin-starred restaurants and bars",
    },
    {
      icon: "💆",
      name: "Spa & Wellness",
      description: "Full-service spa with world-class treatments",
    },
    {
      icon: "🏋️",
      name: "Fitness Center",
      description: "Modern gym with personal training services",
    },
    {
      icon: "🎭",
      name: "Entertainment",
      description: "Live performances and cultural events",
    },
    {
      icon: "📚",
      name: "Business Center",
      description: "Fully equipped conference and meeting facilities",
    },
  ]

  return (
    <section id="amenities" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            World-Class <span className="text-primary">Amenities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Indulge in our comprehensive range of facilities designed for your comfort and enjoyment
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {amenities.map((amenity, idx) => (
            <div
              key={idx}
              className="p-8 bg-muted/50 rounded-xl hover:bg-muted transition-colors text-center space-y-4"
            >
              <div className="text-5xl">{amenity.icon}</div>
              <h3 className="text-xl font-bold text-foreground">{amenity.name}</h3>
              <p className="text-muted-foreground">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
