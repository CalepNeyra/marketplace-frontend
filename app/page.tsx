export const instant = false;

import Link from "next/link";
import Catalog from "@/features/products/Catalog";
import { requireUser } from "@/shared/lib/session";

export default async function Home() {
  await requireUser();

  return <>
    <section className="hero wrap">
      <div className="herocopy">
        <span className="heroeyebrow"><i /> VOLT ANDINO</span>
        <h1>Tecnología para tu escritorio</h1>
        <p>Encuentra equipos y accesorios para estudiar, trabajar y disfrutar tu tiempo libre.</p>
        <Link className="button light" href="/#catalogo">Explorar catálogo <span>↗</span></Link>
      </div>
      <div className="heroart" aria-hidden="true" />
    </section>
    <Catalog />
  </>;
}
