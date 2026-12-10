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

/** Respuesta paginada (GET /bookings). */
export type Page<T> = { items: T[]; total: number; page: number; page_size: number };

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

export type CategoryRef = Pick<Category, "id" | "slug" | "name" | "brand_name" | "booking_mode">;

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
  /** El cupón por invitar aplicado (se pide con use_reward). */
  reward: Reward | null;
  /** El cupón por invitar que se puede usar en esta visita, aunque no se haya pedido. */
  available_reward: Reward | null;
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

/** Opciones de los filtros de Mis visitas, según las visitas del cliente (GET /bookings/filters). */
export type FilterOption = { value: string; label: string };
export type BookingFilterOptions = {
  categories: FilterOption[]; // value = slug de la rama
  addresses: FilterOption[];
  vehicles: FilterOption[];
};

/** Inicio de la cuenta (GET /bookings/summary). */
export type BookingSummary = {
  upcoming: Booking[];
  upcoming_total: number;
  pending_proposals: number;
  to_rate: Booking | null;
  to_rate_count: number;
  completed_count: number;
  spent_this_year: string;
  saved_total: string;
  year: number;
  /** key: slug de la rama, o "mixed" si la visita juntó varias ramas. */
  series: { key: string; label: string }[];
  /** Últimos 12 meses, del más antiguo al actual ("2026-12"). */
  months: { month: string; total: number; counts: Record<string, number> }[];
  last_by_category: { slug: string; label: string; active: boolean; last_completed_at: string }[];
  referral_code: string;
};

/** GET /referrals: quiénes se registraron con mi código (solo nombre corto, fecha y estado). */
export type ReferralStatus = "REGISTERED" | "FIRST_SERVICE" | "REWARDED";

/** Cupón por invitar: se gana cuando un invitado califica su primer servicio con precio. */
export type Reward = {
  discount_type: "PERCENT" | "FIXED";
  discount_value: string;
  expires_at: string | null;
};

export type ReferralSummary = {
  referral_code: string;
  /** El código sirve para invitar solo cuando ya terminó un servicio con precio. */
  code_active: boolean;
  reward_validity_days: number;
  /** Cupones vigentes sin usar; el primero es el que vence antes. */
  rewards: Reward[];
  total: number;
  active: number;
  rewarded: number;
  items: { name: string; joined_at: string; status: ReferralStatus }[];
};
