"use client"

import { CVHeader } from "@/components/cv/header"
import { CVProfile } from "@/components/cv/profile"
import { CVExperience } from "@/components/cv/experience"
import { CVEducation } from "@/components/cv/education"
import { CVSkills } from "@/components/cv/skills"
import { CVLanguages } from "@/components/cv/languages"
import { CVInterests } from "@/components/cv/interests"
import { CVFooter } from "@/components/cv/footer"


export default function CVPage() {
  return (
    <div className="min-h-screen bg-cv-neutral-bg py-12 px-4 print:p-0">
   

      <div
        id="cv-content"
        className="max-w-[210mm] mx-auto bg-card rounded-xl shadow-cv print:shadow-none print:rounded-none"
      >
        <CVHeader />

        <main className="p-8 space-y-8">
          <CVProfile />
          <CVExperience />
          <CVEducation />
          <CVSkills />
          <CVLanguages />
          <CVInterests />
        </main>

        <CVFooter />
      </div>

      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </div>
  )
}
