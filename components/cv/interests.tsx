import { Music, Tv, Lightbulb } from "lucide-react"

export function CVInterests() {
  const interests = [
    {
      icon: Music,
      title: "Música",
      description: "Plutónio, Matuê, Eminem",
    },
    {
      icon: Tv,
      title: "Animes",
      description: "One Piece, Naruto, Attack on Titan",
    },
    {
      icon: Lightbulb,
      title: "Tecnologia",
      description: "Inovação e Desenvolvimento",
    },
  ]

  return (
    <section>
      <h2 className="text-2xl font-bold text-cv-primary mb-4 pb-2 border-b-2 border-cv-accent">Interesses</h2>

      <div className="grid md:grid-cols-3 gap-4">
        {interests.map((interest) => {
          const Icon = interest.icon
          return (
            <div key={interest.title} className="bg-cv-neutral-bg p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-5 h-5 text-cv-secondary" />
                <h3 className="font-bold text-cv-primary">{interest.title}</h3>
              </div>
              <p className="text-sm text-cv-text">{interest.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
