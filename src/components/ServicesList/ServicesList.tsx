import React from "react";
import type { Service } from "../../types";
import { ServiceCard } from "./ServiceCard";
import styles from "./styles.module.scss";

interface ServiceListProps {
  services: Service[];
  selectedServicesIds: string[];
  title?: string;
  onAddService: (service: Service) => void;
}

export const ServicesList: React.FC<ServiceListProps> = ({
  services,
  onAddService,
  selectedServicesIds,
  title = "Доступные услуги",
}) => {
  const handleAddService = (service: any) => {
    return () => {
      onAddService(service);
    };
  };

  return (
    <section className={styles.container}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.content}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            selectedServiceIds={selectedServicesIds}
            addService={handleAddService(service)}
          />
        ))}
      </div>
    </section>
  );
};
