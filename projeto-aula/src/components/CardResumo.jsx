function CardResumo({ titulo, valor, cor }) {
  return (
    <div class="col-6 col-md-3">
      <div class={`card text-center shadow-sm border-${cor}`}>
        <div class="card-body">
          <h6 class="card-title text-muted">{titulo}</h6>
          <p class="display-6 mb-0">{valor}</p>
        </div>
      </div>
    </div>
  )
}

export default CardResumo;
