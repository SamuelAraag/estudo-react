import { useEffect, useRef } from "react"
import chefLogo from "./chef-claude/assets/chef-icon.svg"

const STORAGE_KEY = "estudo-react:novidade:chef-claude-ia"
const DELAY_MS = 3000

function hasSeen() {
    try {
        return localStorage.getItem(STORAGE_KEY) === "1"
    } catch (error) {
        console.error("[novidade]", error)
        return false
    }
}

function markSeen() {
    try {
        localStorage.setItem(STORAGE_KEY, "1")
    } catch (error) {
        console.error("[novidade]", error)
    }
}

export default function NovidadeModal() {
    const dialogRef = useRef(null)

    useEffect(() => {
        if (hasSeen()) return undefined

        const timer = setTimeout(() => {
            try {
                const dialog = dialogRef.current
                if (!dialog || dialog.open || document.querySelector("dialog[open]")) return
                dialog.showModal()
                document.body.style.overflow = "hidden"
                markSeen()
            } catch (error) {
                console.error("[novidade]", error)
            }
        }, DELAY_MS)

        return () => clearTimeout(timer)
    }, [])

    function close(afterClose) {
        try {
            const dialog = dialogRef.current
            if (!dialog?.open) return

            const finish = () => {
                dialog.classList.remove("is-closing")
                dialog.close()
                document.body.style.overflow = ""
                afterClose?.()
            }

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                finish()
                return
            }

            dialog.classList.add("is-closing")
            setTimeout(finish, 200)
        } catch (error) {
            console.error("[novidade]", error)
        }
    }

    function handleCancel(event) {
        event.preventDefault()
        close()
    }

    function handleBackdropClick(event) {
        if (event.target === dialogRef.current) close()
    }

    function handleTry() {
        close(() => {
            window.location.hash = "chef-claude"
        })
    }

    return (
        <dialog
            ref={dialogRef}
            className="novidade"
            aria-labelledby="novidade-titulo"
            aria-describedby="novidade-texto"
            onCancel={handleCancel}
            onClick={handleBackdropClick}
        >
            <button className="novidade-fechar" type="button" aria-label="Fechar" onClick={() => close()}>
                ×
            </button>

            <div className="novidade-previa" aria-hidden="true">
                <div className="novidade-previa-topo">
                    <img src={chefLogo} alt="" />
                    Chef Claude
                </div>
                <div className="novidade-previa-chips">
                    <span>chicken</span>
                    <span>rice</span>
                    <span>tomato</span>
                    <span>onion</span>
                </div>
                <div className="novidade-previa-receita">
                    <b>Chef Claude recommends</b>
                    <i />
                    <i />
                    <i />
                </div>
            </div>

            <div className="novidade-corpo">
                <span className="novidade-selo">Novidade</span>
                <h2 id="novidade-titulo">Chef Claude agora usa IA</h2>
                <p id="novidade-texto">
                    Adicione os ingredientes que você tem em casa e a IA monta uma receita com eles, com
                    quantidades e modo de preparo. Se não gostar, é só pedir outra.
                </p>
                <div className="novidade-acoes">
                    <button className="novidade-botao novidade-botao-principal" type="button" onClick={handleTry}>
                        Experimentar o Chef Claude
                    </button>
                    <button className="novidade-botao novidade-botao-secundario" type="button" onClick={() => close()}>
                        Agora não
                    </button>
                </div>
            </div>
        </dialog>
    )
}
