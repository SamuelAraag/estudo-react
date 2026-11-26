import "./travel-journal.css"
import Header from "./Header"
import Entry from "./Entry"

// Item default só para a página não abrir vazia — troque na próxima aula.
const defaultEntry = {
    country: "Brasil",
    mapsUrl: "https://www.google.com/maps/place/Chapada+Diamantina",
    title: "Chapada Diamantina",
    dates: "12 Jan, 2026 - 24 Jan, 2026",
    text: "Parque nacional no coração da Bahia, conhecido pelas trilhas, cachoeiras e poços de água cristalina, como o Poço Azul e a Cachoeira da Fumaça.",
}

export default function TravelJournal() {
    return (
        <div className="travel-journal">
            <Header />
            <main className="journal">
                <Entry {...defaultEntry} />
            </main>
        </div>
    )
}
