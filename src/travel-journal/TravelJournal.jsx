//importa o css - No react + vite não encontra os arquivos automaticamente, precisa do import
import "./travel-journal.css"

//importa o header e o entry (componente de cada item da lista)
import Header from "./Header"
import Entry from "./Entry"

//importa as imagens dos lugares, baixados dentro do projeto
import mountFuji from "./assets/SG010_6.webp"
import christTheRedeemer from "./assets/christ-the-redeemer.jpg"
import eiffelTower from "./assets/eiffel-tower.jpg"
import machuPicchu from "./assets/machu-picchu.jpg"
import colosseum from "./assets/colosseum.jpg"
import tajMahal from "./assets/taj-mahal.jpg"

//lista dos lugares
const entries = [
    {
        id: 1,
        country: "Japan",
        imageUrl: mountFuji,
        mapsUrl: "https://maps.app.goo.gl/TMeptVvhfCk3FvBf9",
        title: "Mount Fuji",
        dates: "12 Jan, 2026 - 24 Jan, 2026",
        text: "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists",
    },
    {
        id: 2,
        country: "Brazil",
        imageUrl: christTheRedeemer,
        mapsUrl: "https://www.google.com/maps/place/Christ+the+Redeemer",
        title: "Christ the Redeemer",
        dates: "03 Feb, 2026 - 10 Feb, 2026",
        text: "Standing 30 meters tall on top of Corcovado mountain, Christ the Redeemer overlooks the city of Rio de Janeiro. Completed in 1931, it was named one of the New Seven Wonders of the World in 2007.",
    },
    {
        id: 3,
        country: "France",
        imageUrl: eiffelTower,
        mapsUrl: "https://www.google.com/maps/place/Eiffel+Tower",
        title: "Eiffel Tower",
        dates: "15 Mar, 2026 - 22 Mar, 2026",
        text: "Built for the 1889 World's Fair, the Eiffel Tower is 330 meters tall and was the tallest man-made structure in the world for 41 years. Today it is the most visited paid monument in the world.",
    },
    {
        id: 4,
        country: "Peru",
        imageUrl: machuPicchu,
        mapsUrl: "https://www.google.com/maps/place/Machu+Picchu",
        title: "Machu Picchu",
        dates: "05 May, 2026 - 14 May, 2026",
        text: "Machu Picchu is a 15th-century Inca citadel set high in the Andes mountains at 2,430 meters. It was rediscovered in 1911 and is a UNESCO World Heritage Site since 1983.",
    },
    {
        id: 5,
        country: "Italy",
        imageUrl: colosseum,
        mapsUrl: "https://www.google.com/maps/place/Colosseum",
        title: "Colosseum",
        dates: "20 Jul, 2026 - 28 Jul, 2026",
        text: "The Colosseum is the largest ancient amphitheatre ever built, completed in 80 AD. It could hold between 50,000 and 80,000 spectators, who came to watch gladiator fights and public spectacles.",
    },
    {
        id: 6,
        country: "India",
        imageUrl: tajMahal,
        mapsUrl: "https://www.google.com/maps/place/Taj+Mahal",
        title: "Taj Mahal",
        dates: "10 Sep, 2026 - 18 Sep, 2026",
        text: "The Taj Mahal is an ivory-white marble mausoleum in Agra, built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal. Construction began in 1632 and took around 20 years.",
    },
]

//função
export default function TravelJournal() {

    //cria os entryElements, que contem um elemento Entry pra cada item da lista. Usamos o método de array .map()
    const entryElements = entries.map((entry) => (

        //O component Entry que vai ser usado no return
        //O entry.id é importante para ter unicidade pra cada elemento
        <Entry key={entry.id} {...entry} /> //o operador de propagação é equivalente a passar todas as propriedades do objeto
    ))

    //dentro do entryElements vai ter algo como
    //<Entry key={1} country="Japan" title="Mount Fuji" {...} />
    //<Entry key={2} country="Brazil" title="Christ the Redeemer" {...} />

    return (
        <div className="travel-journal">
            <Header />
            <main className="journal">
                {entryElements} 
            </main>
        </div>
    )
}
