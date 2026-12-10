import { useLocation } from "react-router-dom";
import catedral from "../assets/wallpapers/catedral-brasilia.jpg";
import ponteJk from "../assets/wallpapers/ponte-jk.jpg";
import torreTv from "../assets/wallpapers/torre-tv.jpg";
import discreto from "../assets/wallpapers/wallpaper-discreto.jpg";

type Scene = "home" | "catalogo" | "categorias" | "discreto";

/**
 * Ordem das abas:
 * 1. Home → Catedral
 * 2. Catálogo (1ª do menu) → Ponte JK
 * 3. Categorias (2ª do menu) → Torre de TV
 * Demais → fundo discreto
 */
function sceneForPath(pathname: string): Scene {
  if (pathname === "/" || pathname === "") return "home";
  if (pathname.startsWith("/catalogo")) return "catalogo";
  if (pathname.startsWith("/categorias")) return "categorias";
  return "discreto";
}

const SRC: Record<Scene, string> = {
  home: catedral,
  catalogo: ponteJk,
  categorias: torreTv,
  discreto,
};

export function PageWallpaper() {
  const { pathname } = useLocation();
  const scene = sceneForPath(pathname);

  return (
    <div className="page-wallpaper" data-scene={scene} aria-hidden>
      <img src={SRC[scene]} alt="" width={2400} height={1600} decoding="async" />
      <div className="page-wallpaper-veil" />
    </div>
  );
}
