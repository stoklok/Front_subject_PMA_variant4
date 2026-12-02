function GoodsCard(props) {
    const price = props.price.toLocaleString("uk-UA");

    return (
        <div className="goods-card">
            <img className="goods-card__photo" src={props.photo} alt={props.name} />
            <h3 className="goods-card__name">{props.name}</h3>
            <p className="goods-card__price">{price} ₴</p>
        </div>
    );
}

export default GoodsCard;
