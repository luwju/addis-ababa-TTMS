// types/traffic.ts
export type UserRole = 'DRIVER' | 'TRAFFIC_MANAGER' | 'CITY_ADMIN' | 'ADMIN';

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  phone?: string;
  vehicleNumber?: string;
  licenseNumber?: string;
  isActiveDriver: boolean;
  profilePicture?: string;
}

export interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  zone?: string;
  priorityLevel: number;
}

export interface TrafficIncident {
  id: number;
  incidentType: string;
  location: Location;
  locationName: string;
  image?: string;
  video?: string;
  reportedBy?: User;
  reportedByName?: string;
  reportedTime: string;
  status: string;
  severity: string;
  severityDisplay: string;
  description?: string;
  verifiedBy?: User;
  verifiedAt?: string;
  resolvedAt?: string;
}

export interface TrafficEvent {
  id: number;
  name: string;
  eventType: string;
  description?: string;
  date: string;
  startTime: string;
  endTime: string;
  location: Location;
  locationName: string;
  expectedCrowd?: number;
  createdBy?: User;
  createdByName?: string;
  isActive: boolean;
}

export interface DashboardStats {
  totalIncidents: number;
  activeIncidents: number;
  incidentsToday: number;
  totalDrivers: number;
  activeDrivers: number;
  upcomingEvents: number;
}