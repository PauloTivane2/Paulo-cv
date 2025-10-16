import { GraduationCap, Calendar } from "lucide-react"

export function CVEducation() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-cv-primary mb-4 pb-2 border-b-2 border-cv-accent flex items-center gap-2">
        <GraduationCap className="w-6 h-6 text-cv-secondary" />
        Formação Académica
      </h2>

      <div className="space-y-4">
        <div className="bg-cv-neutral-bg p-4 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-cv-primary">Licenciatura em Engenharia Informática</h3>
              <p className="text-cv-secondary font-medium">Universidade Zambeze</p>
            </div>
            <div className="text-right text-sm text-cv-text-muted">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>2021 - Presente</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-cv-neutral-bg p-4 rounded-lg">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-cv-primary">Ensino Secundário (12ª Classe)</h3>
              <p className="text-cv-secondary font-medium">Escola Secundária Mateus Sansão Mutemba</p>
            </div>
            <div className="text-right text-sm text-cv-text-muted">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Conclusão em 2020</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
