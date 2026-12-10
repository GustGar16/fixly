/**
 * Reglas de captura de los formularios. Son las mismas del backend
 * (`app/validation.py` en fixly-back): si cambias una, cambia la otra. Las longitudes
 * máximas son las de las columnas de la base.
 *
 * El backend es la autoridad: vuelve a validar todo y, además, rechaza en cualquier
 * campo los textos con HTML, scripts o instrucciones de SQL (`app/input_guard.py`),
 * con un mensaje que el formulario muestra debajo del campo. Aquí solo se adelanta lo
 * más común (etiquetas, `javascript:`, plantillas y caracteres invisibles) para no
 * esperar a la respuesta.
 */
import type { UseFormRegisterReturn } from "react-hook-form";

export const LIMITS = {
  name: 120,
  email: 254,
  phone: 10,
  password: 128,
  postalCode: 5,
  street: 200,
  number: 20,
  alias: 60,
  neighborhood: 120,
  references: 500,
  color: 40,
  plate: 10,
  nickname: 60,
  make: 80,
  model: 120,
  notes: 1000,
  reason: 500,
  review: 2000,
  coupon: 30,
  referral: 20,
  contactMessage: 1000,
} as const;

/** Regresa true si el valor sirve, o el mensaje de error. Sirve para `validate` de React Hook Form. */
export type Check = (value: string) => true | string;

