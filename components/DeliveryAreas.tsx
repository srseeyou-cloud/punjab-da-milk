import { MapPin, MessageCircle, Phone } from "lucide-react";
import { brand, waLink } from "@/lib/brand";
import { deliveryAreas, images } from "@/lib/data";
import { Photo } from "./Photo";

export function DeliveryAreas() {
  return (
    <section id="delivery" className="bg-forest-50 py-20 sm:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="eyebrow">Delivery areas</p>
          <h2 className="h2 mt-3">Har subah, {brand.city} ke in areas mein.</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-earth/75">
            Our delivery partners carry your milk in insulated bags so it reaches your door cold and fresh, before{" "}
            {brand.deliveryCutoff}.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {deliveryAreas.map((a) => (
              <li
                key={a}
                className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-white px-4 py-3.5 font-semibold text-forest shadow-soft"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ghee-light/40 text-forest">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:+${brand.whatsapp}`} className="btn-primary">
              <Phone className="h-4 w-4" /> Call {brand.phoneDisplay}
            </a>
            <a
              href={waLink(`Hi ${brand.name}! Do you deliver to my area in ${brand.city}?`)}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              <MessageCircle className="h-4 w-4" /> Ask about your area
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-[2rem] shadow-lift">
            <Photo src={images.delivery.src} alt={images.delivery.alt} className="h-[26rem] w-full object-cover sm:h-[30rem]" />
          </div>
          <a
            href={images.flyer.src}
            target="_blank"
            rel="noreferrer"
            className="absolute -bottom-8 -left-4 w-40 rotate-[-4deg] overflow-hidden rounded-2xl border-4 border-white shadow-lift transition hover:rotate-0 hover:scale-105 sm:-left-10 sm:w-48"
            aria-label="Open our flyer with prices and delivery areas"
          >
            <Photo src={images.flyer.src} alt={images.flyer.alt} className="w-full" />
          </a>
        </div>
      </div>
    </section>
  );
}
