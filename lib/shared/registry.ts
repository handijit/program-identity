import { ProgramIdentityError } from "./errors";
import { glyphOf, type GlyphName } from "./glyphs";
import { displayName, programId } from "./names";
import { PROGRAMS as ALL_PROGRAMS } from "./programs/all";
import { INTERNAL_PROGRAMS as INTERNAL } from "./programs/internal";

/** A registered program: its full name as in program-docs and its pictogram. */
export type ProgramEntry = { readonly name: string; readonly glyph: GlyphName };

/** The registry: program id (D36) → entry. */
export type ProgramRegistry = Readonly<Record<string, ProgramEntry>>;

/** What a program declares in its package.json under `handijitProgram`. */
export type ProgramDeclaration = { name: string; glyph: string; id?: string };

/** A program's resolved identity. */
export type ProgramIdentity = {
  readonly id: string;
  readonly name: string;
  readonly displayName: string;
  readonly glyph: GlyphName;
};

/**
 * Every Han Dijit desktop program whose glyph is drawn, by id; two programs never share a glyph
 * (D35). Generated from program-docs/programlar/*.json by scripts/sync-programs.mjs.
 */
export const PROGRAMS: ProgramRegistry = ALL_PROGRAMS;
export { PROGRAMS_BY_ENGINE } from "./programs/all";

/**
 * Han Dijit's own development programs (`sablon`: the desktop template, `referans`: its reference):
 * a logo like any program, but no product, so never in `PROGRAMS` or the store.
 */
export const INTERNAL_PROGRAMS: ProgramRegistry = INTERNAL;

/**
 * Checks a registry: every key is its program's id, every glyph is in the library, and no two
 * programs share a glyph (`GLYPH_TAKEN`).
 */
export const assertValidRegistry = (registry: ProgramRegistry): void => {
  const owners = new Map<string, string>();
  for (const [id, entry] of Object.entries(registry)) {
    if (programId(entry.name) !== id)
      throw new ProgramIdentityError(
        "INVALID_NAME",
        `The registry keys "${entry.name}" as "${id}"; its id is "${programId(entry.name)}"`
      );
    glyphOf(entry.glyph);
    const owner = owners.get(entry.glyph);
    if (owner !== undefined)
      throw new ProgramIdentityError(
        "GLYPH_TAKEN",
        `"${id}" and "${owner}" both use the glyph "${entry.glyph}"; two programs may not share one`
      );
    owners.set(entry.glyph, id);
  }
};

/**
 * A program's identity from its declaration, checked against the registry: the glyph must be in
 * the library, the explicit id (if any) must be the derived one, a registered program keeps its
 * registered glyph (`GLYPH_MISMATCH`), and no program may take another's glyph (`GLYPH_TAKEN`).
 * A program not registered yet passes with a free glyph; register it in the next release.
 */
export const resolveProgram = (
  declaration: ProgramDeclaration,
  registry: ProgramRegistry = { ...PROGRAMS, ...INTERNAL_PROGRAMS }
): ProgramIdentity => {
  const { name, glyph } = declaration;
  const id = programId(name);
  if (declaration.id !== undefined && declaration.id !== id)
    throw new ProgramIdentityError(
      "INVALID_NAME",
      `"${name}" has the id "${id}", not "${String(declaration.id)}"`
    );
  glyphOf(glyph);
  const registered = registry[id];
  if (registered !== undefined && registered.glyph !== glyph)
    throw new ProgramIdentityError(
      "GLYPH_MISMATCH",
      `"${id}" is registered with the glyph "${registered.glyph}", not "${glyph}"`
    );
  const owner = Object.entries(registry).find(
    ([other, entry]) => other !== id && entry.glyph === glyph
  );
  if (owner !== undefined)
    throw new ProgramIdentityError(
      "GLYPH_TAKEN",
      `The glyph "${glyph}" belongs to "${owner[0]}"; two programs may not share one`
    );
  return {
    id,
    name: name.trim().replace(/\s+/gu, " "),
    displayName: displayName(name),
    glyph: glyph as GlyphName,
  };
};
