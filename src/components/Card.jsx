function Card({ label = "COMPONENTE TRES", title = "TITULO" }) {
    return (
        <article className="card">
            <section className="card__top">
                <p className="card__label">{label}</p>
            </section>
            <section className="card__bottom">
                <h3 className="card__title">{title}</h3>
            </section>
        </article>
    )
}

export default Card