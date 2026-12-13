/** The words a viewer reads or hears; a program may pass its own. */
export const PROGRAM_IDENTITY_TEXTS = {
  /** The accessible name of a logo without one of its own. */
  logoLabel: "Program logosu",
  /** The accessible name of a program's logo: `"<display name> logosu"`. */
  programLogoLabel: (displayName: string): string => `${displayName} logosu`,
} as const;
