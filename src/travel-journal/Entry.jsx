export default function Entry({ country, mapsUrl, title, dates, text }) {
    return (
        <article className="entry">
            <div className="entry-location">
                <span className="entry-country">{country}</span>
                <a href={mapsUrl} target="_blank" rel="noreferrer">
                    View on Google Maps
                </a>
            </div>
            <h2 className="entry-title">{title}</h2>
            <p className="entry-dates">{dates}</p>
            <p className="entry-text">{text}</p>
        </article>
    )
}
