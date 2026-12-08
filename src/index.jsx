import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App"

function hideLoader() {
    try {
        const loader = document.getElementById("app-loader")
        if (!loader) return

        loader.classList.add("is-done")
        loader.addEventListener("transitionend", () => loader.remove(), { once: true })
        setTimeout(() => loader.remove(), 600)
    } catch (error) {
        console.error("[loader]", error)
    }
}

const root = createRoot(document.getElementById("root"))

root.render(<App />)
requestAnimationFrame(() => requestAnimationFrame(hideLoader))
