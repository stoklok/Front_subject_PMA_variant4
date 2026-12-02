function Image(props) {
    const img = <img src={props.src} alt={props.alt} width={props.width} />;

    if (props.href) {
        return (
            <a href={props.href} target="_blank" rel="noreferrer">
                {img}
            </a>
        );
    }

    return img;
}

export default Image;
