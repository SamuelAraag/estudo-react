import { useEffect, useRef, useState } from "react"

import FunFacts from "./fun-facts/FunFacts"
import TravelJournal from "./travel-journal/TravelJournal"
import ChefClaude from "./chef-claude/ChefClaude"
import MemeGenerator from "./meme-generator/MemeGenerator"

import ProjectMenu from "./ProjectMenu"
import NovidadeModal from "./NovidadeModal"

const projects = [
    { id: "fun-facts",      label: "Fun Facts",         Component: FunFacts },
    { id: "travel-journal", label: "Travel Journal",    Component: TravelJournal },
    { id: "chef-claude",    label: "Chef Claude",       Component: ChefClaude },
    { id: "meme-generator", label: "Meme Generator",    Component: MemeGenerator }
]

const defaultProject = projects[0]

function getProjectFromHash() {
    const id = window.location.hash.replace("#", "")
    return projects.find((project) => project.id === id) ?? defaultProject
}

function getIndex(project) {
    return projects.indexOf(project)
}

export default function App() {
    const [current, setCurrent] = useState(getProjectFromHash)
    const [direction, setDirection] = useState(0)
    const currentRef = useRef(current)
    const contentRef = useRef(null)
    const isFirstRenderRef = useRef(true)

    useEffect(() => {
        function handleHashChange() {
            try {
                const next = getProjectFromHash()
                const previous = currentRef.current
                if (next === previous) return

                currentRef.current = next
                setDirection(Math.sign(getIndex(next) - getIndex(previous)))
                setCurrent(next)
            } catch (error) {
                console.error("[menu]", error)
            }
        }

        window.addEventListener("hashchange", handleHashChange)
        return () => window.removeEventListener("hashchange", handleHashChange)
    }, [])

    useEffect(() => {
        document.title = `${current.label} | Estudo React`

        if (isFirstRenderRef.current) {
            isFirstRenderRef.current = false
            return
        }

        window.scrollTo({ top: 0 })
        contentRef.current?.focus({ preventScroll: true })
    }, [current])

    function handleSkipToContent(event) {
        try {
            event.preventDefault()
            contentRef.current?.focus()
        } catch (error) {
            console.error("[menu]", error)
        }
    }

    const CurrentProject = current.Component
    const enterClass =
        direction > 0 ? "app-content enter-next" : direction < 0 ? "app-content enter-prev" : "app-content"

    return (
        <>
            <a className="skip-link" href="#conteudo" onClick={handleSkipToContent}>
                Pular para o conteúdo
            </a>
            <ProjectMenu projects={projects} currentId={current.id} />
            <div
                id="conteudo"
                key={current.id}
                ref={contentRef}
                className={enterClass}
                tabIndex={-1}
            >
                <CurrentProject />
            </div>
            <NovidadeModal />
        </>
    )
}
