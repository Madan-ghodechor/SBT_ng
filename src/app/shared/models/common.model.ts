export interface GeoLocation {
  latitude: number;
  longitude: number;
}

export interface Airport {
  code: string; // e.g. DEL, BOM, BLR, JFK
  name: string;
  city: string;
  country: string;
  terminal?: string;
}

export interface CityDestination {
  id: string;
  name: string;
  country: string;
  code?: string;
  popularHotelsCount?: number;
  imageUrl?: string;
}

export interface DateRange {
  startDate: string | Date;
  endDate?: string | Date;
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface SortOption {
  label: string;
  value: string;
  order: 'asc' | 'desc';
}

export interface FilterOptionItem {
  id: string;
  label: string;
  count?: number;
  selected?: boolean;
}

