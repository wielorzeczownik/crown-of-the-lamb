# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.1.2](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v3.1.1...v3.1.2) - 2026-12-07

### Dependencies

- Pin picoserve to 0.20.1, 0.21 freezes the main loop on portal reload (#253) ([7fe608a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7fe608af1068cba721fd6b918cc540cbddf8ba03))

## [3.1.1](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v3.1.0...v3.1.1) - 2026-12-07

### Bug Fixes

- Pin esp toolchain back to 1.97, 1.100 firmware hangs at boot (#252) ([312c038](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/312c0385fd871f444be097139bc37d1efa7cbfef))

## [3.1.0](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v3.0.5...v3.1.0) - 2026-12-07

### Features

- Sign OTA images, move to Rust 1.100 and tidy portal and firmware (#249) ([209143a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/209143abe61a9e72112535f0d43d75eb5eab8054))

### Documentation

- Refresh portal screenshots and fit all tabs at full width (#250) ([ebef071](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ebef07125636f669681fe6534825328d5dfef67a))
- Link tech badges to their homepages ([eddc94e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/eddc94e52ea3a96a26e16a8841a0a2b5cea97a28))
- Move logo above title and tidy badges ([60d8774](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/60d8774bffd69e855832cb39322c7810448ce358))

### CI/CD

- Run label and assign on pull_request now that pull_request_target is blocked (#251) ([e996210](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e9962107ed24ce46536ef3ae7773fd5a3ff2408b))
- Update anchore/sbom-action action to v0.24.4 (#237) ([4e610b1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4e610b1963c066d6e82c067c48208cf1f6130e0f))
- Update softprops/action-gh-release action to v3.0.5 (#239) ([1a799da](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1a799dad2aeef4bcac50dab5f56d5bcb7e80d027))
- Update dependency prettier to v3.10.2 (#238) ([e229831](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e2298310d642b5650e6d85fc3ef8257555de0d30))
- Update taiki-e/install-action action to v2.90.11 (#240) ([670d93b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/670d93ba49a948492079b16a5d17e85339d9ad87))
- Update davidanson/markdownlint-cli2-action action to v25.1.0 (#245) ([b6e8799](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b6e8799942b6e5693895c3cbe98ba9a305a87415))
- Update dtolnay/rust-toolchain digest to 3900882 (#216) ([a77390b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/a77390be141bc77d4e5059c12a9b7aed99c3e6ab))
- Update taiki-e/install-action action to v2.90.8 (#230) ([ebc612b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ebc612ba5a7e70b7c1ae850c14204b6a6061b59a))

### Dependencies

- Lock file maintenance (#248) ([c76bd81](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c76bd813384e2984f530f04b5e116eb620412a3c))
- Update rust crate edge-dhcp to v0.8.1 (#236) ([bad50cc](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/bad50cc645353c32f6dda54150320e16c17f294d))
- Update stylelint (#244) ([e3b3e10](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e3b3e109294ad077ce29c9f240f4330d147cc6c3))
- Update dependency eslint-config-prettier to v10.1.9 (#234) ([e46088b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e46088b2862a03fef5b07815f9c19148cf11307f))
- Update rust crate micromath to v2.2.0 (#243) ([c7739df](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c7739df5b018452d567ed8096063bfbb402ed9ca))
- Update dependency vite to v8.4.1 (#235) ([833ce0e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/833ce0ebe6a96a8d37803bb7b05c5ab68a119970))
- Update dependency eslint to v10.16.0 (#241) ([4dfaa67](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4dfaa67003f099b159e52d40d4a55c5bd909214f))
- Update rust crate picoserve to 0.21.0 (#246) ([dde5d4e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/dde5d4edd90531afcf72c836f9a030b8c6abf38d))
- Update dependency subset-font to v2.10.0 (#242) ([4efa505](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4efa505d163c6026cf3c11255eb4c4e811ce7949))
- Update dependency eslint-plugin-unicorn to v80 (#247) ([07687bf](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/07687bf929b1e3cfc958ec1c717d60ad28f3fc39))
- Update rust crate esp-hal to v1.2.3 (#229) ([e2d6eb2](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e2d6eb2e3c0bb88373cfd6abcbaf762ad382bb06))
- Update dependency typescript-eslint to v8.74.0 (#231) ([4a87359](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4a87359022a56ee52ceeafc68d654bee62b42483))
- Update dependency eslint-plugin-sonarjs to v4.2.3 (#227) ([23ee678](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/23ee678161a7d93781770c6df96bc99384534266))
- Update dependency vitest to v5.1.2 (#228) ([7a33b2c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7a33b2cb9d8516eadfc7532bcd5e2b95b4677860))
- Update dependency vite to v8.4.0 (#232) ([957301c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/957301c3f0dea84f732b653a15e92bc2f50ea1e2))
- Update html-eslint monorepo to v0.69.0 (#233) ([2ddb3ff](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2ddb3ffa3e03f5476e70561d06376b0190088777))
- Update dependency @types/node to v26.6.11 (#226) ([70d9b06](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/70d9b06007d0523b3b3fb046f3b7fdbb09d80094))

## [3.0.5](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v3.0.4...v3.0.5) - 2026-11-23

### Bug Fixes

- Never pull the backlight pin low (#215) ([2930e13](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2930e13c0b996cc9873361e68c1a620e2831197a))

### Documentation

- Make contributing, security and issue forms friendlier (#224) ([4614c2b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4614c2bbb0094e7ea0c873b6af8425bd3bd9f850))

### Styling

- Add painted edge filter and red dark-mode ink (#225) ([0d02626](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/0d0262622d88eaebe16adbb02562ec9781ae741c))

### CI/CD

- Update taiki-e/install-action action to v2.90.5 (#220) ([4133311](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/41333118ebe4f32d01158a398f3f4bd6e6284869))

### Dependencies

- Update stylelint (#223) ([8ad0a58](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8ad0a58849c6299f9d8157f9a727e938509d55ff))
- Update dependency typescript-eslint to v8.73.0 (#222) ([3d7b0a1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3d7b0a1ec4eee77b5d41768bbe720c14402b04db))
- Update dependency eslint to v10.15.0 (#221) ([c32c342](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c32c3429bb3dc2e60132b1256ed1a9b80d86afee))
- Update rust crate simple-dns to v0.13.1 (#219) ([9289fd8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9289fd8b40bdef44a7eb2ba2a2646819e0eb30b3))
- Update dependency vitest to v5.1.1 (#218) ([712c5aa](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/712c5aaa4a61c689c2a613b17e1655e2ffbf2343))
- Update dependency stylelint-config-recess-order to v7.10.1 (#217) ([71021e2](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/71021e2f1fed241f66a6a967cbed3bb9dc560c0b))

## [3.0.4](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v3.0.3...v3.0.4) - 2026-11-19

### Security

- Update rust crate heapless to v0.9.4 [security] (#214) ([be04c7d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/be04c7d540be37eef19dbe1d4cebad3c0f36034b))

### Documentation

- Switch the logo with the github theme ([2ce6937](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2ce693789015b47a242b1efa7911d7aa0a07eca3))
- Replace the png logo with an animated svg ([2849516](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/284951688e20505ddf264bccfdef92078cc482c1))
- Move wiring after the bill of materials ([e62a777](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e62a7776879e5aa64538a3d704b27813f4952ea8))
- Show every esp32 pin in the grouped wiring diagram (#213) ([5a0783d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/5a0783da7031d3061865faf2dd34209d85e83396))
- Update readme, screenshots and logo for the new OTA tab (#212) ([e7ef507](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e7ef507dd70369b82ca4a5c28f807eab721dd816))

### CI/CD

- Update dependency prettier to v3.10.1 (#210) ([0fb6214](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/0fb62142536efd15b49f46e2690f2ad7d1011e61))
- Update taiki-e/install-action action to v2.90.3 (#211) ([8df6e9b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8df6e9bdd6a009f89f4e2dfc72a2c14f57f77416))
- Update dependency espflash to v4.7.0 (#209) ([454ff51](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/454ff513fbcb4153dee9484aba58cd1e094f7bbe))
- Update softprops/action-gh-release action to v3.0.4 (#207) ([44ea7d2](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/44ea7d29de36910547bcf5be262996c5111ac66e))

### Dependencies

- Update html-eslint monorepo to v0.68.0 (#208) ([60532a3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/60532a31ec719278ec510bde7878c3b1479491c8))
- Update dependency vite to v8.3.8 (#206) ([5a69440](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/5a69440bef32b0fb209b9a7cd69f143170127fce))

## [3.0.3](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v3.0.2...v3.0.3) - 2026-11-16

### Build System

- Drop autoprefixer ([e42588a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e42588aa3b90b965b66c3fb7d0563246bde5b12e))

### CI/CD

- Update taiki-e/install-action action to v2.89.1 (#200) ([c985679](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c98567958307669d7e087edc44fcb88b724bbf2b))
- Create lightweight tags ([ce24883](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ce248830207444781aabd134368e08ddc5a63330))
- Update swatinem/rust-cache action to v2.9.3 (#189) ([0881310](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/0881310fa78edd4f455c4d4a88ac2747b72aa733))
- Update taiki-e/install-action action to v2.87.31 (#190) ([500f8f9](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/500f8f9de1baea654c6ecc64f00f75d44ebabcb3))
- Update davidanson/markdownlint-cli2-action action to v25 (#194) ([d4a11dd](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d4a11dd9a55d7a502c8dd2cc0bea62d352d57b17))
- Update pozil/auto-assign-issue action to v4.1.0 (#192) ([9a66ed1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9a66ed1f5fed4ba3c23ad85987b91d4a228dd316))
- Update dependency espup to 0.19.0 (#191) ([11a6f9f](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/11a6f9f13807aca71f6d650eeae73624f6e41061))
- Update taiki-e/install-action action to v2.87.29 (#180) ([47a1dbf](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/47a1dbf8aaa442a7d854ee772c5ee74617babdb0))

### Dependencies

- Update dependency typescript-eslint to v8.72.2 (#205) ([d624781](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d6247813c291dd13bc8c394e7362cc176328e899))
- Update rust crate simple-dns to 0.13.0 (#201) ([59fc378](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/59fc37859f93f6b12ff4fb6bc026bbad4418331a))
- Lock file maintenance (#204) ([7be8611](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7be86111e4bdb66943e78bee6e066fadf797acc4))
- Update dependency stylelint-config-recess-order to v7.10.0 (#198) ([74904d8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/74904d8342768fef5d906e788e4cd5df5277e3d0))
- Update dependency eslint to v10.14.0 (#197) ([1bc62c1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1bc62c17b9e34e3f37215622f3a650f6651c4321))
- Update dependency vitest to v5.1.0 (#199) ([d381186](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d3811862586dff32dec9320ac9cf580aab3d2736))
- Update dependency vite to v8.3.6 (#196) ([d9e1b2e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d9e1b2e5a5a140b97f1963ed6fe08b3fb6044f19))
- Lock file maintenance (#195) ([33da691](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/33da6916d1074b460311f2a21948d3cb89bfb928))
- Update dependency typescript-eslint to v8.72.1 (#188) ([40400c0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/40400c0e4425408750315d7622259d04c8d373df))
- Update dependency autoprefixer to v10.6.2 (#187) ([a7665de](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/a7665de04bb650761c1923aef3ec00544fa17f3d))
- Update node.js to v26 (#193) ([225471b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/225471b4d8daa203a27a147a2d0564a489e932d6))
- Lock file maintenance (#186) ([1d66c73](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1d66c73cc8ec87aca04d6d3217cb75a434225b4d))
- Update dependency typescript-eslint to v8.72.0 (#183) ([2f5dcbc](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2f5dcbc3e0d41541d019a44505a0295ced071dfc))
- Update dependency stylelint-config-recess-order to v7.9.0 (#182) ([6fae8d9](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6fae8d9677a0723d47fe4a27f880fc90170f9a06))
- Update dependency eslint-plugin-unicorn to v79 (#184) ([e745c05](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e745c0520edc43621fa8f7dedfd66100c361d995))
- Update dependency eslint to v10.13.0 (#181) ([2fb4014](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2fb4014a24fe6d4b95bc43317c75a6cc49422dd6))
- Update dependency vite-plugin-singlefile to v2.3.4 (#179) ([05d8738](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/05d87385f777d7f5a56f837c0990dccf1bc9a975))
- Update dependency vite to v8.3.5 (#178) ([2831598](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2831598cd821dec9c58070ac877d1988036cf55b))

## [3.0.2](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v3.0.1...v3.0.2) - 2026-10-26

### Bug Fixes

- Install cargo-edit with stable toolchain ([e8a5972](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e8a5972b2de577be65636987f600817aa11119b3))
- Draft releases before uploading assets (#175) ([30d8f32](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/30d8f3201f7026ff3cceef81da81caef174bc27d))

### CI/CD

- Update dtolnay/rust-toolchain digest to b725eda (#176) ([e1113c6](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e1113c65970c8f2f4fc11b3dbafb5b5d6dcb451c))
- Cut release candidates on push and stable releases weekly (#174) ([b2931f5](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b2931f5f9260dcbc506b8d773bfcde487d965422))

### Dependencies

- Update dependency stylelint-config-recess-order to v7.8.2 (#177) ([dda484e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/dda484ec873d937c837ec39b8c5b6022a1eb2d81))

## [3.0.1](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v3.0.0...v3.0.1) - 2026-10-21

### Bug Fixes

- Match breaking changes by field so they get their own section ([2665393](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2665393466082285d05885511f9c53e489531619))
- Group fix(deps) updates under dependencies ([f175f35](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f175f35b89ab376283f582b2edd27e2ad3a0f75e))

### Documentation

- Explain how to verify attestations in release notes ([beea8a2](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/beea8a2db338f2f2c8a9d9177ab9dd5b92f8d225))
- Use shared pull request template from .github ([378d9a6](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/378d9a6420409f7486d9ff497f26f16c81cc5232))
- Use shared code of conduct from .github ([fec44ea](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/fec44eae8bd11f21b74274b17ce4bbcd40d0e7f0))

### Build System

- Use built-in manager for workflow tool versions ([9150584](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9150584f7d6fd1bd9c86901e2df8b0280888f036))
- Drop rules covered by shared preset ([3f7c461](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3f7c4611efb22797c878e86c5e7c7b9ea4cd8df4))
- Group esp-rs and embassy crates by source repository ([1a65cf5](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1a65cf57a76c6e4a97bacc68fe7989711ec6a3ce))
- Drop descriptions ([372a8b3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/372a8b37412bbf0c59e5490cc6a6cbdaf9c4515e))
- Extend shared preset from .github ([f4dc9a5](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f4dc9a5d7fd4d3f4f6530cdcaca58e68617cea92))
- Open one pull request per dependency (#171) ([b7a8f76](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b7a8f7620d99edebad88d73b13fc5bacd83bea2f))
- Update all non-major (#169) ([ff545f0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ff545f0b29cc5ba3be3d6471a4365d2a07c1da20))
- Let stable cargo read the manifest (#168) ([9a738cc](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9a738cc50831b5f7e1afebae42a0598e8e8bd94b))
- Update html-eslint monorepo to v0.67.0 (#162) ([7c929ee](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7c929ee6ce595d3e52ce69097c715cb458259b46))

### CI/CD

- Attach an spdx sbom to releases ([1b72ef7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1b72ef7176702c2265ca0ef8849cf4edf41c6d02))
- Move pinned tool versions to workflow env ([f316cfa](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f316cfa1c9c722ba92bfc34170dd702c4b0d674f))
- Authenticate github api calls (#172) ([9d706bc](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9d706bc9a3b3c872460cac7e173c2fd0ec71ac4c))
- Name the release jobs like the other repos (#167) ([5c26286](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/5c2628604188c75632058d13661c3360ada0da40))
- Hand dependency fixes to renovate (#166) ([7f27e0b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7f27e0b0caf94caf8d6f25def21b72baa30ba3b0))
- Merge light checks into one job and render audit reports ([4b22868](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4b228685ef1df1b915fc9b8318744e235c5fbc22))
- Batch updates weekly and skip bot PRs in label/assign ([ff13617](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ff13617a390fe48e0dfeca58a6fa0a9fa060a824))

### Dependencies

- Lock file maintenance (#170) ([33e4c53](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/33e4c535b33ebc4200489ab5636db4bfe00e7c07))

## [3.0.0](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v2.1.0...v3.0.0) - 2026-10-17

### Breaking Changes

- Drop the old config layout (#164) ([a5c10c0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/a5c10c0c8e4f7b76e16ed07adbb4b60d6499a512))

## [2.1.0](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v2.0.2...v2.1.0) - 2026-10-17

### Features

- Make the eye feel alive (#163) ([6946ff7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6946ff73eb1a5344303c0109f89308b15cdd3ada))

## [2.0.2](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v2.0.1...v2.0.2) - 2026-10-17

### Bug Fixes

- Keep the panel off until the first frame is drawn ([6c658b9](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6c658b91500dd4c0870d50258a1c8ff66d4542c8))

## [2.0.1](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v2.0.0...v2.0.1) - 2026-10-17

### Bug Fixes

- Keep backlight off until the first frame is drawn (#160) ([1d4daf2](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1d4daf230738c73bfef34e07e141d40d35258ad9))

### Performance

- Perf/display-dma (#158) ([55021dc](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/55021dc8f3ecd9d3f12ccacc2991ffc062344220))

### CI/CD

- Update taiki-e/install-action action to v2.87.27 (#159) ([69c2bd2](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/69c2bd2870657b2ea61c3551dec050b01a4019d2))

## [2.0.0](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.13...v2.0.0) - 2026-10-16

### Breaking Changes

- Bring back OTA updates (#157) ([f9a3bd0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f9a3bd06ed7efdca237e8af81f0fa1c9f0569030))

### Build System

- Update dependency eslint-plugin-unicorn to v78 (#156) ([b645f8f](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b645f8f08ea8efe844314ceefa14fac651245dde))
- Update dependency typescript-eslint to v8.71.2 (#155) ([2d4cb3e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2d4cb3e723b6ea115094842faf326a4b3872dd86))
- Update dependency vitest to v5.0.4 (#154) ([984d796](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/984d7965422c26d2dddb199a8a1cf1005c3e0b99))

### CI/CD

- Update actions/setup-node action to v7.1.0 (#153) ([b5aef2a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b5aef2a5d916d6e0503217f51f5808fed5268332))

## [1.1.13](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.12...v1.1.13) - 2026-10-14

### Dependencies

- Update esp-rs crates (#84) ([d601e38](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d601e382bcb8a20d7ef1637d0c6535273462cf1d))

## [1.1.12](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.11...v1.1.12) - 2026-10-14

### Build System

- Update dependency eslint-plugin-unicorn to v77 (#140) ([37107da](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/37107da3d6939abcc7812ecbc2b27428120be4fa))
- Update dependency prettier to v3.9.10 (#149) ([010e2d3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/010e2d30495782a1676e3ddb62cebf8beaf1d047))
- Update dependency @types/node to v26.6.5 (#147) ([f3f4ca8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f3f4ca812ae642a3d9e9c988ea4d1a55c1fdda17))
- Update dependency vite to v8.3.4 (#146) ([f8266a7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f8266a77175ccaafc44f3d9468eb302c814ca44d))
- Resolve audit advisories ([6965980](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6965980463d2fc241a2f8f59a228fa575ca24d90))
- Update dependency vite to v8.3.3 (#144) ([b9ff017](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b9ff017876e243129a947fc1859fa28d44603ec4))
- Update dependency typescript-eslint to v8.71.1 (#142) ([44c093e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/44c093e7e0c895f217de01cb6608b42ed2c7b323))
- Resolve audit advisories ([4ed6ab8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4ed6ab897f9ec367cbb2c342788e7d3886a2c4e9))
- Update dependency eslint to v10.12.0 (#139) ([3f99512](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3f99512fd7ea50264185d20defb49b7abb8a69bb))
- Update dependency @types/node to v26.6.4 (#137) ([648f91f](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/648f91f26bff85e57dadef924c3d1902d617cd9f))
- Update dependency stylelint to v17.16.0 (#136) ([301cb05](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/301cb058af3f39b7d846de157e21ac3b254bb2e2))
- Update dependency vite to v8.3.2 (#135) ([bc02a95](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/bc02a958749a267f15024298013612c7234edc0a))

### CI/CD

- Update artifact actions (#151) ([9ed838f](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9ed838f5682fc940ef385389bc3653cbdfacef4b))
- Update taiki-e/install-action action to v2.87.26 (#150) ([3a5ae3c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3a5ae3cfa315c3e728e8e4f0e22eb908400b5c9c))
- Update taiki-e/install-action action to v2.87.25 (#148) ([9b63fee](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9b63fee1003f4cb1ceefdc50eb557ceaa4d55a1b))
- Update github actions (#143) ([d3e1646](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d3e1646e9af4ed8735ac6eac7874e4a170bc0ede))
- Update taiki-e/install-action action to v2.87.22 (#141) ([9d3b76b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9d3b76b0ded55187578a9ef1525e14a90f72bc20))
- Update codelytv/pr-size-labeler action to v1.11.1 (#138) ([29aa1a1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/29aa1a1c6fffc583fa6a338bb87c0346ed3f823e))
- Update github actions (#101) ([06b1239](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/06b12394b0a65f1738ce7c42a9d54a878fc93af6))

### Dependencies

- Update rust crate serde-json-core to 0.7.0 (#145) ([64f9582](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/64f95820dcc59c73e14a4b18b7166814aac0354e))

## [1.1.11](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.10...v1.1.11) - 2026-10-03

### Build System

- Update dependency vitest to v5.0.3 (#133) ([3a93a97](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3a93a97ef78b809925000bc091c66fde23f195c8))
- Update dependency typescript-eslint to v8.71.0 (#131) ([411aa88](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/411aa88870d11427b000b6da677ec6ab4ec9bd18))
- Update dependency eslint-plugin-sonarjs to v4.2.2 (#130) ([646538e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/646538e1f8c74fecf3bc8bd829c766e787e9bfd2))
- Resolve audit advisories ([07e7e87](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/07e7e875bc4d7fc8e00fa8ec271833d4cb6d5304))
- Update dependency vitest to v5.0.2 (#129) ([0fc4569](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/0fc45698ac2c81ab55bb4efaddeca7f921b6e584))

### Dependencies

- Update dependency espup to v0.18.0 (#134) ([501d2e7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/501d2e75724ddde6adeb1101e39a11135aca3145))

## [1.1.10](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.9...v1.1.10) - 2026-09-29

### Bug Fixes

- Cap typescript instead of grouping (#127) ([ed761bf](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ed761bfbf7b4572507db42c4335fd29960ac834c))

### Build System

- Update dependency @types/node to v26.6.3 (#128) ([550a476](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/550a4767d9d60e881b01396f635699c95082489b))
- Update dependency vite to v8.3.1 (#123) ([7bae9ff](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7bae9ff79a8e8c1dd2f4e442fa41756923c7a3f9))
- Update dependency prettier to v3.9.9 (#122) ([1894ba3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1894ba37b982c5e92f0f538b89eac2ab95cf53b8))
- Update dependency typescript-eslint to v8.70.1 (#121) ([59df46a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/59df46a982b811f0cc3405156262c0838a1bc998))
- Update dependency eslint-plugin-unicorn to v76 (#119) ([dec2621](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/dec2621fd3bf16d22bcbcb1bc69d5d9844f2d288))
- Update dependency subset-font to v2.9.0 (#120) ([8a7b8dd](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8a7b8ddb697d11d2d981dbb9c76c81a07c61d21c))
- Update dependency eslint to v10.11.0 (#117) ([55d02fd](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/55d02fddedfea4e123db4d92c587a09e25fa82cb))
- Update dependency @types/node to v26.6.2 (#118) ([2081d8d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2081d8d76c847e7f34bf81c9fa28dbc9231f459e))
- Update dependency prettier to v3.9.8 (#116) ([eec0f9d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/eec0f9d357404541957628dfcfb1787a67b7ec52))
- Update dependency eslint-plugin-unicorn to v75 (#114) ([78660db](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/78660db3f92e2deea3eba61a026ea6b23ff36a28))
- Update dependency vitest to v5 (#95) ([aca3d50](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/aca3d50eefd221f11da8091117ee00d431309af8))
- Update html-eslint monorepo to v0.66.1 (#115) ([5df11e8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/5df11e83dd966b8e7d4a5ea335d2663714b6207f))
- Update dependency prettier to v3.9.7 (#113) ([f964671](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f9646711cc9db918d09291d0ae2df3ca277e34cf))
- Update dependency @types/node to v26.6.1 (#112) ([80f2a52](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/80f2a52372c991f6e880d8465e5ff518aaf49066))
- Update dependency eslint-plugin-sonarjs to v4.2.1 (#111) ([1ed9640](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1ed964087d46329938206dde1973d01129f9cf06))
- Update dependency autoprefixer to v10.6.1 (#110) ([3f18d32](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3f18d322e898437a56cc098a457c26bfc0df3c85))
- Update dependency autoprefixer to v10.6.0 (#108) ([c53ec83](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c53ec83b7430ac939913e9831b869a058eb99b5b))

### Miscellaneous

- Group typescript+typescript-eslint (#125) ([75fea9a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/75fea9ae47da5a348311ad01779c367008d9258d))
- Enable vulnerabilityAlerts (#124) ([5ec85ab](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/5ec85ab6825dd2793413d98ce1c973f87bc17936))

## [1.1.9](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.8...v1.1.9) - 2026-09-16

### Build System

- Update html-eslint monorepo to v0.66.0 (#109) ([dc49eae](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/dc49eae4e7aa609216c5ecf89fc352c016142e2e))
- Update dependency autoprefixer to v10.5.6 (#106) ([ee3bc9c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ee3bc9c3eb8809f59e5a3a5cbd7ef6c31acd6dee))
- Update dependency vite to v8.3.0 (#105) ([3001c23](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3001c235ed0edceab50f81841867e5c0c2c032fc))
- Update dependency @types/node to v26.5.1 (#104) ([60f28fd](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/60f28fde37e617c31a8c02008231a2c7badf9f33))
- Update dependency typescript-eslint to v8.70.0 (#103) ([9f5b987](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9f5b9871747967b17b3db1fad94a1b5e8cfc12b8))
- Update dependency @types/node to v26.5.0 (#102) ([9880c2b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9880c2b6882ef41f353f6fb729060c36d5d2256d))
- Resolve audit advisories ([e5ca83c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e5ca83c9954ee79c1038b7e98e927db4f310650f))
- Update dependency stylelint to v17.15.0 (#99) ([74aea9d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/74aea9d6103c9999b295f711c5beede72db00cee))
- Update dependency eslint to v10.10.0 (#98) ([8035a8a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8035a8ac3963bf816f4a7dcaede5875ca3aea220))
- Update dependency autoprefixer to v10.5.5 (#97) ([9c5d254](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9c5d254dbfafaca57199c92066cc0c911102e6cf))
- Update dependency @types/node to v26.4.1 (#92) ([d0418c8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d0418c86557b4362a280936ecf201f042232250b))
- Update dependency typescript-eslint to v8.69.0 (#89) ([e7097ce](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e7097ceefd409b6b5de1aea925aff0e38c2eacc8))

### CI/CD

- Update github actions (#100) ([1de7ea3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1de7ea336c4f54dcc175bb2f35658b53f30140e9))
- Update taiki-e/install-action action to v2.87.2 (#96) ([47935fd](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/47935fd70a083c81bf9d88b4c8078f8fa036e45c))
- Update softprops/action-gh-release action to v3.0.3 (#94) ([e80c1ce](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e80c1ce06d3a77c25c85d3b1611d27afa4691758))
- Update taiki-e/install-action action to v2.87.1 (#93) ([e237720](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e2377204850eba846eb668fd592b53c4650bc7fa))
- Update taiki-e/install-action action to v2.87.0 (#90) ([e37deed](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e37deed6befb9f8782940ce8e666a67bbacfa50a))

### Dependencies

- Update dependency espflash to v4.6.0 (#107) ([ca35151](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ca351510d72b8649f7e6756cc44d61c4369e4cdf))

## [1.1.8](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.7...v1.1.8) - 2026-09-03

### Build System

- Resolve audit advisories ([6a56e1c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6a56e1c15d429eb72cf42abda0b6abca598cc608))
- Update dependency subset-font to v2.7.0 (#86) ([44cc2e0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/44cc2e0e7ac62e975ada9a3a212abec4656cbeeb))
- Update dependency subset-font to v2.6.0 (#82) ([71a3c15](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/71a3c15dc59d06d07dc9a8e97b6c279771924361))
- Update dependency eslint-plugin-unicorn to v74 (#85) ([d5e9f6d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d5e9f6d60081defe31c22eaf5f2c0e31c19b89ab))
- Update dependency @types/node to v26.4.0 (#81) ([4d2d5e0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4d2d5e07a410f1955e8256e79ab710443b652f48))
- Update dependency typescript-eslint to v8.68.0 (#78) ([c9ea240](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c9ea240df48e81daba172237b27d486bdb200c56))
- Update dependency @types/node to v26.3.0 (#80) ([e587213](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e5872130af2bfc7dcdc97e99c92729d3d10a13a9))
- Update dependency eslint to v10.9.1 (#79) ([b85dbc7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b85dbc777d4e7e5fb97115d78318717cf7b8cfd9))
- Update dependency eslint to v10.9.0 (#76) ([d91a9e7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d91a9e7edcb0e2b7b286aa65d952679d32fc5a28))
- Update dependency vite to v8.2.2 (#74) ([99227e7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/99227e7a35c2e487e5937d320f80dd7ac3e4ad2a))
- Update dependency vitest to v4.1.11 (#72) ([2f98962](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2f9896254017999e6d478ddae363d84f8a77deaf))
- Update html-eslint monorepo to v0.65.0 (#70) ([8834e84](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8834e84d83aa9847013e7ca96c629e656931b851))
- Update dependency stylelint-config-recess-order to v7.8.0 (#67) ([a22e9f1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/a22e9f1ef762aa04c96862f34f7ef0a64211ee76))
- Update dependency typescript-eslint to v8.67.0 (#66) ([d7c9fb3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d7c9fb3ee9d6486537c70281337d9e7a6a50f64d))
- Update dependency eslint to v10.8.1 (#64) ([db972c2](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/db972c2c30e6d19ed2fe928c63440365b3e63388))
- Update dependency @types/node to v26.2.0 (#63) ([dceccb5](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/dceccb5429958c92dec7e280a209530e6b09de50))

### CI/CD

- Update taiki-e/install-action action to v2.86.8 (#87) ([7f34354](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7f34354df8fcc577f7c2f012c68fdf6a4d5d3ae0))
- Update taiki-e/install-action action to v2.86.7 (#83) ([39b27c1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/39b27c1e4480656bae906ef8197f74806aced834))
- Update taiki-e/install-action action to v2.86.4 (#77) ([f6f288f](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f6f288f75d1b712620fe0d9518e2eeb16894f4f6))
- Update taiki-e/install-action action to v2.86.3 (#75) ([1ee78da](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1ee78daf55a613c3b33bf1cd96fae423ee5d4448))
- Update taiki-e/install-action action to v2.86.1 (#73) ([5be7815](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/5be78155888f9d404d9d8f187b440cd22125abcb))
- Update taiki-e/install-action action to v2.85.13 (#71) ([efd32b1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/efd32b18fdd51ad727acaaca66b604d00d59ed55))
- Update taiki-e/install-action action to v2.85.12 (#69) ([439f0c8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/439f0c8174e3f2d36c466337e2d9f99e930ef50e))
- Update taiki-e/install-action action to v2.85.11 (#68) ([77cb05e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/77cb05e0f6900ca69894e4a762aa247269610aea))
- Update github actions (#65) ([c3afc37](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c3afc371a20e540ee7a6efaf6403bafcfe870da5))

### Dependencies

- Update rust crate picoserve to 0.20.0 (#88) ([4385749](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/43857498b54081b2cb1362f2bf238d82c67d602d))

## [1.1.7](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.6...v1.1.7) - 2026-08-09

### Bug Fixes

- Restore plain @mentions for human authors so avatars render ([4b9b475](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4b9b475476d7141ff27d7aeb33f40e0989a4b1f9))

### Build System

- Update dependency vite to v8.2.1 (#62) ([ca958c7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ca958c73876f895262e00e884a609fd39303d6ff))
- Resolve audit advisories ([6b9cf1d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6b9cf1d0e1a61ee7775f9f837b31ead6735342de))
- Resolve audit advisories ([5d681d9](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/5d681d95125eb1073b2f58d43ee20678571e0ac4))

## [1.1.6](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.5...v1.1.6) - 2026-08-06

### Bug Fixes

- Link bot authors and pull requests in the release notes ([bda9953](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/bda99537f9ddfc2be137b08ad7eca4ebd80757f4))
- Cover every dependency manifest in the label rules ([6f5f3d1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6f5f3d11528454d2616f971a1b2bde57dd00d1c9))

### Refactoring

- Collapse the two assign steps into one ([62c5d91](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/62c5d91c8157967631d917a750d6d2bf287fd35e))

### Documentation

- Drop the redundant comment above commit_preprocessors ([f5fbdef](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f5fbdef8ff6a5e338c36e56b523f572eb452008f))

### Styling

- Drop the no-op whitespace trim inside the profile url ([9efda2f](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9efda2f09147468b2b3b5e43621b07960e26850f))

### Build System

- Update dependency typescript-eslint to v8.66.0 (#59) ([135cf0d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/135cf0d6309928129fb39103226ae534b7920fe7))
- Update dependency eslint-plugin-unicorn to v73 (#60) ([cbe2010](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/cbe2010b7391dbe2ffef4940bf50d26024af5327))
- Resolve audit advisories ([0b6f7d0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/0b6f7d0828a70cd69ed77108a894d046601ca788))

### CI/CD

- Update github actions (#61) ([2656fc1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2656fc181849511992b8492aa3ead887eb9862de))
- Update taiki-e/install-action action to v2.85.4 (#58) ([21a3910](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/21a3910384b256ad9e24d5f3d5124cdf91af69af))
- Publish through a deployment environment ([3eee0a9](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3eee0a9cbd2f9d5ee005fe9d678ef2bb5bd48410))
- Update taiki-e/install-action action to v2.85.3 (#56) ([f744d60](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f744d600c0f0ae31a8cbe432ef03bdaf4321392e))

### Other

- Ci/labels and automation (#57) ([92041d7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/92041d7fc02dcea8771791541c649d50781744bf))

## [1.1.5](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.4...v1.1.5) - 2026-08-02

### Build System

- Update dependency vite to v8.2.0 (#55) ([6dd9e30](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6dd9e30bf18c83f7ba22f145ae7e9124774684b0))

### CI/CD

- Update taiki-e/install-action action to v2.85.2 (#54) ([ceacb64](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ceacb64a9c95fd1af3b8e0f038263545e2490956))
- Update taiki-e/install-action action to v2.85.1 (#53) ([03051b7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/03051b789f3ce1d1c96c6170f97be70f22b93b51))
- Sign bot commits via GitHub API (qoomon create-commit/create-tag) ([32c9149](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/32c91498923dad7960191593049c8c14b66ade36))

## [1.1.4](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.3...v1.1.4) - 2026-07-30

### Build System

- Update dependency @types/node to v26.1.2 ([76951d1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/76951d11b89f5f392cd8a40cac0759abead0ad5a))

### CI/CD

- Update taiki-e/install-action action to v2.85.0 ([2d8ef29](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2d8ef29765afbb7fccf220cb8bef5bf449fc4f98))

## [1.1.3](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.2...v1.1.3) - 2026-07-30

### Bug Fixes

- Disable cargo audit colour so the advisory report stays readable ([5a923df](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/5a923df610544cbbe0e933a5b6f42d74eb128a01))

### CI/CD

- Split the audit into cargo and npm jobs ([de22736](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/de22736768221db9ac702aa7b21e85eebbccd215))

## [1.1.2](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.1...v1.1.2) - 2026-07-30

### Dependencies

- Sync Cargo.lock with the updated manifest ([49d18d9](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/49d18d9968549e0612e71c94e11b28a2d68e9ba1))
- Update rust crate simple-dns to 0.12.0 ([2f17240](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2f172408be166608f69d3acd51eac5e2cb2d6def))

## [1.1.1](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.1.0...v1.1.1) - 2026-07-30

### Bug Fixes

- Disable cargo audit colour so the advisory issue stays readable ([3e0b530](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3e0b530b8da673ed6d401bbf3092131766ce13a9))
- Override the esp toolchain pin in the jobs that only audit dependencies ([dfa0d30](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/dfa0d30077509544d01a8cfa0c0488fe88413467))

### Build System

- Resolve audit advisories ([c264370](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c2643704cbba0bdec42b1f853d9a0128ca4ea8d4))

### CI/CD

- Reconcile Cargo.lock on Renovate branches ([4be2224](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4be2224d5f87109a676512290dc64c269f0c19cf))

## [1.1.0](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.22...v1.1.0) - 2026-07-30

### Features

- Add a scripted dependency audit that reports what it could not fix ([1a0bebb](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1a0bebb6fbb8b7a7c9630151f3201c5716499b68))

### Bug Fixes

- Fall back to a note when a release has no user-facing commits ([7a4d15c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7a4d15c79e4e6808f10b00cb79f39999928d2bb6))
- Parse the current version with a portable awk pattern ([b493147](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b4931471e0180a3432d0a4dfbc662595df998e98))

### Documentation

- Document every setting and the checks CI runs ([8335585](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/833558549fd99454dc05bf2b2451803966117a51))

### Testing

- Make the library host-testable and cover the pure logic ([d1ff58e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d1ff58e7d1020f1574a643cad36e91afcfa54f35))
- Add Vitest suites and assert the firmware contract ([ffbdddb](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ffbdddb394eb3a426b21933870306ac3eadbe45e))

### Build System

- Install the portal from the committed lockfile ([69295d5](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/69295d56670b124e4a4ac84c6021dbe5d2c71ab8))

### CI/CD

- Group related updates and pin action digests with a soak period ([cf82bb6](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/cf82bb69230cd7bbb5d7dc7aad2e4fb4d9f46417))
- Gate every job on a path filter and pin the whole supply chain ([3539788](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/353978868b48364a15a6764f1d81231bdf81f657))
- Update taiki-e/install-action action to v2.84.1 (#46) ([c8fa399](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/c8fa399685b8bf96441469df4eb1131c25197f2c))

### Miscellaneous

- Check the whole tree with Prettier and markdownlint ([785e31f](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/785e31f647baeeed7db89ba59d666f170da64a6c))

## [1.0.22](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.21...v1.0.22) - 2026-07-28

### Build System

- Update dependency eslint to v10.8.0 (#45) ([9df452a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9df452a560dc9505ee760d76f2e44dad67741b49))

### CI/CD

- Update actions/checkout action to v7.0.1 (#44) ([fa27496](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/fa27496fcd85c105c042677d7153a15208f3859b))
- Update taiki-e/install-action action to v2.84.0 (#43) ([ea1c863](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ea1c863c772398096ee89d625b7f57932cb22b28))
- Update taiki-e/install-action action to v2.83.4 (#41) ([d231af3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/d231af3f88b8dd495d528d1f261ce99df57df0d7))
- Update davidanson/markdownlint-cli2-action action to v24.1.0 (#42) ([b6b0a92](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b6b0a921abd867019a7b0f4e4d92356b0ba9e896))

## [1.0.21](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.20...v1.0.21) - 2026-07-24

### Build System

- Update dependency prettier to v3.9.6 (#40) ([6092d66](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6092d66ff482e66e6de89f8adc004e1b11d01330))

## [1.0.20](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.19...v1.0.20) - 2026-07-23

### Build System

- Update dependency typescript-eslint to v8.65.0 ([796f407](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/796f407ad8bd8933e4b0b64f7cc4f78ebda2170a))

### CI/CD

- Update taiki-e/install-action action to v2.83.3 (#38) ([82af088](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/82af0884bc2255da7c6ef21055e7708b632d4f4a))

## [1.0.19](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.18...v1.0.19) - 2026-07-23

### Build System

- Update dependency stylelint to v17.14.1 (#37) ([40775d0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/40775d00ceea72e0d8338c2991344ca1fd7fe972))
- Resolve audit advisories ([7cf71d7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/7cf71d767903cf2b32dd10507e337ea36dc3de43))

## [1.0.18](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.17...v1.0.18) - 2026-07-21

### Bug Fixes

- Update rust crate picoserve ([46f658e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/46f658e028b5ab1d35e6e08802c7d8eeb1ce3b9b))

### Build System

- Resolve audit advisories ([2b1c980](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2b1c9803acc8c964174fc20b2b72585e6c926493))

### CI/CD

- Update softprops/action-gh-release action to v3.0.2 ([bb0f546](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/bb0f546ae967ff6e117f504a82baad3a26f3a076))
- Update actions/setup-node action to v7 ([1beb6e1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1beb6e15c6b12aeb65a032f1abbaec7098b4e86e))

### Dependencies

- Update rust crate picoserve to 0.19.0 ([3841d99](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3841d991e81417b405f6dfc282edae97354db437))

## [1.0.17](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.16...v1.0.17) - 2026-07-20

### Build System

- Update dependency eslint-plugin-simple-import-sort to v14 ([5146597](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/51465971a7a8d1273a66a66cd0a53f32cc154b85))

### CI/CD

- Update taiki-e/install-action action to v2.83.2 (#32) ([32bcc7a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/32bcc7a6534fed729a9df7348c4bc75a96a4cf7b))

## [1.0.16](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.15...v1.0.16) - 2026-07-19

### Build System

- Update dependency vite to v8.1.5 (#31) ([6d01795](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6d01795501b2b7320be37ee74e27b466044beb86))

## [1.0.15](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.14...v1.0.15) - 2026-07-19

### Build System

- Update dependency autoprefixer to v10.5.4 (#30) ([887cca1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/887cca1e0da457405778d1f8e9ae3c2a300f0f2c))

## [1.0.14](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.13...v1.0.14) - 2026-07-18

### Build System

- Update dependency eslint-plugin-sonarjs to v4.2.0 (#26) ([6ee030f](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6ee030ffaa83124a8b784ceea8f215d9dbc5fa32))

## [1.0.13](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.12...v1.0.13) - 2026-07-18

### Build System

- Update dependency eslint-plugin-unicorn to v72 ([9dec5b7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9dec5b7a1d51c57268d16745d581de60ad829c6d))

### CI/CD

- Update taiki-e/install-action action to v2.83.1 (#27) ([f1ab6f8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/f1ab6f83ca9be041743451a6f7fe2333da8339aa))

## [1.0.12](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.11...v1.0.12) - 2026-07-17

### Build System

- Update dependency autoprefixer to v10.5.3 (#25) ([9c31f38](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9c31f389e55cd7b003a7ec394cced6434ca9d525))

### CI/CD

- Update taiki-e/install-action action to v2.83.0 ([9e96080](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9e96080104e58b2b27432c1355612044f50b73fa))

## [1.0.11](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.10...v1.0.11) - 2026-07-17

### Build System

- Update dependency typescript-eslint to v8.64.0 ([19b6766](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/19b67665c1d9535932eb3ec48477ce0a2911c344))

### CI/CD

- Update taiki-e/install-action action to v2.82.11 (#22) ([04e4a3a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/04e4a3acd8749074abf83c1b2664503c07f0cd57))
- Update taiki-e/install-action action to v2.82.10 (#21) ([3386e74](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/3386e740d0dd5b78e06b0952f53c7fb04f85d42b))

## [1.0.10](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.9...v1.0.10) - 2026-07-14

### Build System

- Update dependency eslint to v10.7.0 (#20) ([eeb4dc6](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/eeb4dc6ea14b4ede1641e15315025c58b6752443))

## [1.0.9](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.8...v1.0.9) - 2026-07-13

### Build System

- Update dependency @html-eslint/parser to v0.64.0 (#19) ([68d0f37](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/68d0f37e5b93b456d4be28d7e7356a2deb95612f))

## [1.0.8](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.7...v1.0.8) - 2026-07-13

### Build System

- Update dependency @html-eslint/eslint-plugin to v0.64.0 (#18) ([b7a3ffb](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b7a3ffb025068f6325c4b45e091fa3341ceb5817))

### CI/CD

- Update taiki-e/install-action action to v2.82.9 (#17) ([eed61dc](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/eed61dcbc71e8ad3fbb6d19cb7515848febc8202))

## [1.0.7](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.6...v1.0.7) - 2026-07-12

### Build System

- Update dependency prettier to v3.9.5 (#16) ([95ae86a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/95ae86a6d13a2e34bb9de98b74fffe1dc5de6374))

## [1.0.6](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.5...v1.0.6) - 2026-07-12

### Build System

- Update dependency vite to v8.1.4 (#15) ([2817fa1](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2817fa1f3ddc96929ad018e381f725b1f9a1caa3))

## [1.0.5](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.4...v1.0.5) - 2026-07-11

### Bug Fixes

- Migrate to sequential-storage v8 cache API ([934c70e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/934c70e5821cf0e436b3e11c1bfe8e49b8cb4711))

### CI/CD

- Update davidanson/markdownlint-cli2-action action to v24 ([8f81b47](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8f81b474a1cc781c46020af4fecb60e20278a3bb))

### Dependencies

- Update rust crate sequential-storage to v8 ([82cf7d6](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/82cf7d69f94ade5986b443c9129b3e2426f56372))

## [1.0.4](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.3...v1.0.4) - 2026-07-11

### Performance

- Compress assets ([fe96e64](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/fe96e64be330847833063c1a6060f346fc17151f))

### Build System

- Update dependency @types/node to v26.1.1 (#12) ([b094def](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/b094def68ed9fb9260c0389d5883b34589b69e5e))

### CI/CD

- Update taiki-e/install-action action to v2.82.8 (#10) ([a1dc472](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/a1dc47202fcd5226b96ad5c7c08ba55f3019ea9e))

## [1.0.3](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.2...v1.0.3) - 2026-07-10

### Build System

- Update dependency eslint-plugin-unicorn to v71.1.0 (#9) ([1746980](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/1746980d8f09d8ab17c5430e4477c9606447bb46))

## [1.0.2](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.1...v1.0.2) - 2026-07-09

### Build System

- Update dependency typescript-eslint to v8.63.0 (#8) ([25f08b7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/25f08b79283691bf5d55e161f4ef42d1dcfb10c2))

## [1.0.1](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v1.0.0...v1.0.1) - 2026-07-09

### Documentation

- Present assembly and portal screenshots in captioned tables ([a454613](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/a45461305bf009256ebac2428b583d16ed41e107))

### Build System

- Update dependency eslint-plugin-unicorn to v71 ([2c74c11](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/2c74c11e6c9b83ab648bb5aa477927f146e45918))

### CI/CD

- Update taiki-e/install-action action to v2.82.7 (#6) ([327cb03](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/327cb0396901b00b4fa94fade77638ba23eafcd6))
- Update taiki-e/install-action action to v2.82.6 (#5) ([83ad2f3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/83ad2f3065d75ce421a54fc8a3b7b235b3970785))
- Update taiki-e/install-action action to v2.82.5 (#4) ([ae4cee9](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ae4cee91ff715eec0fb77069c7561ffc6137a042))

## [1.0.0](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v0.1.2...v1.0.0) - 2026-07-03

### Breaking Changes

- Collapse OTA partition layout ([a5cdfe3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/a5cdfe3f9b0e0324020388511cb0e651e98f2c07))
- Rip out OTA because I gave up ([05daad0](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/05daad0f117da6eb1d4c9acefc6e33753834a4d8))

### Documentation

- Refresh portal screenshots ([55b7d7a](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/55b7d7aed9e8cef68932bbb1a78262ad77e29695))

### CI/CD

- Ship a single merged firmware image ([302e12e](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/302e12edeffa3ec49f720adbceb78af237d41758))
- Update taiki-e/install-action action to v2.82.4 (#3) ([4bcdf4c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/4bcdf4c392d3c85e080c511e7ceb2c999a81e8a7))

### Miscellaneous

- Optimization favicon ([34022ae](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/34022ae1f27c75fbd381a1fb19719293fdaf1fa6))

## [0.1.2](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v0.1.1...v0.1.2) - 2026-07-02

### Bug Fixes

- Scope release notes to the current release ([0f06390](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/0f063907088a703d76b0ecc91cb1f2c3262d3c7c))

### Documentation

- Add physical height reference for the 3D print ([617dad3](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/617dad36b272a3c31e90f490ffa00f5a9d8b17a1))

### Styling

- Show only user-facing changes in release notes ([9334c77](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9334c77e78421ddcb54b983a8d3f49222a6a30e4))
- Match release notes format to ahe-ics ([8aa71f2](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8aa71f2d929ae9dd24fb2308c07d5205b3a94a95))

### Dependencies

- Sync package-lock with vite 8.1.3 ([8bf63d7](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8bf63d7f50a7809ad588d91c1875286afca18325))

### Miscellaneous

- Disable rust-toolchain manager for esp channel ([cc05f61](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/cc05f618932c7fd9aebebb0fe73c241bb66a288a))

## [0.1.1](https://github.com/wielorzeczownik/crown-of-the-lamb/compare/v0.1.0...v0.1.1) - 2026-07-02

### Bug Fixes

- Bump version without cargo to keep panic-immediate-abort ([e5b91ee](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e5b91eed4df550a8b63d10ab72fbb19896bac5e9))
- Select app-only image for OTA update ([e7ef3f8](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/e7ef3f83eb30afe8068a363a3dd95c1b5e240061))

### Documentation

- Replace logo ([8e84a08](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8e84a084f59aa3f9c44d32a4392667ee47072b05))

### Build System

- Update dependency vite to v8.1.3 ([9e2f73b](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/9e2f73b4da9798c539047a1aef06bc023bcf6b04))

### CI/CD

- Update actions/attest-build-provenance action to v4 ([545115c](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/545115c2b49197d4e8141fe01fc9073c66ddf2bc))
- Split git-cliff config and include all commits ([22040c9](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/22040c9a9dd907623221c7c5e3aed34ff7e4bfd5))
- Install Xtensa toolchain via espup, drop broken rustup target add ([601b821](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/601b8213ecaf64656454e4dbc345ef3d9d0152dd))
- Install Xtensa toolchain via espup, drop broken rustup target add ([6294223](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/6294223431c6cd7426f52c7697518b4e4f18e67f))

## [0.1.0] - 2026-07-01

### Features

- Add keywords to Cargo ([730c279](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/730c279b8067130f95bf61bc955569c33394d258))
- Initial commit ([083e350](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/083e3508b18d3674309630a0f0ccca12a6c20c0b))

### CI/CD

- Update taiki-e/install-action action to v2.82.3 (#1) ([ab69f0d](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/ab69f0d65c96df05ccfcad988b67f8c5f7987045))
- Install Xtensa toolchain via espup instead of rustup target add ([8361ea5](https://github.com/wielorzeczownik/crown-of-the-lamb/commit/8361ea51ea1594f7101a83d8761a0c5763794539))

