import { Code2 } from "lucide-react"

export function CVSkills() {
  const technicalSkills = {
    os: ["Windows", "Linux"],
    web: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
    tools: ["Git", "npm", "Visual Studio Code"],
  }

  const softSkills = ["Comunicação", "Trabalho em Equipa", "Organização", "Resolução de Problemas", "Proatividade"]

  return (
    <section>
      <h2 className="text-2xl font-bold text-cv-primary mb-4 pb-2 border-b-2 border-cv-accent flex items-center gap-2">
        <Code2 className="w-6 h-6 text-cv-secondary" />
        Competências
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-bold text-cv-primary mb-3">Competências Técnicas</h3>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-cv-text-muted mb-1">Sistemas Operativos</p>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.os.map((skill) => (
                  <span key={skill} className="bg-cv-secondary text-cv-white px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-cv-text-muted mb-1">Desenvolvimento Web</p>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.web.map((skill) => (
                  <span key={skill} className="bg-cv-secondary text-cv-white px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-cv-text-muted mb-1">Ferramentas</p>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.tools.map((skill) => (
                  <span key={skill} className="bg-cv-secondary text-cv-white px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-cv-primary mb-3">Habilidades Interpessoais</h3>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span key={skill} className="bg-cv-accent text-cv-primary px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
