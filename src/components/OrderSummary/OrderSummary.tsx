import type { Service } from "../../types";
import { Button } from "../common/Button";
import styles from "./styles.module.scss";

type Props = {
  selectedServices: Service[];
  totalAmount: number;
  removeSelectedService: (id: string) => void;
};

export const OrderSummary = ({
  selectedServices,
  totalAmount,
  removeSelectedService,
}: Props) => {
  const isCartEmpty = selectedServices.length === 0;

  const handleRemoveSelectedService = (id: string) => {
    return () => {
      removeSelectedService(id);
    };
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Итого</h2>

      {isCartEmpty ? (
        <div className={styles.emptyMessage}>
          Добавьте услуги из списка выше
        </div>
      ) : (
        <>
          <div className={styles.selectedServices}>
            {selectedServices.map((service) => (
              <div key={service.id} className={styles.serviceItem}>
                <div className={styles.serviceInfo}>
                  <h4 className={styles.serviceName}>{service.name}</h4>
                  <div className={styles.serviceDetails}>
                    <span className={styles.servicePrice}>
                      {service.price} ₽
                    </span>
                    <div className={styles.serviceOperations}>
                      <span className={styles.quantity}>×{service.price}</span>

                      <button
                        className={styles.deleteIcon}
                        onClick={handleRemoveSelectedService(service.id)}
                        aria-label={`Удалить ${service.name}`}
                        type="button"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.totalSection}>
            <div className={styles.totalRow}>
              <span className={styles.totalLabel}>Итого:</span>
              <span className={styles.totalAmount}>{totalAmount} ₽</span>
            </div>
          </div>

          <Button className={styles.checkoutButton} color="green">
            Оформить заказ
          </Button>
        </>
      )}
    </div>
  );
};
