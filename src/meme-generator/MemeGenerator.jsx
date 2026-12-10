import "./meme-generator.css"

import HeaderMemeGenerator from "./HeaderMemeGenerator"
import MainMemeGenerator from "./MainMemeGenerator"

export default function MemeGenerator() {
    return (
        <div className="meme-generator">
            <HeaderMemeGenerator />
            <MainMemeGenerator />
        </div>
    )
}
