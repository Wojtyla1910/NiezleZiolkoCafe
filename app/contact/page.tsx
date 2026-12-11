import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Kontakt – projekt koncepcyjny Webbly',
  description: 'Podstrona kontaktowa w projekcie koncepcyjnym Webbly. To nie jest oficjalna strona lokalu.',
}

export default function ContactPage() {
  return (
    <main>
      {/* Page Header */}
      <section className="bg-herb-dark text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">Skontaktuj Się z Nami</h1>
          <p className="text-warm-cream mt-2">Chętnie odpowiemy na Twoje pytania</p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-warm-cream">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-herb-dark mb-8">
                Informacje Kontaktowe
              </h2>

              <div className="space-y-6 mb-8">
                <div className="bg-herb-light p-4 rounded-lg">
                  <h3 className="font-bold text-herb-dark mb-2">Projekt koncepcyjny</h3>
                  <p className="text-herb-dark">
                    Ta strona to projekt koncepcyjny przygotowany przez Webbly z własnej inicjatywy. Nie jest oficjalną stroną lokalu, dlatego nie podajemy tu adresu, telefonu ani e-maila.
                  </p>
                  <a href="https://webblystudio.pl/" className="inline-block mt-2 text-herb-dark hover:text-herb-green font-semibold underline underline-offset-2">
                    Zobacz webblystudio.pl →
                  </a>
                </div>

                <div>
                  <h3 className="font-bold text-herb-dark mb-2">Godziny Otwarcia</h3>
                  <p className="text-gray-600">
                    Poniedziałek - Piątek: 10:00 - 17:00<br />
                    Sobota: 10:00 - 15:00<br />
                    Niedziela: 10:00 - 15:00
                  </p>
                </div>

                <div className="bg-herb-light p-4 rounded-lg">
                  <p className="text-herb-dark font-semibold">
                    Formularz obok działa tylko pokazowo – nie wysyła wiadomości.
                  </p>
                </div>

              </div>

            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-herb-dark mb-8">
                Wyślij Nam Wiadomość
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
