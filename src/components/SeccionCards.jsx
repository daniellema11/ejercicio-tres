import Card from "./Card"

function SeccionCards() {
	const cards = [
		{ id: 1, label: (<><span>COMPONENTE</span><br /><span>TRES</span></>), title: "TITULO" },
		{ id: 2, label: (<><span>COMPONENTE</span><br /><span>TRES</span></>), title: "TITULO" },
		{ id: 3, label: (<><span>COMPONENTE</span><br /><span>TRES</span></>), title: "TITULO" },
		{ id: 4, label: (<><span>COMPONENTE</span><br /><span>TRES</span></>), title: "TITULO" }
	]

	return (
		<section className="seccion-cards">
			<div className="seccion-cards__inner">
				{cards.map((card) => (
					<Card key={card.id} label={card.label} title={card.title} />
				))}
			</div>
			<p className="panel__label">COMPONENTE DOS</p>
		</section>
	)
}

export default SeccionCards
