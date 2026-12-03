/** Shared layout class strings. */
export const container = "mx-auto w-full max-w-[1320px] px-5 sm:px-8";

/** Join truthy class names. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
