import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";
import GoodsCard from "./components/GoodsCard.jsx";
import goods from "./data/goods.js";

function App() {
    return (
        <>
            <section className="task">
                <Header name="Пінчук Максим Андрійович" />
                <Content />
            </section>

            <section className="task">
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