// Mismos textos que MESSAGES de app/input_guard.py.
const UNSAFE: [RegExp, string][] = [
  [
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]/,
    "El texto trae caracteres invisibles o de control. Escríbelo de nuevo, sin copiar y pegar.",
  ],
  [/<[a-z!?/]/i, "No se aceptan etiquetas HTML ni código (por ejemplo < >). Quítalas e intenta de nuevo."],
  [/\b(?:java|vb|live)script\s*:/i, "No se acepta código en este campo. Quítalo e intenta de nuevo."],
  [/\{\{|\{%|\$\{/, "No se aceptan llaves de plantilla como {{ }} o ${ }. Quítalas e intenta de nuevo."],
];

/** El mensaje si el texto trae código o caracteres de control; null si está bien. */
export function unsafeText(value: string): string | null {
  return UNSAFE.find(([re]) => re.test(value))?.[1] ?? null;
}

/** Una sola línea, como la limpia el backend. */
export const oneLine = (value: string) => value.normalize("NFC").replace(/\s+/g, " ").trim();
/** Caracteres (no unidades de UTF-16): un emoji cuenta como uno, igual que en Python. */
const length = (value: string) => Array.from(value).length;

/** Letras de cualquier idioma (con acentos), dígitos si se piden y los signos de `extra`. */
function charset(extra: string, digits = false): RegExp {
  const escaped = extra.replace(/[\\\]\[^-]/g, "\\$&");
  return new RegExp(`^[\\p{L}${digits ? "0-9" : ""}${escaped}]+$`, "u");
}

type Rule = {
  /** Mensaje si está vacío. Sin él, el campo es opcional. */
  required?: string;
  min?: number;
  max: number;
  chars?: [RegExp, string];
  first?: [RegExp, string];
  needLetter?: string;
  multiline?: boolean;
  extra?: Check;
};

function rule(r: Rule): Check {
  return (raw) => {
    const value = r.multiline ? (raw ?? "").normalize("NFC").trim() : oneLine(raw ?? "");
    if (!value) return r.required ?? true;
    if (r.min && length(value) < r.min) return `Debe tener al menos ${r.min} caracteres`;
    if (length(value) > r.max) return `Debe tener máximo ${r.max} caracteres`;
    const unsafe = unsafeText(value);
    if (unsafe) return unsafe;
    if (r.chars && !r.chars[0].test(value)) return r.chars[1];
    if (r.first && !r.first[0].test(value)) return r.first[1];
    if (r.needLetter && !LETTER.test(value)) return r.needLetter;
    return r.extra ? r.extra(value) : true;
  };
}

// Correo práctico: letras, números y . _ % + - antes de la @, y un dominio con punto.
const EMAIL =
  /^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9_%+-])?@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;
const EMAIL_MESSAGE = "Escribe un correo válido, por ejemplo nombre@correo.com";

// Con new RegExp: tsconfig apunta a ES5 y no acepta la bandera u en literales.
const LETTER = new RegExp("\\p{L}", "u");
const STARTS_ALNUM: [RegExp, string] = [new RegExp("^[\\p{L}0-9]", "u"), "Empieza con una letra o un número"];
const NUMBER_CHARS: [RegExp, string] = [
  charset(" ./#-", true),
  "Usa solo letras, números y los signos . / # - (por ejemplo 12-B o S/N)",
];

const freeText = (max: number, required?: string, min?: number) => rule({ max, required, min, multiline: true });

export const check = {
  personName: rule({
    required: "Escribe tu nombre",
    min: 2,
    max: LIMITS.name,
    chars: [charset(" '’.-"), "Escribe tu nombre solo con letras; se valen espacios, punto, guion y apóstrofo"],
    first: [new RegExp("^\\p{L}", "u"), "El nombre empieza con una letra"],
  }),
  email: ((raw) => {
    const value = (raw ?? "").trim().toLowerCase();
    if (!value) return "Escribe tu correo";
    if (value.length > LIMITS.email) return `Debe tener máximo ${LIMITS.email} caracteres`;
    return (EMAIL.test(value) && !value.includes("..")) || EMAIL_MESSAGE;
  }) as Check,
  /** Al entrar solo se revisa la forma básica (como el backend). */
  loginEmail: ((raw) => {
    const value = (raw ?? "").trim();
    if (!value) return "Escribe tu correo";
    if (value.length > LIMITS.email) return `Debe tener máximo ${LIMITS.email} caracteres`;
    return (!value.includes(" ") && value.split("@").length === 2) || EMAIL_MESSAGE;
  }) as Check,
  phone: ((raw) => {
    const digits = (raw ?? "").replace(/\D/g, "");
    if (!digits) return "Escribe tu celular";
    if (digits.length !== 10) return "Escribe los 10 dígitos de tu celular";
    return !/^[01]/.test(digits) || "Revisa tu celular: en México no empieza con 0 ni con 1";
  }) as Check,
  postalCode: ((raw) => {
    const value = (raw ?? "").trim();
    if (!value) return "Escribe el código postal";
    return /^\d{5}$/.test(value) || "El código postal son 5 dígitos";
  }) as Check,
  street: rule({
    required: "Escribe la calle",
    min: 2,
    max: LIMITS.street,
    chars: [charset(" .,#'’\"/()°ºª-", true), "Usa letras, números y los signos . , # / ( ) ' \" ° -"],
    needLetter: "Escribe el nombre de la calle",
  }),
  extNumber: rule({ required: "Falta el número", max: LIMITS.number, chars: NUMBER_CHARS, first: STARTS_ALNUM }),
  intNumber: rule({ max: LIMITS.number, chars: NUMBER_CHARS, first: STARTS_ALNUM }),
  alias: rule({
    max: LIMITS.alias,
    chars: [charset(" .,'’#-", true), "Usa solo letras, números y los signos . , ' # -"],
  }),
  neighborhood: rule({
    required: "Elige tu colonia",
    min: 2,
    max: LIMITS.neighborhood,
    chars: [charset(" .,()[]'’\"/°´#-", true), "Usa letras, números y los signos . , ( ) [ ] ' \" / ° -"],
    needLetter: "Escribe el nombre de la colonia",
  }),
  references: freeText(LIMITS.references),
  color: rule({
    min: 2,
    max: LIMITS.color,
    chars: [charset(" -/."), "Escribe el color solo con letras (por ejemplo, Gris Oxford)"],
  }),
  plate: ((raw) => {
    const value = (raw ?? "").replace(/\s/g, "").toUpperCase();
    if (!value) return true;
    if (!/^[A-Z0-9-]+$/.test(value) || value.startsWith("-") || value.endsWith("-"))
      return "Las placas llevan solo letras, números y guiones";
    const count = value.replace(/-/g, "").length;
    return (count >= 4 && count <= 8) || "Las placas llevan de 4 a 8 letras o números";
  }) as Check,
  nickname: rule({
    max: LIMITS.nickname,
    chars: [charset(" .,'’\"#-", true), "Usa solo letras, números y los signos . , ' \" # -"],
  }),
  make: rule({
    required: "Escribe la marca",
    max: LIMITS.make,
    chars: [charset(" .-&'’/", true), "Usa solo letras, números y los signos . - & ' /"],
    needLetter: "Escribe el nombre de la marca",
  }),
  model: rule({
    required: "Escribe el modelo",
    max: LIMITS.model,
    chars: [charset(" .-&'’/+()", true), "Usa solo letras, números y los signos . - & ' / + ( )"],
  }),
  notes: freeText(LIMITS.notes),
  reason: freeText(LIMITS.reason),
  review: freeText(LIMITS.review),
  contactMessage: freeText(LIMITS.contactMessage, "Por favor cuéntanos brevemente", 10),
  coupon: ((raw) => {
    const value = (raw ?? "").trim();
    if (!value) return "Escribe el cupón";
    return /^[A-Za-z0-9_-]{3,30}$/.test(value) || "El cupón lleva de 3 a 30 letras o números, sin espacios";
  }) as Check,
  referral: ((raw) => {
    const value = (raw ?? "").trim();
    return !value || /^[A-Za-z0-9]{4,20}$/.test(value) || "El código de invitación lleva solo letras y números";
  }) as Check,
};

// Partículas en minúscula dentro de un nombre (igual que NAME_PARTICLES del backend).
const NAME_PARTICLES = new Set(["de", "del", "la", "las", "los", "y", "e", "van", "von", "der", "da", "di"]);
const NAME_SEGMENT = new RegExp("\\p{L}+", "gu");
const UPPER_FIRST = new RegExp("^\\p{Lu}", "u");
const HAS_LOWER = new RegExp("\\p{Ll}", "u");

/**
 * Como capitalize_name del backend: "ana lopez" y "ANA LOPEZ" quedan "Ana Lopez",
 * también tras guion o apóstrofo (María-José, O'Brien); partículas en minúscula salvo
 * al inicio, y se respeta una palabra con mayúsculas a propósito (McDonald).
 */
export function capitalizeName(raw: string): string {
  return oneLine(raw)
    .split(" ")
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (index > 0 && NAME_PARTICLES.has(lower)) return lower;
      if (UPPER_FIRST.test(word) && HAS_LOWER.test(word)) return word;
      return lower.replace(NAME_SEGMENT, (part) => part.charAt(0).toUpperCase() + part.slice(1));
    })
    .join(" ");
}

