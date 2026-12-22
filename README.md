# Hidden Treasure Lodge — Phase 1

This Phase 1 implementation contains the homepage and shared layout only.

## Temporary visual assets

The photographs in `public/images` are copies of the supplied design-stage references.
The originals remain unchanged in `images`.

All photographs are temporary, unconfirmed references. They are not confirmed to depict
Hidden Treasure Lodge and must not be presented as property photographs on the public
site without written owner confirmation and appropriate rights.

The centralized image configuration is in `lib/images.ts`. Replace an asset by updating
the configuration and approved public asset, rather than editing individual page components.

## Navigation

The header and footer use homepage section anchors:

- `#accommodation`
- `#dining`
- `#events`
- `#experiences`
- `#wellness`
- `#gallery`
- `#contact`

Individual service pages are intentionally not generated in Phase 1.

## Homepage visual direction

The homepage uses a full-screen photographic hero, fixed transparent-to-solid navigation,
centered serif section headings, overlapping editorial imagery, rounded service cards,
a masonry-style gallery and a dark footer. This visual hierarchy is inspired by the
reference hotel website, while using the Hidden Treasure Lodge brand palette and supplied
temporary assets.

## Validation

Dependencies were not installed for this task. Run these commands after the project
dependencies are available:

- `npm run type-check`
- `npm run lint`
- `npm run build`
