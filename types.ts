export interface CharacterProfession {
  name: string;
  level: number;
}

export interface Reputation {
    name: string;
    value: number;
    max: number;
}

export interface BusinessStatus {
    activeOrders: number;
    activeAuctions: number;
}

export interface Character {
  id: number;
  name: string;
  reputation: Reputation;
  mainProfession: string;
  playTime: string;
  guild: string | null;
  avatarUrl: string; // Portrait for lists
  portraitUrl: string; // Full body for detail view
  professions: CharacterProfession[];
  workshopBgUrl: string;
  business: BusinessStatus;
  lastLocation: string;
}
