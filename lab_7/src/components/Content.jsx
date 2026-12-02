import { Component, createRef } from "react";
import Image from "./Image.jsx";

const IMAGE_SRC = "https://cdn.sanity.io/images/nxpteyfv/goguides/e3115b9ee7040c9515b8b45dbedbd82b0b709ddb-1600x1066.jpg";
const IMAGE_ALT = "Панорама міста Гайдельберг";
const IMAGE_LINK = "https://www.heidelberg.de";
const DEFAULT_WIDTH = 600;
const MIN_WIDTH = 100;
const WIDTH_STEP = 50;

const hobbies = [
    "Програмування мікроконтролерів",
    "Віртуальна реальність (VR)",
    "3D-моделювання",
    "Футбол",
    "Комп'ютерні ігри",
];

const films = [
    "\"Сьомий син\", 2014",
    "\"Людина-павук Абсолютно новий день\", 2026",
    "\"Засновник\", 2016",
];

const colorSchemes = {
    0: [
        { background: "#1ef02b", text: "#000000" },
        { background: "#ff8c00", text: "#ffffff" },
    ],
    1: [
        { background: "#0000ff", text: "#ffffff" },
        { background: "#ffff00", text: "#000000" },
    ],
};

class Content extends Component {
    constructor(props) {
        super(props);
        this.galleryRef = createRef();
        this.nextId = 2;
        this.state = {
            clicks: { 0: 0, 1: 0 },
            images: [{ id: 1, width: DEFAULT_WIDTH, href: IMAGE_LINK }],
        };
    }

    getMaxWidth() {
        return this.galleryRef.current ? this.galleryRef.current.clientWidth : DEFAULT_WIDTH;
    }

    toggleColor = (index) => {
        this.setState((state) => ({
            clicks: { ...state.clicks, [index]: state.clicks[index] + 1 },
        }));
    };

    getHobbyStyle(index) {
        const schemes = colorSchemes[index];
        const count = this.state.clicks[index];
        if (!schemes || count === 0) {
            return undefined;
        }
        const scheme = schemes[(count - 1) % 2];
        return { backgroundColor: scheme.background, color: scheme.text };
    }

    addImage = () => {
        const width = Math.min(DEFAULT_WIDTH, this.getMaxWidth());
        this.setState((state) => ({
            images: [...state.images, { id: this.nextId++, width }],
        }));
    };

    resizeLastImage(delta) {
        const maxWidth = this.getMaxWidth();
        this.setState((state) => {
            if (state.images.length === 0) {
                return null;
            }
            const images = [...state.images];
            const last = images[images.length - 1];
            const width = Math.max(MIN_WIDTH, Math.min(last.width + delta, maxWidth));
            images[images.length - 1] = { ...last, width };
            return { images };
        });
    }

    enlargeImage = () => this.resizeLastImage(WIDTH_STEP);

    shrinkImage = () => this.resizeLastImage(-WIDTH_STEP);

    removeImage = () => {
        this.setState((state) => ({ images: state.images.slice(0, -1) }));
    };

    render() {
        return (
            <div className="content">
                <p><strong>Місце народження:</strong> 13 вересня 2007 року, м. Київ</p>

                <p>
                    <strong>Освіта:</strong><br />
                    Гімназія №179, зараз назва закладу Ліцей №179, м. Київ;<br />
                    КПІ ім. Ігоря Сікорського, м. Київ
                </p>

                <p><strong>Хобі:</strong></p>
                <ul>
                    {hobbies.map((hobby, index) => (
                        <li
                            key={hobby}
                            className={colorSchemes[index] ? "clickable" : undefined}
                            style={this.getHobbyStyle(index)}
                            onClick={colorSchemes[index] ? () => this.toggleColor(index) : undefined}
                        >
                            {hobby}
                        </li>
                    ))}
                </ul>

                <p><strong>Улюблені фільми:</strong></p>
                <ol>
                    {films.map((film) => (
                        <li key={film}>{film}</li>
                    ))}
                </ol>

                <p>
                    <strong>Гайдельберг (нім. Heidelberg)</strong> — старовинне місто в Німеччині,
                    розташоване на північному сході землі Баден-Вюртемберг. Воно відоме своїм
                    мальовничим старовинним замком, найстарішим університетом Німеччини та
                    неймовірною архітектурою вздовж річки Неккар.
                </p>

                <div className="gallery" ref={this.galleryRef}>
                    {this.state.images.map((image) => (
                        <Image
                            key={image.id}
                            src={IMAGE_SRC}
                            alt={IMAGE_ALT}
                            width={image.width}
                            href={image.href}
                        />
                    ))}
                </div>

                <div className="controls">
                    <button type="button" onClick={this.addImage}>Додати</button>
                    <button type="button" onClick={this.enlargeImage}>Збільшити</button>
                    <button type="button" onClick={this.shrinkImage}>Зменшити</button>
                    <button type="button" onClick={this.removeImage}>Видалити</button>
                </div>
            </div>
        );
    }
}

export default Content;
