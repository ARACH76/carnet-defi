export function calculerFacteurSante(
  collateraleUsd: number,
  detteUsd: number,
  seuil: number
): number {
  return (collateraleUsd * seuil) / detteUsd;
}