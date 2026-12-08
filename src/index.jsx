import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App"

const LOADER_MIN_MS = 1000

function hideLoader() {
    try {
        const loader = document.getElementById("app-loader")
        if (!loader) return

        loader.classList.add("is-done")
        loader.addEventListener("transitionend", () => loader.remove(), { once: true })
        setTimeout(() => loader.remove(), 800)
    } catch (error) {
        console.error("[loader]", error)
    }
}

const root = createRoot(document.getElementById("root"))

root.render(<App />)
setTimeout(hideLoader, Math.max(0, LOADER_MIN_MS - performance.now()))
