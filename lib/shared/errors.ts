/** Why a program's identity was refused. */
export type ProgramIdentityErrorCode =
  | "INVALID_NAME"
  | "INVALID_SIZE"
  | "INVALID_ID"
  | "UNKNOWN_GLYPH"
  | "GLYPH_TAKEN"
  | "GLYPH_MISMATCH"
  | "NO_PROGRAM";

/** A refused name, glyph, size or program declaration; `code` says which. */
export class ProgramIdentityError extends Error {
  readonly code: ProgramIdentityErrorCode;

  constructor(code: ProgramIdentityErrorCode, message: string) {
    super(message);
    this.name = "ProgramIdentityError";
    this.code = code;
  }
}
