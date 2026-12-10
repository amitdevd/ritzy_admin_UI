/** Deterministic mock data so every screen renders without a backend. Replace with API calls. */

const FIRST = ['Mohit', 'Lalit', 'Saurav', 'Suraj', 'Ramdin', 'Suresh', 'Anjali', 'Priya', 'Rahul', 'Neha', 'Vikas', 'Aman'];
const LAST = ['Kumar', 'Kashyap', 'Choudhary', 'Gaur', 'Sharma', 'Verma', 'Singh', 'Yadav', 'Mehta', 'Jain'];
const CITIES = ['Noida', 'Delhi', 'Gurugram', 'Ghaziabad', 'Faridabad'];
const TRANSMISSION = ['Manual', 'Automatic', 'Both'];

export const pick = <T,>(arr: readonly T[], i: number): T => arr[i % arr.length];
export const name = (i: number) => `${pick(FIRST, i)} ${pick(LAST, i * 3 + 1)}`;
export const phone = (i: number) => `98${String(10000000 + i * 7919).slice(0, 8)}`;
export const email = (i: number) => `${pick(FIRST, i).toLowerCase()}${i}@gmail.com`;
export const date = (i: number) => `${String((i % 27) + 1).padStart(2, '0')}/11/2026`;
export const time = (i: number) => `${(i % 12) + 1}:${i % 2 ? '30' : '00'} ${i % 3 ? 'PM' : 'AM'}`;
export const city = (i: number) => pick(CITIES, i);
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export const customers = range(24).map((i) => ({
  id: `CU${1000 + i}`,
  salutation: pick(['Mr', 'Ms', 'Mrs'], i),
  firstName: pick(FIRST, i),
  lastName: pick(LAST, i * 3 + 1),
  regDate: date(i),
  mobile: phone(i),
  email: email(i),
  age: 22 + (i % 30),
  city: city(i),
  lastLogin: `${date(i)} ${time(i)}`,
  wallet: 100 + (i % 5) * 50,
  cars: 1 + (i % 3),
  rewardPoints: 100 * ((i % 4) + 1),
  savedLocations: 2 + (i % 4),
  trustedContacts: i % 4,
  status: pick(['Active', 'Active', 'Logged out', 'Deleted'], i),
  enabled: i % 5 !== 3,
  addedBy: i % 2 ? 'Admin' : 'Sub Admin',
}));

export const partners = range(30).map((i) => ({
  id: `DP${1240 + i}`,
  name: name(i),
  mobile: phone(i + 40),
  email: email(i + 40),
  city: city(i),
  regDate: date(i),
  transmission: pick(TRANSMISSION, i),
  vehicle: `UP 37 D ${2540 + i}`,
  rating: 3 + (i % 3),
  profileStatus: pick(['Pending', 'Profile Verified', 'Pending', 'Profile Verified'], i),
  trainingStatus: pick(['N/A', 'Pending', 'N/A'], i),
  rejectionType: pick(['Profile Rejected', 'Training Rejected'], i),
  rejectionReason: 'Documents unclear, PAN mismatch with Aadhaar.',
  checkedIn: i % 3 !== 0,
  dropMe: i % 2 === 0,
  active: i % 4 !== 0,
  weeklyOff: pick(['Mon', 'Tue', 'Sun'], i),
}));

export type BookingStatus = 'Accepted' | 'On the way' | 'Arrived' | 'Started' | 'Completed' | 'Cancelled' | 'Confirmed';

