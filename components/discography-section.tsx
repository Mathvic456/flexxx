"use client"

const albums = [
  {
    id: 1,
    title: "Ethereal Waves",
    year: 2023,
    tracks: 12,
    image: "/album-cover-ethereal-purple.jpg",
  },
  {
    id: 2,
    title: "Neon Sunrise",
    year: 2022,
    tracks: 11,
    image: "/album-cover-neon-orange.jpg",
  },
  {
    id: 3,
    title: "Cosmic Echoes",
    year: 2021,
    tracks: 13,
    image: "/album-cover-cosmic-space.jpg",
  },
  {
    id: 4,
    title: "Velvet Dreams",
    year: 2020,
    tracks: 10,
    image: "/album-cover-velvet-red.jpg",
  },
]

export default function DiscographySection() {
  return (
    <section id="discography" className="w-full py-20 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Discography</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            A collection of albums and EPs that showcase the artist's evolution and creative journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {albums.map((album) => (
            <div
              key={album.id}
              className="group bg-background rounded-xl overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={album.image || "/placeholder.svg"}
                  alt={album.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <a href="#" className="text-accent font-semibold hover:text-accent/80 transition-colors">
                    View Album →
                  </a>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-foreground text-lg mb-2 text-balance">{album.title}</h3>
                <div className="flex justify-between text-sm text-foreground/70">
                  <span>{album.year}</span>
                  <span>{album.tracks} tracks</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
