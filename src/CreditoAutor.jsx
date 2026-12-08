const autor = {
    nome: "Samuel Araag",
    iniciais: "SA",
    link: "https://github.com/SamuelAraag/estudo-react",
    destino: "GitHub",
}

const rotulo = `${autor.nome}, ${autor.destino}, abre em nova aba`

export default function CreditoAutor({ variante = "linha", className = "" }) {
    if (variante === "cartao") {
        return (
            <section className={`credito-cartao ${className}`} aria-label="Autor">
                <p className="credito-cartao__titulo" lang="en">by</p>
                <ul className="credito-cartao__lista">
                    <li>
                        <a
                            className="credito-cartao__autor"
                            href={autor.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={rotulo}
                        >
                            <span className="credito-cartao__avatar" aria-hidden="true">{autor.iniciais}</span>
                            <span className="credito-cartao__texto">
                                <span className="credito-cartao__nome">{autor.nome}</span>
                                <span className="credito-cartao__destino">{autor.destino}</span>
                            </span>
                            <svg className="credito-cartao__externo" viewBox="0 0 16 16" aria-hidden="true">
                                <path d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z" />
                                <path d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z" />
                            </svg>
                        </a>
                    </li>
                </ul>
            </section>
        )
    }

    return (
        <p className={`credito-autores ${className}`}>
            <span className="credito-autores__autor">
                <span className="credito-autores__by" lang="en">by</span>
                <a href={autor.link} target="_blank" rel="noopener noreferrer" aria-label={rotulo}>
                    {autor.nome}
                </a>
            </span>
        </p>
    )
}