export const bookings = range(26).map((i) => ({
  id: `124${350 + i}`,
  dateTime: `${date(i)} ${time(i)}`,
  tripType: pick(['One Way', 'Round', 'Outstation One Way', 'Outstation Round', 'Routine'], i),
  customer: name(i + 5),
  customerMobile: phone(i + 5),
  driver: i % 6 === 5 ? '' : name(i + 11),
  driverId: `DP${1240 + i}`,
  bookingFor: pick(['Self', 'Someone Else'], i),
  amount: 400 + (i % 5) * 100,
  paymentMethod: pick(['Online', 'Cash', 'Wallet'], i),
  assignedBy: pick(['Self Assigned', 'Admin', 'Sub Admin'], i),
  carNumber: `DL 5S LM ${23540 + i}`,
  startOtp: 1000 + i * 7,
  endOtp: 4000 + i * 13,
  status: pick<BookingStatus>(['Accepted', 'On the way', 'Arrived', 'Started'], i),
  pastStatus: pick<BookingStatus>(['Completed', 'Cancelled', 'Completed'], i),
  scheduleStatus: pick(['Confirmed', 'Driver Not Assigned', 'Confirmed'], i),
  rating: 3 + (i % 3),
  cancellationReason: i % 3 === 1 ? 'Customer changed plans' : '',
}));

export const bikeBookings = range(18).map((i) => ({
  id: `BK${880 + i}`,
  dateTime: `${date(i)} ${time(i)}`,
  rideType: pick(['Drop Me', 'Customer Ride'], i),
  customer: name(i + 2),
  rider: name(i + 9),
  riderId: `RD${12540 + i}`,
  bikeNumber: `DL 5S LM ${23547 + i}`,
  fare: 50 + (i % 4) * 20,
  paymentMethod: pick(['Cash', 'Online', 'Wallet'], i),
  status: pick(['On its way', 'Arrived', 'Picked up', 'Drop'], i),
  pastStatus: pick(['Completed', 'Cancelled'], i),
  rating: 3 + (i % 3),
}));

export const transactions = range(30).map((i) => ({
  txnId: `XNSWCW${16414 + i}`,
  bookingId: `B${12456 + i}`,
  date: date(i),
  time: time(i),
  driver: name(i + 3),
  customer: name(i + 8),
  customerNumber: phone(i + 8),
  driverType: pick(['Driver', 'Chauffeur', 'Bike Taxi'], i),
  bookingType: pick(['One Way', 'Round', 'Outstation'], i),
  total: 400 + (i % 4) * 50,
  driverPayout: 350,
  commission: 50,
  gst: 10,
  tip: 10 * (i % 3),
  method: pick(['Online', 'Cash'], i),
  penaltyReason: i % 4 === 0 ? 'Late check-in' : '',
}));

export const sosAlerts = range(14).map((i) => ({
  id: `SOS${400 + i}`,
  bookingId: `124${350 + i}`,
  dateTime: `${date(i)} ${time(i)}`,
  raisedBy: pick(['Customer', 'Driver', 'Customer', 'Rider'], i),
  name: name(i + 4),
  mobile: phone(i + 4),
  location: `Sector ${18 + i}, Noida, Uttar Pradesh`,
  status: pick(['Open', 'In Progress', 'Resolved'], i),
}));

export const tickets = range(16).map((i) => ({
  ticketId: `TK${555 + i}`,
  dpId: `DP${1240 + i}`,
  contact: phone(i + 20),
  name: name(i + 20),
  dateTime: `${date(i)} ${time(i)}`,
  title: pick(['Payment not received', 'App crash on checkout', 'Wrong fare charged', 'Account blocked'], i),
  content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  resolveDate: i % 3 === 0 ? '' : date(i + 1),
  status: pick(['Pending', 'Resolved', 'Rejected', 'Resolved'], i),
  resolveTime: `${(i % 5) + 1} hr`,
  note: '',
}));

export const subAdmins = range(7).map((i) => ({
  id: `SA${100 + i}`,
  name: name(i + 15),
  location: city(i),
  gst: `09AAACR${5055 + i}K1Z${i}`,
  email: email(i + 15),
  contact: `99${String(99000000 + i * 1111)}`,
  rides: 5 + i * 3,
  revenue: 4000 + i * 750,
  status: i % 4 === 3 ? 'Blocked' : 'Active',
  blocked: i % 4 === 3,
}));
