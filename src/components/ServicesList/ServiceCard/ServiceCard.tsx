import { useMemo } from "react";
import type { Service } from "../../../types";
import { Button } from "../../common/Button";
import styles from "./styles.module.scss";

type Props = {
  service: Service;
  selectedServiceIds: string[];
  addService: () => void;
};

export const ServiceCard = ({
  service,
  selectedServiceIds,
  addService,
}: Props) => {
  const formattedPrice = service.price.toLocaleString("ru-RU");

  const isAdd = useMemo(() => {
    return !!selectedServiceIds?.find(
      (selectedService) => selectedService === service?.id
    );
  }, [selectedServiceIds, service]);

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{service.name}</h3>
      <p className={styles.price}>{formattedPrice} ₽</p>
      <Button
        className={styles.button}
        onClick={isAdd ? () => {} : addService}
        disabled={isAdd}
      >
        Добавить услугу
      </Button>
    </div>
  );
};
