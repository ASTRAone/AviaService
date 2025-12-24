import { useState } from "react";
import type { Service } from "../types";

type ReturnProps = {
  selectedServices: Service[];
  selectedServicesIds: string[];
  totalAmount: number;
  addSelectedService: (service: Service) => void;
  removeSelectedService: (id: string) => void;
};

export const useService = (): ReturnProps => {
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);

  const selectedServicesIds = selectedServices.map((item) => item.id);
  const totalAmount = selectedServices.reduce(
    (acc, item) => item.price + acc,
    0
  );

  const addSelectedService = (service: Service) => {
    const isDouble = selectedServices.find(
      (selected) => selected.id === service.id
    );

    if (!isDouble) {
      setSelectedServices((prev) => [...prev, service]);
    }
  };

  const removeSelectedService = (id: string) => {
    setSelectedServices((prev) => prev.filter((service) => service.id !== id));
  };

  return {
    selectedServices,
    selectedServicesIds,
    totalAmount,
    addSelectedService,
    removeSelectedService,
  };
};
