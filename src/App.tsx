import { Header } from "./components/Header";
import { OrderSummary } from "./components/OrderSummary";
import { ServicesList } from "./components/ServicesList";
import { SERVICES } from "./data/service";
import { useService } from "./hooks/useService";
import styles from "./styles/main.module.scss";

function App() {
  const {
    selectedServices,
    selectedServicesIds,
    totalAmount,
    addSelectedService,
    removeSelectedService,
  } = useService();

  return (
    <div className={styles.app}>
      <Header />

      <main className={styles.appMain}>
        <ServicesList
          services={SERVICES}
          selectedServicesIds={selectedServicesIds}
          onAddService={addSelectedService}
        />
        <OrderSummary
          selectedServices={selectedServices}
          totalAmount={totalAmount}
          removeSelectedService={removeSelectedService}
        />
      </main>
    </div>
  );
}

export default App;
