import { Languages } from "lucide-react"

export function CVLanguages() {
  const languages = [
    { name: "Português", level: "Fluente" },
    { name: "Inglês", level: "Fluente" },
    { name: "Cena", level: "Intermédio" },
    { name: "Ndau", level: "Intermédio" },
  ]

  // Mapeia nível para número de pontos preenchidos e percentual
  const levelToDots = (level: string) => {
    switch (level) {
      case "Fluente":
        return { dots: 5, percent: 100 }
      case "Intermédio":
        return { dots: 3, percent: 65 }
      case "Básico":
        return { dots: 1, percent: 30 }
      default:
        return { dots: 0, percent: 0 }
    }
  }

  return (
    <div className="mt-6">
      <h3 className="font-semibold text-cv-primary mb-4 flex items-center gap-2 text-lg">
        <Languages className="w-5 h-5 text-cv-secondary" />
        Idiomas
      </h3>

      <div className="flex flex-col gap-2">
        {languages.map((lang) => {
          const { dots, percent } = levelToDots(lang.level)
          return (
            <div key={lang.name} className="flex items-center justify-between w-full">
              <span className="font-medium text-cv-primary text-sm">{lang.name}</span>
              
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                        i < dots ? "bg-cv-primary" : "bg-cv-primary/30"
                      }`}
                    ></span>
                  ))}
                </div>
                <span className="text-sm text-gray-600">{percent}%</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