/** El mensaje de error o null (para formularios sin React Hook Form). */
export function problem(rule: Check, value: string): string | null {
  const result = rule(value);
  return result === true ? null : result;
}

// --- Filtros mientras se escribe o se pega ---------------------------------------------

/** Solo dígitos, hasta `max`. Con `mxPhone`, quita el +52 (o +521) de un número pegado. */
export function onlyDigits(value: string, max: number, mxPhone = false): string {
  let digits = value.replace(/\D/g, "");
  if (mxPhone) {
    if (digits.length === 13 && digits.startsWith("521")) digits = digits.slice(3);
    else if (digits.length === 12 && digits.startsWith("52")) digits = digits.slice(2);
  }
  return digits.slice(0, max);
}

/** El celular guardado (+525512345678) como lo captura el formulario: 10 dígitos. */
export const phoneDigits = (phone: string | null | undefined) => onlyDigits(phone ?? "", LIMITS.phone, true);
export const toPhone = (value: string) => onlyDigits(value, LIMITS.phone, true);
export const toPostalCode = (value: string) => onlyDigits(value, LIMITS.postalCode);
export const toPlate = (value: string) => value.toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, LIMITS.plate);
export const toCoupon = (value: string) => value.toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, LIMITS.coupon);
export const toReferral = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, LIMITS.referral);

/** Al salir del campo, el nombre queda con mayúscula inicial (el backend lo guarda igual). */
export function capitalizedOnBlur(field: UseFormRegisterReturn): UseFormRegisterReturn {
  return {
    ...field,
    onBlur: (event) => {
      const input = event.target as HTMLInputElement;
      const next = capitalizeName(input.value);
      if (next !== input.value) {
        input.value = next;
        void field.onChange({ target: input, type: "change" });
      }
      return field.onBlur(event);
    },
  };
}

/**
 * Aplica un filtro a un campo de React Hook Form antes de que lo lea: el valor que no
 * sirve (letras en el celular, espacios en las placas) ni siquiera aparece.
 */
export function filtered(field: UseFormRegisterReturn, filter: (value: string) => string): UseFormRegisterReturn {
  return {
    ...field,
    onChange: (event) => {
      const input = event.target as HTMLInputElement;
      const next = filter(input.value);
      if (next !== input.value) input.value = next;
      return field.onChange(event);
    },
  };
}
