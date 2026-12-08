import { useLayoutEffect, useRef } from "react"

const REPO_URL = "https://github.com/SamuelAraag/estudo-react"

function Logo() {
    return (
        <svg className="app-logo" viewBox="0 0 28 28" aria-hidden="true">
            <rect x="1" y="1" width="26" height="26" rx="7" className="app-logo-box" />
            <path d="M11 9.5 6.5 14l4.5 4.5M17 9.5l4.5 4.5-4.5 4.5" className="app-logo-mark" />
        </svg>
    )
}

export default function ProjectMenu({ projects, currentId }) {
    const listRef = useRef(null)
    const indicatorRef = useRef(null)
    const hasMeasuredRef = useRef(false)

    useLayoutEffect(() => {
        const list = listRef.current
        const indicator = indicatorRef.current

        function moveIndicator(animate) {
            try {
                const active = list.querySelector('[aria-current="page"]')
                if (!active) return

                const listBox = list.getBoundingClientRect()
                const box = active.getBoundingClientRect()
                const vertical = getComputedStyle(list).flexDirection === "column"

                if (!animate) indicator.style.transition = "none"
                indicator.style.transform = vertical
                    ? `translateY(${box.top - listBox.top}px) scaleY(${box.height / 100})`
                    : `translateX(${box.left - listBox.left}px) scaleX(${box.width / 100})`
                if (!animate) {
                    indicator.getBoundingClientRect()
                    indicator.style.transition = ""
                }

                active.scrollIntoView({ block: "nearest", inline: "nearest" })
            } catch (error) {
                console.error("[menu]", error)
            }
        }

        moveIndicator(hasMeasuredRef.current)
        hasMeasuredRef.current = true

        function handleResize() {
            moveIndicator(false)
        }

        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [currentId])

    return (
        <nav className="app-menu" aria-label="Projetos do curso">
            <a className="app-brand" href={`#${projects[0].id}`}>
                <Logo />
                <span className="app-brand-text">
                    <span className="app-brand-name">Estudo React</span>
                    <span className="app-brand-sub">Projetos do curso de React</span>
                </span>
            </a>

            <div className="app-menu-scroller">
                <ul className="app-menu-list" ref={listRef}>
                    <li className="app-menu-indicator" ref={indicatorRef} aria-hidden="true" />
                    {projects.map((project, index) => (
                        <li key={project.id}>
                            <a
                                href={`#${project.id}`}
                                className="app-menu-link"
                                aria-current={project.id === currentId ? "page" : undefined}
                            >
                                <span className="app-menu-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span>{project.label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="app-menu-end">
                <a className="app-repo-link" href={REPO_URL} target="_blank" rel="noopener noreferrer">
                    by Samuel Araag<span className="sr-only">, código no GitHub, abre em nova aba</span>
                </a>
            </div>
        </nav>
    )
}
