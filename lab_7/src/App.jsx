import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";
import GoodsCard from "./components/GoodsCard.jsx";
import goods from "./data/goods.js";

function App() {
    return (
        <>
            <section className="task">
                <h1 className="task-title">Завдання 1</h1>
                <Header name="Пінчук Максим Андрійович" />
                <Content />
            </section>

            <section className="task">
                <h1 className="task-title">Завдання 2. Галерея товарів</h1>
                <div className="goods">
                    {goods.map((item) => (
                        <GoodsCard
                            key={item.id}
                            photo={item.photo}
                            name={item.name}
                            price={item.price}
                        />
                    ))}
                </div>
            </section>
        </>
    );
}

export default App;
