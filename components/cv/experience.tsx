import { Briefcase } from "lucide-react"

export function CVExperience() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-cv-primary mb-4 pb-2 border-b-2 border-cv-accent flex items-center gap-2">
        <Briefcase className="w-6 h-6 text-cv-secondary" />
        Experiência Profissional
      </h2>

      <div className="space-y-6">
        <div className="bg-cv-neutral-bg p-4 rounded-lg">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-lg font-bold text-cv-primary">Local Quality Assurer (LQA)</h3>
              <p className="text-cv-secondary font-medium">Organização Mundial da Saúde (OMS)</p>
            </div>
            <div className="text-right text-sm text-cv-text-muted">
              <p>Beira, Marromeu e Caia</p>
            </div>
          </div>
          <ul className="list-disc list-inside space-y-1 text-cv-text ml-2">
            <li>Supervisão da execução e qualidade nas campanhas de vacinação</li>
            <li>Monitoramento de dados em tempo real para garantir precisão e integridade</li>
            <li>Organização e validação de documentos relacionados às campanhas</li>
            <li>Coordenação com equipas locais para assegurar conformidade com protocolos</li>
          </ul>
        </div>

        <div className="bg-cv-neutral-bg p-4 rounded-lg">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-lg font-bold text-cv-primary">Digitador e Assistente de Dados</h3>
              <p className="text-cv-secondary font-medium">Projetos Académicos</p>
            </div>
          </div>
          <ul className="list-disc list-inside space-y-1 text-cv-text ml-2">
            <li>Entrada, limpeza e gestão de dados para projetos de pesquisa</li>
            <li>Suporte técnico e colaboração com equipas de pesquisa académica</li>
            <li>Organização e manutenção de bases de dados</li>
            <li>Garantia de qualidade e precisão na entrada de dados</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
