function Rodape() {
  return (
    <footer className="bg-dark text-white py-5" id="contato">
      <div className="container">

        <div className="row g-4">

          <div className="col-md-4">
            <h4 className="fw-bold"> Rodoviária Express</h4>
            <p>
              Conectando pessoas e destinos com conforto,
              segurança e praticidade.
            </p>
          </div>

          <div className="col-md-4">
            <h5>Contato</h5>
            <p>Telefone: (86) 99999-9999</p>
            <p>E-mail: contato@rodoviariaexpress.com</p>
          </div>

          <div className="col-md-4">
            <h5>Endereço</h5>
            <p>Centro - Teresina, Piauí</p>
            <p>Atendimento: Segunda a sábado</p>
          </div>

        </div>

        <hr className="border-light" />

        <p className="text-center mb-0">
          © 2026 Rodoviária Express. Todos os direitos reservados.
        </p>

      </div>
    </footer>
  );
}

export default Rodape;