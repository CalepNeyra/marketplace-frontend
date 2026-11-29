"use client";
import {usePathname} from "next/navigation";
import Link from "next/link";
export default function Footer(){const path=usePathname();if(path==="/login"||path==="/register")return null;return <footer><div className="wrap foot"><div><Link className="brand" href="/"><span className="brandmark">ϟ</span> Volt Andino<span className="branddot">.</span></Link><p>Tecnología que conecta con tu día a día.</p></div><div className="footlinks"><Link href="/">Inicio</Link><Link href="/#catalogo">Catálogo</Link><Link href="https://github.com/CalepNeyra/marketplace-frontend#créditos">Créditos</Link></div></div><div className="wrap copyright">© Volt Andino. Todos los derechos reservados.</div></footer>}
