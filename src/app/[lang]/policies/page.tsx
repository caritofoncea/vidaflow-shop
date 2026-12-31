import type { Metadata } from "next";
import { staticPageMetadata, toLocale } from "@/lib/page-meta";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return staticPageMetadata(lang, "policies", "/policies");
}

const FUXION = "https://ifuxion.com/vidaflow/dashboard";

const content = {
  es: {
    title: "Envíos, devoluciones y privacidad",
    sections: [
      {
        id: "shipping",
        title: "Política de envío",
        body: [
          "Tu compra se paga en la tienda oficial de Fuxion, y Fuxion prepara y envía el pedido. Hoy vendemos en Guatemala y Estados Unidos.",
          "El costo y las opciones de envío aparecen en la tienda de Fuxion antes de pagar. Los precios de VidaFlow no incluyen el envío.",
        ],
        link: { href: `${FUXION}/coverage`, label: "Ver cobertura de envíos de Fuxion" },
      },
      {
        id: "returns",
        title: "Política de devoluciones",
        body: [
          "Los cambios y devoluciones los gestiona Fuxion según su política oficial. Defectos de fábrica: hasta 30 días calendario después de recibir el producto. Errores en la entrega: hasta 2 días calendario.",
          "Fuxion pide el comprobante de pago, el número de pedido, los datos del producto (lote y fechas) y fotos. No acepta cambios por productos vencidos ni por haber elegido el producto equivocado.",
          "Las condiciones pueden variar según tu país. Escríbenos por WhatsApp al +502 3568 4071 y te orientamos.",
        ],
        link: { href: `${FUXION}/returnsandexchanges`, label: "Leer la política oficial de Fuxion" },
      },
      {
        id: "privacy",
        title: "Política de privacidad",
        body: [
          "VidaFlow no pide ni guarda datos de pago. Tus datos de compra los escribes directamente en la tienda de Fuxion, que los maneja según sus propias condiciones.",
          "Este sitio guarda en tu navegador el país que eliges y tu lista de pedido. Puedes borrarlos limpiando los datos del sitio en tu navegador.",
          "Si nos escribes por WhatsApp o correo, usamos tus datos para responderte y ayudarte con tu pedido. Para pedir que los borremos, escribe a vidaflow.creations@outlook.com.",
        ],
        link: { href: `${FUXION}/termsandcondition`, label: "Ver términos y condiciones de Fuxion" },
      },
    ],
  },
  en: {
    title: "Shipping, returns & privacy",
    sections: [
      {
        id: "shipping",
        title: "Shipping policy",
        body: [
          "You pay in Fuxion's official store, and Fuxion prepares and ships your order. We currently sell in Guatemala and the United States.",
          "Shipping costs and options appear in Fuxion's store before you pay. VidaFlow prices do not include shipping or US taxes.",
        ],
        link: { href: `${FUXION}/coverage`, label: "See Fuxion's shipping coverage" },
      },
      {
        id: "returns",
        title: "Return policy",
        body: [
          "Exchanges and returns are handled by Fuxion under its official policy. Manufacturing defects: up to 30 calendar days after you receive the product. Delivery errors: up to 2 calendar days.",
          "Fuxion asks for proof of payment, the order number, product details (batch and dates), and photos. It does not accept exchanges for expired products or for choosing the wrong product.",
          "Terms may vary by country. Message us on WhatsApp at +502 3568 4071 and we'll guide you.",
        ],
        link: { href: `${FUXION}/returnsandexchanges`, label: "Read Fuxion's official policy" },
      },
      {
        id: "privacy",
        title: "Privacy policy",
        body: [
          "VidaFlow does not ask for or store payment details. You enter your purchase information directly in Fuxion's store, which handles it under its own terms.",
          "This site saves your chosen country and your order list in your browser. You can delete them by clearing the site's data.",
          "If you contact us by WhatsApp or email, we use your details to reply and help with your order. To ask us to delete them, write to vidaflow.creations@outlook.com.",
        ],
        link: { href: `${FUXION}/termsandcondition`, label: "See Fuxion's terms and conditions" },
      },
    ],
  },
};

export default async function PoliciesPage({ params }: Props) {
  const { lang } = await params;
  const { title, sections } = content[toLocale(lang)];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold text-stone-900 mb-12">{title}</h1>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="mb-12 scroll-mt-28">
          <h2 className="text-xl font-semibold text-stone-900 mb-4">{s.title}</h2>
          {s.body.map((p) => (
            <p key={p} className="text-stone-600 leading-relaxed mb-3">{p}</p>
          ))}
          <a
            href={s.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
          >
            {s.link.label}
          </a>
        </section>
      ))}
    </div>
  );
}
