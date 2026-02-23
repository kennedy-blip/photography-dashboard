export interface LensData {
  name: string;
  usage: number;
  color: string;
}

export interface ApertureData {
  aperture: string;
  count: number;
}

export interface LocationData {
  id: number;
  name: string;
  lat: number;
  lng: number;
  photoCount: number;
}

export interface CameraBody {
  name: string;
  shutterCount: number;
  photosTaken: number;
  sensorType: string;
  purchaseDate: string;
}

export interface Photo {
  id: number;
  url: string;
  title: string;
  location: string;
  camera: string;
  lens: string;
  aperture: string;
  shutterSpeed: string;
  iso: number;
}

export const lensData: LensData[] = [
  { name: '24-70mm f/2.8', usage: 35, color: '#8B5CF6' },
  { name: '70-200mm f/2.8', usage: 25, color: '#EC4899' },
  { name: '50mm f/1.4', usage: 20, color: '#3B82F6' },
  { name: '16-35mm f/2.8', usage: 12, color: '#10B981' },
  { name: '85mm f/1.8', usage: 8, color: '#F59E0B' },
];

export const apertureData: ApertureData[] = [
  { aperture: 'f/1.4', count: 45 },
  { aperture: 'f/1.8', count: 62 },
  { aperture: 'f/2.0', count: 38 },
  { aperture: 'f/2.8', count: 125 },
  { aperture: 'f/4.0', count: 89 },
  { aperture: 'f/5.6', count: 67 },
  { aperture: 'f/8.0', count: 156 },
  { aperture: 'f/11', count: 78 },
  { aperture: 'f/16', count: 34 },
  { aperture: 'f/22', count: 12 },
];

export const locationData: LocationData[] = [
  { id: 1, name: 'Yosemite National Park', lat: 37.8651, lng: -119.5383, photoCount: 234 },
  { id: 2, name: 'San Francisco', lat: 37.7749, lng: -122.4194, photoCount: 189 },
  { id: 3, name: 'Big Sur', lat: 36.2704, lng: -121.8081, photoCount: 156 },
  { id: 4, name: 'Lake Tahoe', lat: 39.0968, lng: -120.0324, photoCount: 142 },
  { id: 5, name: 'Death Valley', lat: 36.5054, lng: -117.0794, photoCount: 98 },
  { id: 6, name: 'Santa Barbara', lat: 34.4208, lng: -119.6982, photoCount: 87 },
];

export const cameraBodies: CameraBody[] = [
  {
    name: 'Canon EOS R5',
    shutterCount: 45230,
    photosTaken: 12456,
    sensorType: 'Full Frame CMOS',
    purchaseDate: '2022-03-15',
  },
  {
    name: 'Sony A7R IV',
    shutterCount: 32180,
    photosTaken: 8934,
    sensorType: 'Full Frame BSI-CMOS',
    purchaseDate: '2021-08-22',
  },
  {
    name: 'Fujifilm X-T4',
    shutterCount: 18450,
    photosTaken: 5621,
    sensorType: 'APS-C X-Trans CMOS',
    purchaseDate: '2023-01-10',
  },
];

export const bestShots: Photo[] = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80',
    title: 'Mountain Sunrise',
    location: 'Yosemite National Park',
    camera: 'Canon EOS R5',
    lens: '24-70mm f/2.8',
    aperture: 'f/8.0',
    shutterSpeed: '1/125s',
    iso: 100,
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80',
    title: 'Golden Valley',
    location: 'Big Sur',
    camera: 'Sony A7R IV',
    lens: '16-35mm f/2.8',
    aperture: 'f/11',
    shutterSpeed: '1/60s',
    iso: 200,
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
    title: 'Forest Path',
    location: 'Lake Tahoe',
    camera: 'Canon EOS R5',
    lens: '50mm f/1.4',
    aperture: 'f/1.8',
    shutterSpeed: '1/250s',
    iso: 400,
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
    title: 'Coastal Dreams',
    location: 'Santa Barbara',
    camera: 'Fujifilm X-T4',
    lens: '70-200mm f/2.8',
    aperture: 'f/5.6',
    shutterSpeed: '1/500s',
    iso: 320,
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
    title: 'Desert Sunset',
    location: 'Death Valley',
    camera: 'Sony A7R IV',
    lens: '24-70mm f/2.8',
    aperture: 'f/8.0',
    shutterSpeed: '1/200s',
    iso: 100,
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
    title: 'Urban Lights',
    location: 'San Francisco',
    camera: 'Canon EOS R5',
    lens: '85mm f/1.8',
    aperture: 'f/2.0',
    shutterSpeed: '1/80s',
    iso: 1600,
  },
];

export const totalPhotos = 27011;
export const totalShoots = 342;
export const countriesVisited = 15;
export const yearsActive = 8;
