import { Music, Tv, Lightbulb } from "lucide-react"

export function CVInterests() {
  const interests = [
    {
      icon: Lightbulb,
      title: "Inovação Tecnológica",
      description: "Exploração de novas tecnologias, automação e soluções digitais eficientes",
    },
    {
      icon: Tv,
      title: "Aprendizado Contínuo",
      description: "Cursos online, workshops e conferências para atualização profissional",
    },
    {
      icon: Music,
      title: "Comunicação e Liderança",
      description: "Desenvolvimento de soft skills e trabalho em equipe para projetos de alto impacto",
    },
  ]

  return (
    <section>
      <h2 className="text-2xl font-bold text-cv-primary mb-4 pb-2 border-b-2 border-cv-accent">
        Interesses Profissionais
      </h2>

      <div className="grid md:grid-cols-3 gap-4">
        {interests.map((interest) => {
          const Icon = interest.icon
          return (
            <div key={interest.title} className="bg-cv-neutral-bg p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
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
