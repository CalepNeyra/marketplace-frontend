"use client";
import {usePathname} from "next/navigation";
import Link from "next/link";
export default function Footer(){const path=usePathname();if(path==="/login"||path==="/register")return null;return <footer><div className="wrap foot"><div><Link className="brand" href="/"><span className="brandmark">✳</span> DigitalHub<span className="branddot">.</span></Link><p>Tecnología que conecta con tu día a día.</p></div><div className="footlinks"><Link href="/">Inicio</Link><Link href="/#catalogo">Catálogo</Link><Link href="/admin">Administración</Link></div></div><div className="wrap copyright">© DigitalHub. Todos los derechos reservados.</div></footer>}
