/**
 * Local stub for the optional `lucide` peer dependency.
 *
 * TextBackground only loads lucide when an `icons` attribute is provided,
 * which none of our wallpapers use. Stubbing keeps the whole icon library
 * out of the bundle — glyphs fall back to plain text characters.
 */
const lucideStub = {} as Record<string, unknown>;
export default lucideStub;
