import type { StoreDataProvider } from "@/platform/data/contracts";

export const mockStoreDataProvider: StoreDataProvider = {
  async catalogue() {
    return [
 {id:"s1",name:"Diamond Pack",description:"باقة Diamonds لحساب Mobile Legends.",priceLabel:"السعر عند اختيار المنتج",category:"Diamonds"},
 {id:"s2",name:"Weekly Diamond Pass",description:"اشتراك أسبوعي داخل اللعبة.",priceLabel:"السعر عند اختيار المنتج",category:"Pass"},
 {id:"s3",name:"Twilight Pass",description:"محتوى ومزايا داخل اللعبة.",priceLabel:"السعر عند اختيار المنتج",category:"Special"}
    ];
  },
};
