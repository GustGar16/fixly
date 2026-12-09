/** Tipos de las respuestas de la API (los montos vienen como texto: "150.00"). */

export type Role = "CLIENT" | "STAFF" | "ADMIN";

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  referral_code: string;
  created_at: string;
};

export type SessionUser = { name: string; role: Role };

export type SizeClass = {
  id: string;
  code: "AUTO" | "SUV" | "CAMIONETA_GRANDE" | "PICKUP" | string;
  name: string;
  description: string | null;
};

export type BodyType = {
  id: string;
  code: string;
  name: string;
  icon: string | null;
  example_models: string | null;
  size_class: SizeClass;
};

export type Make = { id: string; name: string };

export type CatalogModel = {
  id: string;
  make_id: string;
  name: string;
  size_class: SizeClass;
  first_sale_year: number | null;
  last_sale_year: number | null;
};

export type Vehicle = {
  id: string;
  vehicle_model_id: string | null;
  make_name: string;
  model_name: string;
  display_name: string;
  body_type_id: string | null;
  size_class: SizeClass;
  year: number | null;
  color: string | null;
  plate: string | null;
  nickname: string | null;
  created_at: string;
};

export type LocationType = "STREET" | "GARAGE" | "BUILDING_PARKING" | "OTHER";

export type Address = {
  id: string;
  alias: string | null;
  street: string;
  ext_number: string;
  int_number: string | null;
  neighborhood: string;
  municipality: string;
  postal_code: string;
  state: string;
  state_code: string | null;
  municipality_code: string | null;
  neighborhood_verified: boolean;
  reference_notes: string | null;
  location_type: LocationType | null;
  has_water_access: boolean | null;
  has_power_access: boolean | null;
  one_line: string;
  is_default: boolean;
  created_at: string;
};

/** PRICED: se eligen servicios con precio (Zelanto Car). QUOTE_VISIT: se agenda una visita para cotizar. */
export type BookingMode = "PRICED" | "QUOTE_VISIT";

export type Category = {
  id: string;
  name: string;
  brand_name: string | null;
  slug: string;
  description: string | null;
  is_active: boolean;
  requires_vehicle: boolean;
  booking_mode: BookingMode;
  quote_visit_duration_min: number | null;
};

export type CategoryRef = Pick<Category, "id" | "name" | "brand_name" | "booking_mode">;

export type Price = {
  id: string;
  size_class: SizeClass;
  price: string;
  duration_min: number;
  valid_from: string;
  valid_to: string | null;
};

export type Service = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  category_slug: string;
  prices: Price[];
};

export type ServiceRef = { id: string; name: string };

/** Rama activa tal como la manda GET /site/services (solo desde el servidor de Next.js). */
export type SiteService = {
  slug: string;
  name: string;
  brand_name: string | null;
  description: string | null;
  requires_vehicle: boolean;
  /** QUOTE_VISIT: sin precio en línea; "Solicitar servicio" agenda una visita para cotizar. */
  booking_mode: BookingMode;
  price_from: string | null;
};

export type VehicleRef = {
  id: string;
  display_name: string;
  color: string | null;
  plate: string | null;
};

export type QuoteItem = {
  category: CategoryRef;
  service: ServiceRef;
  /** null en una visita de cotización. */
  vehicle: VehicleRef | null;
  size_class: SizeClass | null;
  gross_price: string;
  duration_min: number;
};

export type Quote = {
  items: QuoteItem[];
  gross_price: string;
  discount_amount: string;
  net_price: string;
  duration_min: number;
  coupon_code: string | null;
};

export type BookingStatus =
  | "REQUESTED"
  | "RESCHEDULE_PROPOSED"
  | "CONFIRMED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentMethod = "CASH" | "TRANSFER";

export type BookingItem = {
  id: string;
  category: CategoryRef;
  service: ServiceRef;
  vehicle: VehicleRef | null;
  size_class: SizeClass | null;
  gross_price: string;
  duration_min: number;
  price_adjusted_from: string | null;
  adjustment_reason: string | null;
};

export type BookingEvent = {
  event_type: string;
  actor_role: Role | null;
  from_status: BookingStatus | null;
  to_status: BookingStatus | null;
  from_start: string | null;
  to_start: string | null;
  note: string | null;
  created_at: string;
};

export type Booking = {
  id: string;
  status: BookingStatus;
  categories: CategoryRef[];
  address: { id: string; alias: string | null; one_line: string };
  provider: { id: string; name: string } | null;
  items: BookingItem[];
  requested_start: string;
  proposed_start: string | null;
  proposal_reason: string | null;
  scheduled_start: string | null;
  scheduled_end: string | null;
  duration_min: number;
  gross_price: string;
  discount_amount: string;
  net_price: string;
  payment_method: PaymentMethod | null;
  payment_status: "PENDING" | "PAID";
  client_notes: string | null;
  cancellation_reason: string | null;
  rating: number | null;
  review_text: string | null;
  created_at: string;
  events?: BookingEvent[];
};

export type SchedulingRules = {
  timezone: string;
  business_days: number[]; // lunes=0 ... domingo=6
  open_time: string;
  close_time: string;
  slot_minutes: number;
  min_lead_minutes: number;
  max_days_ahead: number;
  max_items_per_visit: number;
};

export type PostalCodeInfo = {
  postal_code: string;
  state: string;
  municipality: string;
  city: string | null;
  settlements: { name: string; type: string; zone: string | null }[];
};
