function Cabecalho() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">

        <a className="navbar-brand fw-bold fs-4" href="#">
          Rodoviária Express
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <a className="nav-link active" href="#">
                Início
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#passagens">
                Passagens
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#destinos">
                Destinos
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#contato">
                Contato
              </a>
            </li>

            <li className="nav-item ms-lg-3">
              <a href="#passagens" className="btn btn-light fw-bold">
                Comprar passagem
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Cabecalho;