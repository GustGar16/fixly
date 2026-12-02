/** Errores de la API convertidos a algo que se puede mostrar al usuario. */

export class ApiError extends Error {
  status: number;
  /** Errores por campo (validación de FastAPI/Pydantic), p. ej. { phone: "..." }. */
  fieldErrors: Record<string, string>;

  constructor(message: string, status: number, fieldErrors: Record<string, string> = {}) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

type PydanticIssue = { loc?: (string | number)[]; msg?: string };

function cleanMessage(msg: string): string {
  // Pydantic antepone "Value error, " a los mensajes de los validadores.
  return msg.replace(/^Value error,\s*/i, "");
}

const GENERIC_FIELD_MESSAGES: Record<string, string> = {
  string_too_short: "Es muy corto",
  missing: "Este campo es obligatorio",
  value_error: "Valor inválido",
};

export function toApiError(status: number, data: unknown): ApiError {
  const detail = (data as { detail?: unknown } | null)?.detail;
  if (typeof detail === "string") return new ApiError(detail, status);

  if (Array.isArray(detail)) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of detail as (PydanticIssue & { type?: string })[]) {
      const field = String(issue.loc?.[issue.loc.length - 1] ?? "general");
      const message = issue.msg ? cleanMessage(issue.msg) : GENERIC_FIELD_MESSAGES[issue.type ?? ""];
      if (!fieldErrors[field]) fieldErrors[field] = message ?? "Valor inválido";
    }
    const first = Object.values(fieldErrors)[0];
    return new ApiError(first ?? "Revisa los datos", status, fieldErrors);
  }

  if (status >= 500) return new ApiError("Algo salió mal de nuestro lado. Intenta de nuevo.", status);
  return new ApiError("No se pudo completar la acción", status);
}
