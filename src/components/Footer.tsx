import { Link } from "react-router-dom";
import { useCatalog } from "../api/CatalogContext";
import { MusibrasLogo } from "./MusibrasLogo";

export function Footer() {
  const { contact, wa } = useCatalog();
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <div>
          <div className="footer-brand">
            <MusibrasLogo variant="full" className="footer-logo" />
          </div>
          <p className="footer-note">
            {contact.nomeFantasia} · Envio a partir de {contact.cidade}
          </p>
          <p className="footer-note">
            {contact.razaoSocial}
            <br />
            CNPJ {contact.cnpj}
            <br />
            {contact.endereco}
          </p>
        </div>
        <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/carrinho">Carrinho</Link>
          <a href={wa()} target="_blank" rel="noreferrer">
            WhatsApp · {contact.telefone}
          </a>
          <a href={`mailto:${contact.email}`}>E-mail · {contact.email}</a>
        </div>
      </div>
      <div className="container footer-credits">
        <p>
          Fotos de Brasília: Leonardo Sá / Agência Senado (CC BY 2.0) · Matheus
          Natan / Pexels · Coelho.edson (CC BY-SA 4.0). Detalhes em{" "}
          <a href={`${import.meta.env.BASE_URL}CREDITOS.txt`}>CREDITOS.txt</a>.
        </p>
      </div>
    </footer>
  );
}
