import { BrandIcon } from "../../brand-icon";

const brands = {
  koi: { name: "Koi", domain: "getkoi.co" },
  profound: { name: "Profound", domain: "tryprofound.com" },
  peec: { name: "Peec AI", domain: "peec.ai" },
  otterly: { name: "OtterlyAI", domain: "otterly.ai" },
  elmo: { name: "Elmo", domain: "elmohq.com" },
  athena: { name: "AthenaHQ", domain: "athenahq.ai" },
};

export type Brand = keyof typeof brands;
export type Rival = Exclude<Brand, "koi">;

export const brandName = (brand: Brand) => brands[brand].name;

/** A brand's real logo as the app's coin. */
export function Coin({ brand, className = "size-7" }: { brand: Brand; className?: string }) {
  return <BrandIcon {...brands[brand]} className={className} />;
}
