import type {
  CartItemInput,
  CartQuote,
  Category,
  ContactInfo,
  Order,
  Product,
} from "./types";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      (json as { error?: string }).error ?? `API error ${res.status}`,
    );
  }
  return json as T;
}

export const api = {
  health: () => request<{ ok: boolean }>("/api/health"),

  getContact: () =>
    request<{ data: ContactInfo }>("/api/contact").then((r) => r.data),

  getCategories: () =>
    request<{ data: Category[] }>("/api/categories").then((r) => r.data),

  getCategory: (id: string) =>
    request<{ data: { category: Category; products: Product[] } }>(
      `/api/categories/${id}`,
    ).then((r) => r.data),

  getProducts: (params?: {
    categoria?: string;
    destaque?: boolean;
    q?: string;
  }) => {
    const qs = new URLSearchParams();
    if (params?.categoria) qs.set("categoria", params.categoria);
    if (params?.destaque) qs.set("destaque", "1");
    if (params?.q) qs.set("q", params.q);
    const suffix = qs.toString() ? `?${qs}` : "";
    return request<{ data: Product[]; meta: { count: number } }>(
      `/api/products${suffix}`,
    ).then((r) => r.data);
  },

  getProduct: (slug: string) =>
    request<{ data: { product: Product; related: Product[] } }>(
      `/api/products/${slug}`,
    ).then((r) => r.data),

  quoteCart: (items: CartItemInput[]) =>
    request<{ data: CartQuote }>("/api/cart/quote", {
      method: "POST",
      body: JSON.stringify({ items }),
    }).then((r) => r.data),

  createOrder: (items: CartItemInput[], customerNote?: string) =>
    request<{ data: Order }>("/api/orders", {
      method: "POST",
      body: JSON.stringify({ items, customerNote }),
    }).then((r) => r.data),

  getOrder: (id: string, accessToken: string) =>
    request<{ data: Order }>(
      `/api/orders/${id}?token=${encodeURIComponent(accessToken)}`,
    ).then((r) => r.data),
};

/** Celular/tablet: abre o app. Desktop: evita a página “baixe o WhatsApp”. */
export function isLikelyMobileDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || navigator.vendor || "";
  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(ua)) {
    return true;
  }
  // Touch-first sem UA móvel clássico (ex.: alguns tablets)
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(pointer: coarse) and (max-width: 900px)").matches;
  }
  return false;
}

/**
 * Link único para todos os botões de WhatsApp.
 * Desktop → WhatsApp Web; mobile → api.whatsapp.com (abre o app).
 */
export function whatsappUrl(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  if (isLikelyMobileDevice()) {
    return `https://api.whatsapp.com/send?phone=${digits}&text=${text}`;
  }
  return `https://web.whatsapp.com/send?phone=${digits}&text=${text}`;
}

/** Abre o WhatsApp (Web no desktop / app no celular) em nova aba. */
export function openWhatsApp(url: string): void {
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    window.location.assign(url);
  }
}

export function orderEmailUrl(
  email: string,
  subject: string,
  body: string,
): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
