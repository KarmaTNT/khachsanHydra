export default function Rooms() {
  const rooms = [
    {
      id: 1,
      name: "Deluxe Room",
      price: "$250",
      image: "/luxury-deluxe-hotel-room.jpg",
      features: ["King Bed", "City View", "Marble Bathroom", "Premium Amenities"],
    },
    {
      id: 2,
      name: "Suite",
      price: "$450",
      image: "/luxury-suite-hotel-room.jpg",
      features: ["Living Area", "Panoramic View", "Jacuzzi", "Concierge Service"],
    },
    {
      id: 3,
      name: "Presidential Suite",
      price: "$800",
      image: "/luxury-presidential-suite-hotel.jpg",
      features: ["Private Pool", "Chef Kitchen", "Spa", "Personal Butler"],
    },
  ]

  return (
    <section id="rooms" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Our <span className="text-primary">Rooms</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our exquisite collection of rooms and suites, each designed for ultimate comfort and luxury
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
            >
              <img src={room.image || "/placeholder.svg"} alt={room.name} className="w-full h-64 object-cover" />
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-foreground">{room.name}</h3>
                <p className="text-2xl font-bold text-primary">{room.price}/night</p>
                <ul className="space-y-2">
                  {room.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold">
                  Book Room
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
