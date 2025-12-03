"use client"

import { Play } from "lucide-react"
import { useState } from "react"

const songs = [
  {
    id: 1,
    title: "Echoes of Tomorrow",
    artist: "Artist Name",
    image: "/album-art-vibrant-teal.jpg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "3:45",
  },
  {
    id: 2,
    title: "Luminous Dreams",
    artist: "Artist Name",
    image: "/album-art-golden.jpg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "4:12",
  },
  {
    id: 3,
    title: "Infinite Horizons",
    artist: "Artist Name",
    image: "/album-art-ocean.jpg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "3:58",
  },
  {
    id: 4,
    title: "Harmony Within",
    artist: "Artist Name",
    image: "/album-art-serene-landscape.jpg",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: "4:23",
  },
]

export default function SongsSection() {
  const [playingId, setPlayingId] = useState<number | null>(null)
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null)

  const handlePlayPause = (id: number, audioUrl: string) => {
    if (playingId === id) {
      currentAudio?.pause()
      setPlayingId(null)
    } else {
      currentAudio?.pause()
      const audio = new Audio(audioUrl)
      audio.play()
      setCurrentAudio(audio)
      setPlayingId(id)
    }
  }

  return (
    <section id="songs" className="w-full py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Featured Songs</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            Explore the latest releases and fan favorites from the artist collection
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {songs.map((song) => (
            <div
              key={song.id}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={song.image || "/placeholder.svg"}
                  alt={song.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <button
                  onClick={() => handlePlayPause(song.id, song.audioUrl)}
                  className="absolute inset-0 flex items-center justify-center bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Play className="w-6 h-6 text-primary-foreground fill-primary-foreground ml-1" />
                  </div>
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-foreground line-clamp-1 mb-1">{song.title}</h3>
                <p className="text-sm text-foreground/70 mb-3">{song.artist}</p>
                <a
                  href={song.audioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 font-semibold text-sm transition-colors"
                >
                  Listen on Spotify →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
