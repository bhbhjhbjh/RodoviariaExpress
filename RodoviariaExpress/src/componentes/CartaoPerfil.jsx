function CartaoPerfil() {
  return (
    <main>

      {/* Apresentação */}
      <section className="bg-primary text-white py-5">
        <div className="container text-center py-4">
          <h1 className="display-4 fw-bold">
            Viaje com conforto e segurança!
          </h1>

          <p className="lead mt-3">
            Encontre as melhores passagens para sua próxima viagem.
          </p>

          <a href="#passagens" className="btn btn-light btn-lg mt-3">
            Encontrar passagem
          </a>
        </div>
      </section>

      {/* Pesquisa de passagens */}
      <section id="passagens" className="container py-5">
        <h2 className="text-center fw-bold mb-4">
          Pesquise sua passagem
        </h2>

        <form
          className="row g-3 shadow p-4 rounded"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Pesquisa de passagem realizada!");
          }}
        >
          <div className="col-md-4">
            <label className="form-label">Origem</label>
            <input
              type="text"
              className="form-control"
              placeholder="Cidade de origem"
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Destino</label>
            <input
              type="text"
              className="form-control"
              placeholder="Cidade de destino"
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Data da viagem</label>
            <input
              type="date"
              className="form-control"
              required
            />
          </div>

          <div className="col-12 text-center">
            <button type="submit" className="btn btn-primary px-5">
              Pesquisar passagens
            </button>
          </div>
        </form>
      </section>

      {/* Destinos populares */}
      <section id="destinos" className="bg-light py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">
            Destinos populares
          </h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1543059080-f9b1272213d5?w=600"
                  className="card-img-top"
                  alt="Rio de Janeiro"
                  style={{ height: "220px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">Rio de Janeiro</h5>
                  <p className="card-text">
                    Conheça as praias e as belezas da cidade maravilhosa.
                  </p>
                  <a href="#passagens" className="btn btn-primary">
                    Ver passagens
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=600"
                  className="card-img-top"
                  alt="Salvador"
                  style={{ height: "220px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">Salvador</h5>
                  <p className="card-text">
                    Descubra a cultura, a história e as praias da Bahia.
                  </p>
                  <a href="#passagens" className="btn btn-primary">
                    Ver passagens
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=600"
                  className="card-img-top"
                  alt="São Paulo"
                  style={{ height: "220px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">São Paulo</h5>
                  <p className="card-text">
                    Explore uma das maiores cidades do Brasil.
                  </p>
                  <a href="#passagens" className="btn btn-primary">
                    Ver passagens
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default CartaoPerfil;