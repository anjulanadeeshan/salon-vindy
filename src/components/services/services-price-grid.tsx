"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { formatStartingPrice, serviceStartingPrices } from "@/data/service-prices";
import { serviceCategories, services, type ServiceCategory } from "@/data/services";
import { createWhatsAppUrl, serviceInquiryMessage } from "@/lib/whatsapp";

type FilterOption = "All" | ServiceCategory;

const filterOptions: FilterOption[] = ["All", ...serviceCategories.map((category) => category.name)];

export function ServicesPriceGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const categoryParam = searchParams.get("category");
  const activeCategory: FilterOption = serviceCategories.some((category) => category.name === categoryParam)
    ? (categoryParam as ServiceCategory)
    : "All";

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter((service) => service.category === activeCategory);

  const handleFilterChange = (category: FilterOption) => {
    setSelectedService(null);
    if (category === "All") {
      router.replace(pathname, { scroll: false });
      return;
    }
    router.replace(`${pathname}?category=${encodeURIComponent(category)}`, { scroll: false });
  };

  useEffect(() => {
    if (!selectedService) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (gridRef.current && !gridRef.current.contains(event.target as Node)) {
        setSelectedService(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService]);

  return (
    <>
      <div className="price-filter-bar" role="group" aria-label="Filter services by category">
        {filterOptions.map((option) => {
          const isActive = activeCategory === option;
          return (
            <button
              key={option}
              type="button"
              className={`price-filter-button${isActive ? " is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => handleFilterChange(option)}
            >
              {option === "All" ? "All Services" : option}
            </button>
          );
        })}
      </div>

      <div ref={gridRef} className="price-preview-grid">
        {filteredServices.map((service, index) => {
          const startingPrice = formatStartingPrice(serviceStartingPrices[service.name]);
          const isExpanded = selectedService === service.name;

          return (
            <Reveal
              key={service.name}
              className={`price-preview-item${isExpanded ? " is-expanded" : ""}`}
              delay={(index % 6) * 0.035}
            >
              <div className="price-preview-card">
                <button
                  type="button"
                  className="price-preview-trigger"
                  aria-expanded={isExpanded}
                  onClick={() => setSelectedService(isExpanded ? null : service.name)}
                >
                  <span className="price-preview-category">{service.category}</span>
                  <strong>{service.name}</strong>
                  <span
                    className={
                      startingPrice
                        ? "price-preview-value"
                        : "price-preview-value price-preview-value-pending"
                    }
                  >
                    {startingPrice ?? "Ask for price"}
                    <ChevronDown className="price-preview-chevron" aria-hidden="true" />
                  </span>
                </button>

                {isExpanded && (
                  <div className="price-preview-details">
                    <p className="price-preview-description">{service.description}</p>
                    {service.subtasks.length > 0 && <ul className="price-preview-subtasks" aria-label={`${service.name} options`}>
                      {service.subtasks.map((subtask) => (
                        <li
                          key={subtask.label}
                          className={subtask.popular ? "price-preview-subtask is-popular" : "price-preview-subtask"}
                        >
                          <span>{subtask.label}</span>
                          {subtask.popular && <span className="price-preview-popular-tag">Most Popular</span>}
                        </li>
                      ))}
                    </ul>}
                    <a
                      href={createWhatsAppUrl(serviceInquiryMessage(service.name))}
                      target="_blank"
                      rel="noreferrer"
                      className="price-preview-cta"
                    >
                      Ask on WhatsApp <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}
