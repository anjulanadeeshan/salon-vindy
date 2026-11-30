import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { services, type ServiceCategory as ServiceCategoryType } from "@/data/services";
import { createWhatsAppUrl, serviceInquiryMessage } from "@/lib/whatsapp";

type Props = {
  name: ServiceCategoryType;
  introduction: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
};

export function ServiceCategory({ name, introduction, image, imageAlt, reverse = false }: Props) {
  const categoryServices = services.filter((service) => service.category === name);

  return (
    <section className={`service-category ${reverse ? "service-category-reverse" : ""}`}>
      <div className="service-category-image">
        <Image src={image} alt={imageAlt} fill sizes="(max-width: 900px) 100vw, 42vw" />
        <span>{String(categoryServices.length).padStart(2, "0")}</span>
      </div>
      <div className="service-category-content">
        <p className="eyebrow">{name}</p>
        <h2>{name}</h2>
        <p className="service-intro">{introduction}</p>
        <div className="service-list">
          {categoryServices.map((service, index) => (
            <article key={service.name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{service.name}</h3><p>{service.description}</p></div>
              <ButtonLink href={createWhatsAppUrl(serviceInquiryMessage(service.name))} variant="text" target="_blank" rel="noreferrer" aria-label={`Ask about ${service.name} on WhatsApp`}>
                Enquire <ArrowUpRight className="size-4" />
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
