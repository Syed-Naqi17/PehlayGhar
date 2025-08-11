export interface PropertyDetail {
  id: string;
  imageGallery: string[];
  photosCount: number;
  mainPhotoUrl: string;
  price: number;
  currency: string;
  isVerified: boolean;
  location: {
    area: string;
    city: string;
    postcode?: string;
  };
  specs: {
    beds: string;
    baths: string;
    size: {
      value: number;
      unit: string;
    };
    builtYear: number;
  };
  propertyScore: number;
  categoryScores: Array<{
    iconName: string;
    name: string;
    description: string;
    score: number;
  }>;
  features: Array<{ key: string; value: string | number; iconName: string }>;
  description: {
    title: string;
    text: string;
    iconName: string;
  };
  walkabilityScore: number;
  nearbyAmenities: Array<{
    iconName: string;
    name: string;
    rating: number;
    reviewsCount: number;
    distanceKm: number;
    openStatus?: string;
  }>;
  marketValue: {
    percent5yr: number;
    pgEstimate: number;
    priceGrowthYoY: string;
    history: Array<{ year: number; valueCr: number }>;
  };
  agent: {
    name: string;
    memberSince: number;
    phoneNumber?: string;
    whatsappNumber?: string;
    message: string;
    avatarUrl?: string;
  };
}
