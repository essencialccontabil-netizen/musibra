import { Link } from "react-router-dom";
import { useCart } from "../cart/CartContext";

export function StickyCta() {
  const { count, totalLabel, checkoutWhatsAppUrl } = useCart();

  // Sem itens: não ocupa a tela — o hero e o botão flutuante do Zap já convertem.
  if (count === 0) {
    return null;
  }

  return (
    <div className="sticky-cta">
      <div className="container">
        <div>
          <strong>
            {count} {count === 1 ? "item" : "itens"} · {totalLabel}
          </strong>
          <p className="hint">Pronto para fechar no WhatsApp</p>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexShrink: 0 }}>
          <Link to="/carrinho" className="btn btn-outline-light btn-sm">
            Carrinho
          </Link>
          <a
            className="btn btn-primary"
            href={checkoutWhatsAppUrl}
            target="_blank"
            rel="noreferrer"
          >
            Enviar pedido no Zap
          </a>
        </div>
      </div>
    </div>
  );
}
