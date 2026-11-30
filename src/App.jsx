import { useEffect, useState } from "react"
import FunFacts from "./fun-facts/FunFacts"
import TravelJournal from "./travel-journal/TravelJournal"
import ChefClaude from "./chef-claude/ChefClaude"

// Para adicionar uma aula nova: crie a pasta em src/ e inclua um item aqui.
const projects = [
    { id: "fun-facts", label: "Fun Facts", Component: FunFacts },
    { id: "travel-journal", label: "Travel Journal", Component: TravelJournal },
    { id: "chef-claude", label: "Chef Claude", Component: ChefClaude },
]

const defaultProject = projects[0]

// O projeto aberto vem do hash da URL (ex.: #travel-journal),
// então dá para recarregar a página ou compartilhar o link direto.
function getProjectFromHash() {
    const id = window.location.hash.replace("#", "")
    return projects.find((project) => project.id === id) ?? defaultProject
}

export default function App() {
    const [current, setCurrent] = useState(getProjectFromHash)

    useEffect(() => {
        function handleHashChange() {
            setCurrent(getProjectFromHash())
        }

        window.addEventListener("hashchange", handleHashChange)
        return () => window.removeEventListener("hashchange", handleHashChange)
    }, [])

    useEffect(() => {
        document.title = `${current.label} | estudo-react`
    }, [current])

    const CurrentProject = current.Component

    return (
        <>
            <nav className="project-menu" aria-label="Projetos">
                <span className="project-menu-label">Projetos</span>
                <ul className="project-menu-list">
                    {projects.map((project) => (
                        <li key={project.id}>
                            <a
                                href={`#${project.id}`}
                                className={
                                    project.id === current.id
                                        ? "project-menu-link active"
                                        : "project-menu-link"
                                }
                                aria-current={project.id === current.id ? "page" : undefined}
                            >
                                {project.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <CurrentProject />
        </>
    )
}
