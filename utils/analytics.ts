import { Delivery } from "@/data/deliveries";

export function getCarrierDelays(deliveries: Delivery[]) {
  return Object.entries(
    deliveries.reduce(
      (carriers, delivery) => {
        const delayed = delivery.dias_reais > delivery.prazo_dias;

        if (delayed) {
          carriers[delivery.transportadora] =
            (carriers[delivery.transportadora] || 0) + 1;
        }

        return carriers;
      },
      {} as Record<string, number>,
    ),
  ).map(([transportadora, atrasos]) => ({
    transportadora,
    atrasos,
  }));
}
export function getRegionDelays(deliveries: Delivery[]) {
  return Object.entries(
    deliveries.reduce(
      (regions, delivery) => {
        const delayed = delivery.dias_reais > delivery.prazo_dias;

        if (delayed) {
          regions[delivery.regiao] = (regions[delivery.regiao] || 0) + 1;
        }

        return regions;
      },
      {} as Record<string, number>,
    ),
  ).map(([regiao, atrasos]) => ({
    regiao,
    atrasos,
  }));
}
export type RegionDelay = {
  regiao: string;
  atrasos: number;
};

export function getTotalDeliveries(deliveries: Delivery[]) {
  return deliveries.length;
}

export function getDelayedDeliveries(deliveries: Delivery[]) {
  return deliveries.filter(
    (delivery) => delivery.dias_reais > delivery.prazo_dias,
  ).length;
}

export function getDelayPercentage(deliveries: Delivery[]) {
  const total = getTotalDeliveries(deliveries);

  if (total === 0) {
    return 0;
  }

  const delayed = getDelayedDeliveries(deliveries);

  return Number(((delayed / total) * 100).toFixed(1));
}

export function getMostCriticalRegion(deliveries: Delivery[]) {
  const delaysByRegion = deliveries.reduce(
    (regions, delivery) => {
      const delayed = delivery.dias_reais > delivery.prazo_dias;

      if (delayed) {
        regions[delivery.regiao] = (regions[delivery.regiao] || 0) + 1;
      }

      return regions;
    },
    {} as Record<string, number>,
  );

  const [region] =
    Object.entries(delaysByRegion).sort(
      ([, first], [, second]) => second - first,
    )[0] || [];

  return region ?? "Nenhuma";
}

export function getCriticalDeliveries(deliveries: Delivery[]) {
  return deliveries
    .filter((delivery) => delivery.dias_reais > delivery.prazo_dias)
    .map((delivery) => ({
      id_entrega: delivery.id_entrega,
      transportadora: delivery.transportadora,
      regiao: delivery.regiao,
      dias_atraso: delivery.dias_reais - delivery.prazo_dias,
    }))
    .sort((first, second) => second.dias_atraso - first.dias_atraso);
}
export function getRegions(deliveries: Delivery[]) {
  return [...new Set(deliveries.map((delivery) => delivery.regiao))];
}

export function getCarriers(deliveries: Delivery[]) {
  return [...new Set(deliveries.map((delivery) => delivery.transportadora))];
}

export function getDelayPieData(deliveries: Delivery[]) {
  const delayed = deliveries.filter((d) => d.dias_reais > d.prazo_dias).length;

  const onTime = deliveries.length - delayed;

  return [
    { status: "No prazo", value: onTime },
    { status: "Atrasadas", value: delayed },
  ];
}

export function getTopCriticalDelivery(deliveries: Delivery[]) {
  const delayed = deliveries
    .filter(d => d.dias_reais > d.prazo_dias)
    .map(d => ({
      ...d,
      atraso: d.dias_reais - d.prazo_dias,
    }))
    .sort((a, b) => b.atraso - a.atraso);

  return delayed[0] || null;
}