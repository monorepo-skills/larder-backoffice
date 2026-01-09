# larder-backoffice

Internal tool for the Larder operations team: orders, invoice previews and delivery-slot capacity.

Still on `@larder/ui` 1.x and React 18. The storefront moved to `@larder/ui` 2.x in May, so two
majors of the design system ship to production. Upgrading needs the Button variant migration
(`primary` → `solid`) that the storefront already did once.

Invoice previews use `@larder/pricing-wasm`, the Rust pricing engine from
[larder-pricing](https://github.com/monorepo-skills/larder-pricing) compiled to WebAssembly.

History in this repository is synthetic; see the demo kit for the scenario map.
