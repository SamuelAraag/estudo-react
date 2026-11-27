export default function Entry({ country, mapsUrl, title, dates, text, imageUrl }) {
    return (
        <article className="entry">
            <img className="entry-image" src={imageUrl} alt={title} />
            <div className="entry-info">
                <div className="entry-location">
                    <span className="entry-country">
                        <span className="entry-pin" aria-hidden="true">📍</span>
                        {country}
                    </span>
                    <a href={mapsUrl} target="_blank" rel="noreferrer">
                        View on Google Maps
                    </a>
                </div>
                <h2 className="entry-title">{title}</h2>
                <p className="entry-dates">{dates}</p>
                <p className="entry-text">{text}</p>
            </div>
        </article>
    )
}
