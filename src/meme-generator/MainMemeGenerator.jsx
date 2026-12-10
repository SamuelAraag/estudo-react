import { useState, useEffect } from 'react';

export default function MainMemeGenerator() {
    const [meme, setMeme] = useState({
        url: "https://i.imgflip.com/1bij.jpg"
    });

    //como declarar o useEffect
    //useEffect com callback function gera loop
    // use o array
    const [count, setCount] = useState(0);
    const [allMeme, setAllMeme] = useState([]);
    useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(res => res.json())
            .then(data => {
                setAllMeme(data.data.memes);
            });

    }, [count]);

    function getMemeImage() {
        let randomNumber = Math.floor(Math.random() * allMeme.length);
        const newMemeUrl = allMeme[randomNumber].url;
        setMeme(prevItem => ({
            ...prevItem, 
            url: newMemeUrl
        }))
    }

    return (
        <main className="meme-main">
            <section className="meme-panel">
                <h1 className="meme-title">Create your meme</h1>
                <p className="meme-lead">Write the top and bottom text, then pick a new image.</p>

                <div className="meme-form">
                    <button className="meme-button" type="button" onClick={getMemeImage}>
                        Get a new image
                    </button>
                </div>
            </section>

            <section className="meme-panel meme-preview">
                <span className="meme-eyebrow">Preview</span>
                <div className="meme">
                    <img src={meme.url} alt="Meme" />
                </div>
            </section>
        </main>
    )
}
