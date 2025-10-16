import Image from "next/image"
import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react"

export function CVHeader() {
  return (
    <header className="bg-cv-primary text-cv-white p-8 rounded-t-xl print:rounded-none">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-cv-accent flex-shrink-0">
          <Image src="/profile-photo.jpg" alt="Paulo Babucho Issaca Tivane" fill className="object-cover" priority />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold mb-2">Paulo Babucho Issaca Tivane</h1>
          <p className="text-xl text-cv-accent mb-4">Engenheiro Informático</p>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-cv-secondary" />
              <span>tivanepaulo2@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-cv-secondary" />
              <span>(+258) [adicionar número]</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cv-secondary" />
              <span>Beira, Moçambique</span>
            </div>
            <div className="flex items-center gap-2">
              <Linkedin className="w-4 h-4 text-cv-secondary" />
              <a
                href="https://www.linkedin.com/in/paulo-babucho-issaca-tivane-542b24363"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cv-accent transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Github className="w-4 h-4 text-cv-secondary" />
              <a
                href="https://github.com/paulotivane2"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cv-accent transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
