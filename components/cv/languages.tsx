import { Languages } from "lucide-react"

export function CVLanguages() {
  const languages = [
    { name: "Português", level: "Fluente" },
    { name: "Inglês", level: "Fluente" },
    { name: "Cena", level: "Intermédio" },
    { name: "Ndau", level: "Intermédio" },
  ]

  const levelToPercent = (level: string) => {
    switch (level) {
      case "Fluente":
        return 100
      case "Intermédio":
        return 65
      case "Básico":
        return 30
      default:
        return 0
    }
  }

  return (
    <div className="mt-6 w-full">
      <h3 className="font-semibold text-cv-primary mb-4 flex items-center gap-2 text-lg">
        <Languages className="w-5 h-5 text-cv-secondary" />
        Idiomas
      </h3>

      <div className="flex flex-col gap-3 w-full">
        {languages.map((lang) => {
          const percent = levelToPercent(lang.level)
          return (
            <div key={lang.name} className="w-full">
              <div className="flex justify-between mb-1 items-center">
                <span className="font-medium text-cv-primary text-sm">{lang.name}</span>
                <span className="text-gray-600 text-sm">{percent}%</span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-3 bg-cv-primary rounded-full transition-all duration-700"
                  style={{ width: `${percent}%` }}
                ></div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
