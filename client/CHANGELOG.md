# Changelog

All notable changes to this project will be documented in this file.

## v2.4.0 - Unreleased

### Added

- Added top level error boundary as a last resort ([#1102](https://github.com/project-lux/lux-frontend/issues/1102)).
- Added top level error boundary as a last resort ([#1102](https://github.com/project-lux/lux-frontend/issues/1102)).

### Fixed

- Fixed existing error boundaries ([#1102](https://github.com/project-lux/lux-frontend/issues/1102)).

### Changed

- Changed useApiText error handling of input values ([#1133](https://github.com/project-lux/lux-frontend/issues/1133)).

### Fixed

- Fixed existing error boundaries ([#1102](https://github.com/project-lux/lux-frontend/issues/1102)).

## v2.3.0 - 2026-12-07

### Added

- Added eslint-plugin-react-hooks to the eslint config file ([#1092](https://github.com/project-lux/lux-frontend/issues/1092)).
- Added compression to the express server
- Added Responsible Unit and Collection facets to Collection results ([#1033](https://github.com/project-lux/lux-frontend/issues/1033)).

### Fixed

- Fixed the advanced search options scope ([#1125](https://github.com/project-lux/lux-frontend/issues/1125)).
- Added eslint-plugin-react-hooks to the eslint config file ([#1092](https://github.com/project-lux/lux-frontend/issues/1092)).
- Fixed useEffect instances with missing dependencies ([#1095](https://github.com/project-lux/lux-frontend/issues/1095)).
- Fixed eslint issues associated with eslint-plugin-react-hooks ([#1092](https://github.com/project-lux/lux-frontend/issues/1092)).
- Fixed instances of useEffect causing duplicate renders ([#1096](https://github.com/project-lux/lux-frontend/issues/1096)).
- Fixed instances of refs being used improperly ([#1097](https://github.com/project-lux/lux-frontend/issues/1097)).
- Fixed instances of indexes being used as array keys ([#1097](https://github.com/project-lux/lux-frontend/issues/1097)).

### Removed

- Removed Part Of facet from Collection results ([#1033](https://github.com/project-lux/lux-frontend/issues/1033)).

## v2.2.0 - 2026-11-23

### Added

- Added scroll to top of results functionality ([#1070](https://github.com/project-lux/lux-frontend/issues/1070)).
- Added keys on arrays without keys ([#1091](https://github.com/project-lux/lux-frontend/issues/1091)).

### Fixed

- Fixed instances of props and state mutated in place ([#1089](https://github.com/project-lux/lux-frontend/issues/1089)).
- Fixed instances of variables used as component state ([#1090](https://github.com/project-lux/lux-frontend/issues/1090)).
- Fixed arrays without keys ([#1091](https://github.com/project-lux/lux-frontend/issues/1091)).
- Fixed advanced search validation when switching from the LUX uri ([#1093](https://github.com/project-lux/lux-frontend/issues/1093)).

## v2.1.0 - 2026-11-09

### Added

- Added transitive query support ([#1044](https://github.com/project-lux/lux-frontend/issues/1044)).
- Added client side handling of silent browser challenge ([#1072](https://github.com/project-lux/lux-frontend/issues/1072)).
- Added tooltips to Keyword Search and AI Search Suggestions in disambiguation ([#1049](https://github.com/project-lux/lux-frontend/issues/1049)).
- Added page length selection to results page ([#927](https://github.com/project-lux/lux-frontend/issues/927)).

### Changed

- Maintenance tasks for 11/9/2026 deployment ([#1071](https://github.com/project-lux/lux-frontend/issues/1071)).
- Changed Recharts from v2 to the latest v3 and fixed the Brush functionality ([#1071](https://github.com/project-lux/lux-frontend/issues/#1071)).
- Changed the AI tooltips to be an X when open ([#1073](https://github.com/project-lux/lux-frontend/issues/1073)).
- Changed the search container buttons to be centered on the results page ([#1073](https://github.com/project-lux/lux-frontend/issues/1073)).

### Fixed

- Fixed documentation from yarn to pnpm ([1021](https://github.com/project-lux/lux-frontend/issues/1021)).
- Fixed the client failing when SiteImprove and/or Bugherd are not configured: pushClientEvent.ts.template now exports pushClientPageEvent and only sends events when SiteImprove is loaded, Bugherd is only embedded when an API key is set, and unset server values for the environment and Bugherd key no longer cause errors ([#1113](https://github.com/project-lux/lux-frontend/issues/1113)).

### Removed

- Removed similar to from the local advanced serch config ([#1074](https://github.com/project-lux/lux-frontend/issues/1074)).

## v2.0.2 - 2026-10-23

### Security

- Updated Node version to default to the latest of v24

## v2.0.1 - 2026-10-14

### Fixed

- Fixed refine search when user hits the Enter key ([#1016](https://github.com/project-lux/lux-frontend/issues/1016)).

## v2.0.0 - 2026-10-13

### Added

- Added AI assisted search toggle button ([#1011](https://github.com/project-lux/lux-frontend/issues/1011)).
- Added AI interpretation row ([#1013](https://github.com/project-lux/lux-frontend/issues/1013)).
- Added AI disambiguation ([#1014](https://github.com/project-lux/lux-frontend/issues/1014)).
- Added AI refinement row to the results page ([#1015](https://github.com/project-lux/lux-frontend/issues/1015)).
- Added AI refinement form ([#1016](https://github.com/project-lux/lux-frontend/issues/1016)).
- Added opt-in to AI assisted search modal ([#1018](https://github.com/project-lux/lux-frontend/issues/1018)).
- Added opt-out to AI assisted search modal ([#1019](https://github.com/project-lux/lux-frontend/issues/1019)).
- Added functionality for switching tabs with AI assisted search on ([#1020](https://github.com/project-lux/lux-frontend/issues/1020)).
- Added data-testids to new AI assisted search components ([#1050](https://github.com/project-lux/lux-frontend/issues/1050)).
- Added SiteImprove events to new AI assisted search components ([#1051](https://github.com/project-lux/lux-frontend/issues/1051)).

### Changed

- Changed the advanced search functionality to accommodate the new AI features ([#1017](https://github.com/project-lux/lux-frontend/issues/1017)).

### Fixed

- Fixed keyword search ([#1014](https://github.com/project-lux/lux-frontend/issues/1014)).

## v1.77.0 - 2026-08-31

### Removed

- Removed features specific to My Collections, which is no longer part of LUX's roadmap ([#1031](https://github.com/project-lux/lux-frontend/issues/1031)).

### Added

## v1.76.2 - 2026-08-19

### Fixed

- Fixed styling of Show all/Show less button ([#634](https://github.com/project-lux/lux-frontend/issues/634)).

## v1.76.1 - 2026-08-18

### Fixed

- Fixed SiteImprove page title tracking logic issue ([#1023](https://github.com/project-lux/lux-frontend/issues/1023)).

## v1.76.0 - 2026-08-17

### Added

- Added support for Show More/Show Less on notes sections ([#634](https://github.com/project-lux/lux-frontend/issues/634)).

### Changed

- Changed styling and layout of search buttons on entity pages ([#845](https://github.com/project-lux/lux-frontend/issues/845)).

### Fixed

- Fixed the timeline legend overlapping the slider ([#881](https://github.com/project-lux/lux-frontend/issues/881)).

### Removed

- Removed hash links and react-router-hash-link ([#1002](https://github.com/project-lux/lux-frontend/issues/1002)).
- Removed SiteImprove events on errors ([#937](https://github.com/project-lux/lux-frontend/issues/937)).

## v1.75.0 - 2026-08-03

### Added

- Added Objects Influenced, Works Influenced, and Works About to people and group timelines ([#519](https://github.com/project-lux/lux-frontend/issues/519)).
- Added Related Events accordions to people and group pages ([#10](https://github.com/project-lux/lux-frontend/issues/10)).

### Changed

### Fixed

- Fixed timeline graph search links calling search-estimates endpoints for non-active tabs ([#1007](https://github.com/project-lux/lux-frontend/issues/1007)).
- Fixed unused code and refactored naming convention of searchTag vs halLink ([#1004](https://github.com/project-lux/lux-frontend/issues/1004)).
- Fixed the timeline list accessibility ([#865](https://github.com/project-lux/lux-frontend/issues/865)).

### Removed

## v1.74.1 - 2026-07-20

### Fixed

- Fixed typescript error ([#711](https://github.com/project-lux/lux-frontend/issues/711)).

## v1.74.0 - 2026-07-20

### Added

### Changed

- Updated packages ([#985](https://github.com/project-lux/lux-frontend/issues/985)).
- Migrated from yarn to pnpm ([#989](https://github.com/project-lux/lux-frontend/issues/989)).
- Changed the access tooltip styling and functionality ([#711](https://github.com/project-lux/lux-frontend/issues/711)).

### Fixed

- Fixed failing tests due to migration to pnpm ([#989](https://github.com/project-lux/lux-frontend/issues/989)).
- Fixed the timeline configuration ([#981](https://github.com/project-lux/lux-frontend/issues/981)).

### Removed

## v1.73.0 - 2026-7-6

### Added

### Changed

- Changed the mobile warning message ([#564](https://github.com/project-lux/lux-frontend/issues/564)).

### Fixed

- Fixed the results page redirect to tab with results ([#958](https://github.com/project-lux/lux-frontend/issues/958)).

### Removed

## v1.72.0 - 2026-6-22

### Added

- Added the tag environment variable to be returned with the /env endpoint ([#978](https://github.com/project-lux/lux-frontend/issues/978)).

### Changed

- Changed packages to updated versions for maintenance ([#972](https://github.com/project-lux/lux-frontend/issues/972)).
- Changed bootstrap icons usage and version ([#953](https://github.com/project-lux/lux-frontend/issues/953)).
- Changed the breadcrumb hierarchy rendering ([#959](https://github.com/project-lux/lux-frontend/issues/#959)).

### Fixed

### Removed

## v1.71.0 - 2026-6-8

### Added

### Changed

- Changed the results page icons styling ([#956](https://github.com/project-lux/lux-frontend/issues/956)).
- Changed advanced search input to remain when switching date fields ([#954](https://github.com/project-lux/lux-frontend/issues/954)).
- Changed advanced search input to remain when switching boolean fields ([#955](https://github.com/project-lux/lux-frontend/issues/954)).
- Changed advanced search group selection to remain when switching between groups ([#973](https://github.com/project-lux/lux-frontend/issues/973)).

### Fixed

- Fixed the subject headings search links ([#957](https://github.com/project-lux/lux-frontend/issues/957)).

### Removed

## v1.70.1 - 2026-05-28

### Fixed

- Fixed timeline scrolling issue ([#820](https://github.com/project-lux/lux-frontend/issues/820)).
- Fixed advanced search capitalization ([#838](https://github.com/project-lux/lux-frontend/issues/838)).

## v1.70.0 - 2026-05-26

### Added

- Added search input validation to ensure a user can't submit more than 100 words ([#847](https://github.com/project-lux/lux-frontend/issues/847)).

### Changed

- Changed capitalization in advanced search for consistency ([#838](https://github.com/project-lux/lux-frontend/issues/838)).
- Changed results page components ([#452](https://github.com/project-lux/lux-frontend/issues/452)).

### Fixed

- Fixed background color of mobile results tabs ([#904](https://github.com/project-lux/lux-frontend/issues/904)).
- Fixed page shake when paginating in results ([#821](https://github.com/project-lux/lux-frontend/issues/821)).

### Removed

- Removed instances of hard coded pageLength in results ([#926](https://github.com/project-lux/lux-frontend/issues/926)).

## v1.69.1 - 2026-05-13

### Fixed

- Fixed components where data-testid were not rendering ([#820](https://github.com/project-lux/lux-frontend/issues/820)).

## v1.69.0 - 2026-05-11

### Added

- Added objects included, works about, works caused by, and sets caused by to timelines on Event pages ([#518](https://github.com/project-lux/lux-frontend/issues/518)).
- Added Clear Search button to search input ([#725](https://github.com/project-lux/lux-frontend/issues/725)).
- Added Concept Class to concept results snippets ([#732](https://github.com/project-lux/lux-frontend/issues/732)).
- Added descriptive text to advanced search date input rows ([#734](https://github.com/project-lux/lux-frontend/issues/734)).
- Added hierarchy label in results snippets ([#797](https://github.com/project-lux/lux-frontend/issues/797)).
- Added Clear Search button to search input ([#728](https://github.com/project-lux/lux-frontend/issues/728)).

### Changed

- Changed the advanced search date parsing ([#566](https://github.com/project-lux/lux-frontend/issues/566)).
- Changed timeline data parsing and rendering functions to not rely on facet names ([#518](https://github.com/project-lux/lux-frontend/issues/518)).
- Changed 'Works Caused By' to 'Works Generated By' ([#565](https://github.com/project-lux/lux-frontend/issues/565)).
- Changed place tabs Works Created and Works Published to Works Created or Published ([#633](https://github.com/project-lux/lux-frontend/issues/633)).
- Changed advanced search dropdown headers styling ([#693](https://github.com/project-lux/lux-frontend/issues/693)).
- Changed the Can I Reuse It? text ([#816](https://github.com/project-lux/lux-frontend/issues/816)).
- Changed advanced search input to remain when switching text fields ([#725](https://github.com/project-lux/lux-frontend/issues/725)).

### Fixed

- Fixed date parsing errors ([#566](https://github.com/project-lux/lux-frontend/issues/566)).
- Fixed alignment issues ([#820](https://github.com/project-lux/lux-frontend/issues/820)).
- Fixed the hierarchy label from rendering on results pages ([#797](https://github.com/project-lux/lux-frontend/issues/797)).

### Removed

## v1.68.1 - 2026-05-05

### Fixed

- Fixed the FAQ rendering ([#731](https://github.com/project-lux/lux-frontend/issues/731)).

## v1.68.0 - 2026-04-27

### Added

- Added underline to links on hover ([#873](https://github.com/project-lux/lux-frontend/issues/873)).
- Added advanced search config link to FAQ menu ([#731](https://github.com/project-lux/lux-frontend/issues/731)).
- Added search links for subject headings ([#765](https://github.com/project-lux/lux-frontend/issues/765)).
- Added spacing between data points for event data on Objects and Works ([#675](https://github.com/project-lux/lux-frontend/issues/675)).

### Changed

- Changed the padding between Show All/Fewers Rows button and Search LUX button in the advanced search ([#687](https://github.com/project-lux/lux-frontend/issues/687)).
- Changed labeling for timeline data ([#665](https://github.com/project-lux/lux-frontend/issues/665)).

### Fixed

- Fixed long titles from expanding past their container ([#699](https://github.com/project-lux/lux-frontend/issues/699)).
- Fixed labeling within Creation event data rendering ([#905](https://github.com/project-lux/lux-frontend/issues/905)).

### Removed

- Removed sort titles from rendering ([#638](https://github.com/project-lux/lux-frontend/issues/638)).

## v1.67.2 - 2026-4-24

### Removed

- Removed changes made regarding issue 331 ([#331](https://github.com/project-lux/lux-frontend/issues/331)).

## v1.67.1 - 2026-4-14

### Changed

- Changed Works About on Event pages to Works About or Related To ([#581](https://github.com/project-lux/lux-frontend/issues/581)).

## v1.67.0 - 2026-4-13

### Added

- Added spacing between Production event title and additional data ([#543](https://github.com/project-lux/lux-frontend/issues/543)).
- Added spacing between facet name and count ([#614](https://github.com/project-lux/lux-frontend/issues/614)).
- Added links from the web view to the data ([#286](https://github.com/project-lux/lux-frontend/issues/286)).

### Changed

- Changed Works About on People and Group, and Place pages to Works About or Related To ([#581](https://github.com/project-lux/lux-frontend/issues/581)).
- Changed archival events rendering and data parsing ([#605](https://github.com/project-lux/lux-frontend/issues/605)).
- Changed the layout of the FAQ page to match other CMS pages ([#669](https://github.com/project-lux/lux-frontend/issues/669)).

### Fixed

- Fixed date facets rendering when negative years are selected ([#868](https://github.com/project-lux/lux-frontend/issues/868)).

### Removed

- Removed instances of bugherd ([#331](https://github.com/project-lux/lux-frontend/issues/331)).

## v1.66.2 - 2026-4-2

### Fixed

- Fixed timeline filter when there is only 1 year merging issue ([#512](https://github.com/project-lux/lux-frontend/issues/512)).

## v1.66.1 - 2026-4-2

### Added

- Added SiteImprove event to the configuration errors.

## v1.66.0 - 2026-3-30

### Added

- Added SiteImprove event to the objects/works info overlay button ([#529](https://github.com/project-lux/lux-frontend/issues/529)).
- Added support for creation event AATs ([#483](https://github.com/project-lux/lux-frontend/issues/483)).
- Added hover functionality to timeline graph legend ([#488](https://github.com/project-lux/lux-frontend/issues/488)).
- Added Techinque facet to Object search results ([#491](https://github.com/project-lux/lux-frontend/issues/491)).
- Added named collections ([#300](https://github.com/project-lux/lux-frontend/issues/300)).

### Changed

- Changed default help text in advanced search ([#521](https://github.com/project-lux/lux-frontend/issues/521)).
- Changed the icon rendering priority ([#579](https://github.com/project-lux/lux-frontend/issues/579)).
- Changed sorting options order in results ([#480](https://github.com/project-lux/lux-frontend/issues/480)).
- Changed the curvature of the tabs in search results ([#479](https://github.com/project-lux/lux-frontend/issues/479)).

### Fixed

- Fixed icon hover text ([#426](https://github.com/project-lux/lux-frontend/issues/426)).
- Fixed autoFocus in advanced search ([#827](https://github.com/project-lux/lux-frontend/issues/827)).

### Removed

- Removed timeline filter when there is only 1 year ([#512](https://github.com/project-lux/lux-frontend/issues/512)).
- Removed the check for \_estimates when rendering data from HAL links ([#577](https://github.com/project-lux/lux-frontend/issues/577)).
- Removed invalid relationships from the timeline legend ([#866](https://github.com/project-lux/lux-frontend/issues/866)).

## v1.65.4 - 2026-3-23

### Fixed

- Fixed rendering of gear options ([#752](https://github.com/project-lux/lux-frontend/issues/752)).

## v1.65.3 - 2026-3-19

### Added

- Added border around sections of the advanced search with white backgrounds ([#752](https://github.com/project-lux/lux-frontend/issues/752)).

### Fixed

- Fixed size of search bar in mobile ([#786](https://github.com/project-lux/lux-frontend/issues/786)).

## v1.65.2 - 2026-3-16

### Fixed

- Fixed typescript errors ([#585](https://github.com/project-lux/lux-frontend/issues/585)).

## v1.65.0 - 2026-3-16

### Added

- Added cartography icon and AAT config ([#561](https://github.com/project-lux/lux-frontend/issues/561)).
- Added grid view button to Event results page ([#576](https://github.com/project-lux/lux-frontend/issues/576)).
- Added grid view button to Place results page ([#531](https://github.com/project-lux/lux-frontend/issues/531)).
- Added subject headings to sets pages ([#788](https://github.com/project-lux/lux-frontend/issues/788)).

### Changed

- Changed the objects included and works included to be capitalized ([#812](https://github.com/project-lux/lux-frontend/issues/812)).
- Changed About People & Groups facet label to About Person or Group ([#615](https://github.com/project-lux/lux-frontend/issues/615)).
- Changed the row background color in advanced search per POW designs ([#752](https://github.com/project-lux/lux-frontend/issues/752)).
- Changed the advanced search collapse container button color per POW designs ([#752](https://github.com/project-lux/lux-frontend/issues/752)).

### Fixed

- Fixed hamburger menu alignment ([#562](https://github.com/project-lux/lux-frontend/issues/562)).
- Fixed padding of Show All button to make it align with list ([#538](https://github.com/project-lux/lux-frontend/issues/538)).
- Fixed grid view button on Concept results page ([#575](https://github.com/project-lux/lux-frontend/issues/575)).
- Fixed identifiers rendering on Object snippets ([#585](https://github.com/project-lux/lux-frontend/issues/585)).
- Fixed mobile UI issues per POW designs ([#786](https://github.com/project-lux/lux-frontend/issues/786)).

### Removed

- Removed the final breaking line on results page in mobile view when necessary ([#539](https://github.com/project-lux/lux-frontend/issues/539)).

## v1.64.2 - 2026-3-2

### Fixed

- Fixed timeout error with onBlur and onFocus ([#827](https://github.com/project-lux/lux-frontend/issues/827))

## v1.64.0 - 2026-3-2

### Added

- Added namespace to LUX ID input in the advanced search ([#714](https://github.com/project-lux/lux-frontend/issues/714)).

### Changed

- Changed advanced search LUX IDs to be editable ([#827](https://github.com/project-lux/lux-frontend/issues/827)).
- Changed the styling of About sections on People and Groups, Places, Concepts, and Events pages ([#670](https://github.com/project-lux/lux-frontend/issues/670)).

### Fixed

- Fixed fullscreen view on timelines ([#580](https://github.com/project-lux/lux-frontend/issues/580))

## v1.63.1 - 2026-02-18

### Fixed

- Fixed the earliest date facet default value ([#509](https://github.com/project-lux/lux-frontend/issues/509)).

## v1.63.0 - 2026-02-16

### Added

- Added Objects and Works overlay button to objects/works included section ([#559](https://github.com/project-lux/lux-frontend/issues/559)).
- Added support for Collections Created, Published, or Influenced By on P&G pages ([#837](https://github.com/project-lux/lux-frontend/issues/837)).
- Added AI Search components ([#836](https://github.com/project-lux/lux-frontend/issues/836)).

### Changed

- Changed the selected filters labeling ([#608](https://github.com/project-lux/lux-frontend/issues/608)).

### Fixed

- Fixed text alignment in results page tab buttons ([#520](https://github.com/project-lux/lux-frontend/issues/520)).
- Fixed spacing of bar chart slider labels ([#674](https://github.com/project-lux/lux-frontend/issues/674)).
- Fixed date facets labeling after user submission ([#509](https://github.com/project-lux/lux-frontend/issues/509)).

### Removed

- Removed Set option from Work Class in advanced search ([#735](https://github.com/project-lux/lux-frontend/issues/735)).

## v1.62.0

### Added

- Add a 'Collections Related' tab to Concept pages ([#825](https://github.com/project-lux/lux-frontend/issues/825)).

### Fixed

- Fixed links showing extra commas in some scenarios ([#544](https://github.com/project-lux/lux-frontend/issues/544),[#785](https://github.com/project-lux/lux-frontend/issues/785))

- Fixed unwanted bold text in "How do I See It?" ([#811](https://github.com/project-lux/lux-frontend/issues/811)).

## v1.61.2 - 2025-12-15

### Fixed

- Add back default allowed attributes to sanitize-html - otherwise CMS links break

## v1.61.1 - 2025-12-15

### Fixed

- Ensure `yarn build` works even if .env doesn't exist

## v1.61.0 - 2025-12-15

### Changed

- Allowed iframe tags in CMS contents ([#524](https://github.com/project-lux/lux-frontend/issues/524)).

### Fixed

- Fixed hooks being incorrectly used with ApiText ([#808](https://github.com/project-lux/lux-frontend/issues/808)).
- Fixed advanced search config not being retrieved from non-home landing pages ([#818](https://github.com/project-lux/lux-frontend/issues/818)).

## v1.60.2 - 2025-11-20

### Fixed

- Fixed pagination in collection (set) results ([#810](https://github.com/project-lux/lux-frontend/issues/810)).

## v1.60.1 - 2025-11-12

- Fixed debug label (BB) showing in "Produced By" value in search results.

## v1.60.0 - 2025-10-31

### Fixed

- Fixed UV not updating itself when manifest URL has changed ([#751](https://github.com/project-lux/lux-frontend/issues/751)).
- Fixed bogus search request ([#795](https://github.com/project-lux/lux-frontend/issues/795)).
- Fixed react state bug, plus a few other misc. bugs ([802](https://github.com/project-lux/lux-frontend/issues/802)).
- Fixed redux state bug w/ getTimeline ([#803](https://github.com/project-lux/lux-frontend/issues/803)).

### Changed

- Upgraded dependencies ([#800](https://github.com/project-lux/lux-frontend/issues/800)).

## v1.59.0 - 2025-10-06

### Fixed

- Fixed overflowing icons on entity page tabs ([#792](https://github.com/project-lux/lux-frontend/issues/792)).

## v1.58.0 - 2025-09-22

### Fixed

- Fixed overflowing text on entity page tabs ([#697](https://github.com/project-lux/lux-frontend/issues/697)).

## v1.57.7 - 2025-09-05

### Fixed

- Fixed bug where RecordLinks do not check for null URLs

## v1.57.6 - 2025-08-29

### Fixed

- Fixed bug introduced when fixing checkbox state ([#654](https://github.com/project-lux/lux-frontend/issues/654)).

## v1.57.5 - 2025-08-29

### Added

- Added temporary fix for deleting collections that are part of another collection ([#660](https://github.com/project-lux/lux-frontend/issues/660)).

### Fixed

- Fixed configuration issues for classifications and languages ([#654](https://github.com/project-lux/lux-frontend/issues/654)).
- Fixed form issues for editing a collection ([#657](https://github.com/project-lux/lux-frontend/issues/657)).
- Fixed form issues for creating a collection ([#660](https://github.com/project-lux/lux-frontend/issues/660)).

## v1.57.4 - 2025-08-28

### Fixed

- Fixed snippet checkboxes ([#658](https://github.com/project-lux/lux-frontend/issues/658)).

## v1.57.3 - 2025-08-28

### Added

- Added additional Add to Collections button on tabbed content ([#658](https://github.com/project-lux/lux-frontend/issues/658)).

## v1.57.2 - 2025-08-28

### Added

- Added additional data-testid values that were missing for About sections ([#768](https://github.com/project-lux/lux-frontend/issues/768)).

## v1.57.1 - 2025-08-27

### Fixed

- Fixed navigation issues in the results page ([#641](https://github.com/project-lux/lux-frontend/issues/641)).
- Fixed estimates and facets issues in the results page ([#641](https://github.com/project-lux/lux-frontend/issues/641)).

## v1.57.0 - 2025-08-25

### Added

- Added additional data-testid values for testing ([#768](https://github.com/project-lux/lux-frontend/issues/768)).

### Changed

### Removed

### Fixed

## v1.56.8 - 2025-8-18

### Fixed

- Fixed the Data Sources link uri ([#733](https://github.com/project-lux/lux-frontend/issues/733)).

## v1.56.7 - 2025-8-18

### Changed

- Changed the Data Sources link to redirect to About LUX Data page ([#733](https://github.com/project-lux/lux-frontend/issues/733)).

## v1.56.5 - 2025-8-15

### Fixed

- Fixed the collection page rendering and styling ([#654](https://github.com/project-lux/lux-frontend/issues/654)).
- Fixed the collection page rendering and styling ([#655](https://github.com/project-lux/lux-frontend/issues/655)).

## v1.56.4 - 2025-8-14

### Fixed

- Fixed editing collections forms ([#657](https://github.com/project-lux/lux-frontend/issues/657)).

## v1.56.3 - 2025-8-13

### Added

- Added additional components for collection pages ([#654](https://github.com/project-lux/lux-frontend/issues/654)).
- Added classifications and languages lists to the create a collection form ([#655](https://github.com/project-lux/lux-frontend/issues/655)).

### Fixed

- Fixed adding records to a collection alert on entity pages ([#658](https://github.com/project-lux/lux-frontend/issues/658)).

## v1.56.2 - 2025-8-12

### Fixed

- Fixed adding records to a collection ([#658](https://github.com/project-lux/lux-frontend/issues/658)).

## v1.56.1 - 2025-8-12

### Fixed

- Fixed styling and bugs on the My Collections results page ([#641](https://github.com/project-lux/lux-frontend/issues/641)).

## v1.56.0 - 2025-8-11

### Added

- Added the About LUX Data page ([#730](https://github.com/project-lux/lux-frontend/issues/730)).
- Added edit My Collections functionality for names ([#657](https://github.com/project-lux/lux-frontend/issues/657)).
- Added set default functionality for My Collections ([#657](https://github.com/project-lux/lux-frontend/issues/657)).
- Added edit My Collections functionality for classifications ([#657](https://github.com/project-lux/lux-frontend/issues/657)).
- Added edit My Collections functionality for identifiers ([#657](https://github.com/project-lux/lux-frontend/issues/657)).
- Added edit My Collections functionality for web pages ([#657](https://github.com/project-lux/lux-frontend/issues/657)).
- Added edit My Collections functionality for notes ([#657](https://github.com/project-lux/lux-frontend/issues/657)).
- Added delete a collection functionality to edit dropdown ([#660](https://github.com/project-lux/lux-frontend/issues/660)).

### Changed

- Changed the order of the About LUX page menu ([#730](https://github.com/project-lux/lux-frontend/issues/730)).

### Removed

### Fixed

## v1.55.1 - 2025-7-2028

### Fixed

- Fixed the typescript errors causing failures ([#654](https://github.com/project-lux/lux-frontend/issues/654)).

## v1.55.0 - 2025-7-28

### Added

- Added the My Collections header buttons and styling ([#640](https://github.com/project-lux/lux-frontend/issues/640)).
- Added the My Collections results page ([#641](https://github.com/project-lux/lux-frontend/issues/641)).
- Added the create new collection endpoint and functionality ([#650](https://github.com/project-lux/lux-frontend/issues/650)).
- Added the create a collection modal ([#655](https://github.com/project-lux/lux-frontend/issues/655)).
- Added the delete a collection endpoint and functionality ([#660](https://github.com/project-lux/lux-frontend/issues/660)).
- Added the Add to a Collection functionality ([#658](https://github.com/project-lux/lux-frontend/issues/658)).
- Added My Collections entity page ([#654](https://github.com/project-lux/lux-frontend/issues/654)).

## v1.54.2 - 2025-7-3

### Added

### Changed

### Removed

### Fixed

- Fixed duplicate explore hierarchies ([#694](https://github.com/project-lux/lux-frontend/issues/694)).

## v1.54.1 - 2025-7-2

### Changed

- Fixed the label for Member of (Past or Present) to Member Of (Past of Current) ([#701](https://github.com/project-lux/lux-frontend/issues/701)).

## v1.54.0 - 2025-6-30

### Added

- Added advanced search sentence text ([#695](https://github.com/project-lux/lux-frontend/issues/695)).
- Added subject_of links to Concept pages About section ([#676](https://github.com/project-lux/lux-frontend/issues/676)).

### Changed

- Changed the capitalization function for labels ([#700](https://github.com/project-lux/lux-frontend/issues/700)).
- Changed the label "Member Of" to "Member Of (Past or Present)" ([#701](https://github.com/project-lux/lux-frontend/issues/701)).

### Removed

### Fixed

- Fixed the selection of class types in advanced search ([#712](https://github.com/project-lux/lux-frontend/issues/712)).
- Fixed the rendering of timelines when switching between entity pages of the same type ([#694](https://github.com/project-lux/lux-frontend/issues/694)).

## v1.53.1 - 2025-6-23

### Fixed

- Fixed the rendering of About subsection data in works ([#686](https://github.com/project-lux/lux-frontend/issues/686)).

## v1.53.0 - 2025-6-16

### Added

- Added code for MyCollections, plus feature flag ([#683](https://github.com/project-lux/lux-frontend/issues/683)).
- Added support for jumping to the page with the current entity in hierarchies ([#367](https://github.com/project-lux/lux-frontend/issues/367)).
- Added Collections About in the timeline config for Places and Events ([#681](https://github.com/project-lux/lux-frontend/issues/681)).
- Added About header to the about section on People and Group pages ([#666](https://github.com/project-lux/lux-frontend/issues/666)).
- Added two dashes between each list item within the about subsection ([#686](https://github.com/project-lux/lux-frontend/issues/686)).

### Changed

# <<<<<<< HEAD

- Modified CMS handling code to show CMI hero images ([685](https://github.com/project-lux/lux-frontend/issues/685)).

  > > > > > > > main

- Modified CMS handling code to show CMI hero images ([685](https://github.com/project-lux/lux-frontend/issues/685)).
- Changed the rendering of about data on works pages to support new data structure ([#686](https://github.com/project-lux/lux-frontend/issues/686)).

### Removed

- Removed the secondary (front2) URL ([635](https://github.com/project-lux/lux-frontend/issues/635)).

### Fixed

## v1.52.1 - 2025-6-4

### Fixed

- Fixed Collections About and Collections Created By on People and Groups pages ([#624](https://github.com/project-lux/lux-frontend/issues/624)).

## v1.52.0 - 2025-6-2

### Added

- Added Collections Caused By, Collections About, and Collection Types to People and Groups pages ([#624](https://github.com/project-lux/lux-frontend/issues/624)).

### Changed

### Removed

### Fixed

## v1.51.0 - 2025-5-19

### Added

### Changed

- Changed Add Row button styling in Advanced Search ([#642](https://github.com/project-lux/lux-frontend/issues/642)).
- Changed the input row and relationship row styling in advanced search ([#643](https://github.com/project-lux/lux-frontend/issues/643)).
- Changed the multi-field row styling in advanced search ([#644](https://github.com/project-lux/lux-frontend/issues/644)).
- Changed the advanced search dropdown layout ([#338](https://github.com/project-lux/lux-frontend/issues/338)).

### Removed

### Fixed

## v1.50.0 - 2025-5-5

### Added

- Added Collections Caused By, Collections About, and Collection Types to Event pages ([#622](https://github.com/project-lux/lux-frontend/issues/622)).
- Added archival materials icon for objects ([#611](https://github.com/project-lux/lux-frontend/issues/611)).
- Added Collections Caused By, Collections About, and Collection Types to Event pages ([#624](https://github.com/project-lux/lux-frontend/issues/624)).

### Changed

### Removed

### Fixed

## v1.49.2 - 2025-4-22

### Fixed

- Fixed Collections Created At and Collection About snippet rendering ([#623](https://github.com/project-lux/lux-frontend/issues/623)).

## v1.49.1 - 2025-4-21

### Fixed

- Fixed Typescript errors and added alt text to Concept images ([#616](https://github.com/project-lux/lux-frontend/issues/616)).

## v1.49.0 - 2025-4-21

### Added

- Added the timeline on place pages ([#517](https://github.com/project-lux/lux-frontend/issues/517)).
- Added Collections Created At, Collections About, and Collection Types to Place pages ([#623](https://github.com/project-lux/lux-frontend/issues/623)).
- Added alt text to images for accessibility purposes ([#616](https://github.com/project-lux/lux-frontend/issues/616)).
- Added images to concept pages and results snippets ([#602](https://github.com/project-lux/lux-frontend/issues/602)).

### Changed

- Changed CMS content page rendering ([#645](https://github.com/project-lux/lux-frontend/issues/645)).

### Removed

### Fixed

## v1.48.0 - 2025-4-7

### Added

- Added a Site Improve event to the advanced search gear button and its options ([#424](https://github.com/project-lux/lux-frontend/issues/424)).

### Changed

- Changed the color of language superscripts for contrast purposes ([#292](https://github.com/project-lux/lux-frontend/issues/292)).

### Removed

### Fixed

- Fixed the mobile hook placement to prevent React error boundaries ([#574](https://github.com/project-lux/lux-frontend/issues/574)).

## v1.47.1 - 2025-3-27

### Fixed

- Fixed the advanced search text input validation to add quotes around text only containing stop words ([#373](https://github.com/project-lux/lux-frontend/issues/373)).

## v1.47.0 - 2025-3-24

### Added

- Added quotes around search strings containing only stop words ([#373](https://github.com/project-lux/lux-frontend/issues/373)).

### Changed

- Archive Hierarchies display mixed Collections and Objects results (rather than Collections first, then Objects) ([#458](https://github.com/project-lux/lux-frontend/issues/458)).

### Removed

### Fixed

- Fixed the advanced search dropdown menu from overlapping other elements ([#511](https://github.com/project-lux/lux-frontend/issues/511)).

## v1.46.0 - 2025-3-10

### Added

### Changed

- Changed the switch to timeline graph button to a bar chart icon ([#507](https://github.com/project-lux/lux-frontend/issues/507)).

### Removed

### Fixed

- Fixed the results snippet titles from expanding outside of their container ([#573](https://github.com/project-lux/lux-frontend/issues/573)).
- Fixed the Show More rendering in the explore hierarchy ([#537](https://github.com/project-lux/lux-frontend/issues/537)).
- Fixed the Show All Rows button from appearing on all results pages ([#504](https://github.com/project-lux/lux-frontend/issues/504)).

## v1.45.2 - 2025-2-28

### Added

### Changed

- Changed the Show all set results button to Show all collection results ([#598](https://github.com/project-lux/lux-frontend/issues/598)).

### Removed

### Fixed

## v1.45.1 - 2025-2-25

### Added

### Changed

### Removed

### Fixed

- Responsible Unit is shown on Set pages ([#594](https://github.com/project-lux/lux-frontend/issues/594)).

## v1.45.0 - 2025-2-24

### Added

- Added sets infographics to landing page ([#554](https://github.com/project-lux/lux-frontend/issues/554)).
- Added sets results page ([#551](https://github.com/project-lux/lux-frontend/issues/551)).
- Added sets results snippets ([#552](https://github.com/project-lux/lux-frontend/issues/552)).
- Added sets infographics to landing page ([#554](https://github.com/project-lux/lux-frontend/issues/554)).
- Added sets facets to the results page ([#553](https://github.com/project-lux/lux-frontend/issues/553)).
- Added sets sorting options to the results page ([#555](https://github.com/project-lux/lux-frontend/issues/555)).
- Added additional facets to Works results ([#586](https://github.com/project-lux/lux-frontend/issues/586)).
- Added config for sets CMS content ([#589](https://github.com/project-lux/lux-frontend/issues/589)).
- Added list labels to facets accordions ([#95](https://github.com/project-lux/lux-frontend/issues/95)).
- Added label to selected date facets ([#204](https://github.com/project-lux/lux-frontend/issues/204)).

### Changed

- Changed archives to use HAL links for Collections rather than Works ([#590](https://github.com/project-lux/lux-frontend/issues/590)).

### Removed

### Fixed

## v1.44.0 - 2025-2-10

### Added

### Changed

### Removed

### Fixed

- Fixed timeline list in fullscreen view ([#510](https://github.com/project-lux/lux-frontend/issues/510)).
- Fixed timeline list in fullscreen view exit button ([#508](https://github.com/project-lux/lux-frontend/issues/508)).
- Fixed mobile tab dropdown functionality ([#536](https://github.com/project-lux/lux-frontend/issues/536)).

## v1.43.0 - 2025-1-27

### Added

- Added advanced search warning to all non-active tabs ([#456](https://github.com/project-lux/lux-frontend/issues/456)).

### Changed

- Changed advanced search Show Less Rows to Show Fewer Rows ([#485](https://github.com/project-lux/lux-frontend/issues/485)).
- Changed the timeline legend text color ([#486](https://github.com/project-lux/lux-frontend/issues/486)).
- Changed the timeline legend to stack vertically on mobile view ([#533](https://github.com/project-lux/lux-frontend/issues/533)).

### Removed

- Removed horizontal breakline on accordions if there are no further entities to render ([#527](https://github.com/project-lux/lux-frontend/issues/527)).

### Fixed

- Fixed advanced search gear options state management ([#403](https://github.com/project-lux/lux-frontend/issues/403)).

## v1.42.0 - 2025-1-13

### Added

- Added Works Caused By to Event pages ([#324](https://github.com/project-lux/lux-frontend/issues/324)).
- Added hidden HTML containing UUIDs in accordions ([#394](https://github.com/project-lux/lux-frontend/issues/394)).

### Changed

- Changed mobile layout of place page ([#432](https://github.com/project-lux/lux-frontend/issues/432)).
- Changed mobile layout of person page ([#435](https://github.com/project-lux/lux-frontend/issues/435)).
- Changed mobile layout of event page ([#436](https://github.com/project-lux/lux-frontend/issues/436)).
- Changed mobile layout of concept page ([#437](https://github.com/project-lux/lux-frontend/issues/437)).
- Changed mobile layout of works, sets, and objects pages ([#430](https://github.com/project-lux/lux-frontend/issues/430)).
- Changed the object snippets agents list to expand beyong one ([#407](https://github.com/project-lux/lux-frontend/issues/407)).

### Removed

### Fixed

- Fixed header alignment on mobile view ([#525](https://github.com/project-lux/lux-frontend/issues/525)).
- Fixed search estimates to not make additional API calls ([#429](https://github.com/project-lux/lux-frontend/issues/429)).

## v1.41.1 - 2024-12-19

### Fixed

- Fixed facets desktop layout ([#441](https://github.com/project-lux/lux-frontend/issues/441)).

## v1.41.0 - 2024-12-16

### Added

- Added mobile typography config ([#438](https://github.com/project-lux/lux-frontend/issues/438)).

### Changed

- Changed mobile layout of landing page ([#428](https://github.com/project-lux/lux-frontend/issues/428)).
- Changed mobile layout of search results accordions ([#440](https://github.com/project-lux/lux-frontend/issues/440)).
- Changed mobile layout of facet accordions ([#441](https://github.com/project-lux/lux-frontend/issues/441)).
- Changed mobile layout of related list accordions ([#443](https://github.com/project-lux/lux-frontend/issues/443)).
- Changed mobile layout of timelines ([#442](https://github.com/project-lux/lux-frontend/issues/442)).
- Changed mobile layout of results page ([#429](https://github.com/project-lux/lux-frontend/issues/429)).
- Changed mobile layout of related objects/works ([#433](https://github.com/project-lux/lux-frontend/issues/433)).
- Changed mobile layout of hierarchy lists ([#434](https://github.com/project-lux/lux-frontend/issues/434)).

### Removed

### Fixed

## v1.40.3 - 2024-12-6

### Fixed

- Fixed the concept page results header ([#417](https://github.com/project-lux/lux-frontend/issues/417)).

## v1.40.2 - 2024-12-5

### Fixed

- Fixed the simple search tab button styling ([#417](https://github.com/project-lux/lux-frontend/issues/417)).

## v1.40.1 - 2024-12-5

### Changed

- Changed timeline chart colors to be more accessible ([#15](https://github.com/project-lux/lux-frontend/issues/15)).
- Changed default timeline view ([#15](https://github.com/project-lux/lux-frontend/issues/15)).

## v1.40.0 - 2024-12-2

### Added

- Added new non-semantic sort options ([#396](https://github.com/project-lux/lux-frontend/issues/396)).
- Added new semantic sort options ([#80](https://github.com/project-lux/lux-frontend/issues/80)).

### Changed

- Changed results page facets and results layout ([#416](https://github.com/project-lux/lux-frontend/issues/416)).
- Changed project builder from create-react-app to vite ([#412](https://github.com/project-lux/lux-frontend/issues/412)).
- Changed results simple search tab layout ([#417](https://github.com/project-lux/lux-frontend/issues/417)).
- Changed results advanced search tab layout ([#418](https://github.com/project-lux/lux-frontend/issues/418)).

### Removed

### Fixed

## v1.39.2 - 2024-11-21

### Fixed

- Fixed typo in search results message ([#298](https://github.com/project-lux/lux-frontend/issues/298)).
- Fixed search scope for place page tabs ([#298](https://github.com/project-lux/lux-frontend/issues/298)).

## v1.39.0 - 2024-11-18

### Added

- Added caused_by data to events ([#309](https://github.com/project-lux/lux-frontend/issues/309)).
- Added Part Of inverse relationship data point to works ([#302](https://github.com/project-lux/lux-frontend/issues/302)).

### Changed

- Changed the labels for advanced search date comparator ([#402](https://github.com/project-lux/lux-frontend/issues/402)).
- Changed timeline parsing ([#340](https://github.com/project-lux/lux-frontend/issues/340)).
- Changed date parsing ([#340](https://github.com/project-lux/lux-frontend/issues/340)).

### Removed

### Fixed

- Fixed layout issues with Show More in advanced search ([#201](https://github.com/project-lux/lux-frontend/issues/201)).

## v1.38.2 - 2024-11-7

### Removed

- Removed Show All functionality in advanced search ([#201](https://github.com/project-lux/lux-frontend/issues/201)).

## v1.38.1 - 2024-11-6

### Added

- Added a wrapping AND query around advanced search search links ([#290](https://github.com/project-lux/lux-frontend/issues/290)).

## v1.38.0 - 2024-11-4

### Added

- Added priority to icon rendering ([#401](https://github.com/project-lux/lux-frontend/issues/401)).
- Added show all functionality to advanced search when following a search link ([#201](https://github.com/project-lux/lux-frontend/issues/201)).

### Changed

### Removed

### Fixed

## v1.37.2 - 2024-10-24

### Fixed

- Fixed typo: "numistatics" should be "numismatics"; Change "photography" label to "photograph" ([#22](https://github.com/project-lux/lux-frontend/issues/22)).

## v1.37.1 - 2024-10-23

### Fixed

- Fixed image rendering on objects and works pages ([#390](https://github.com/project-lux/lux-frontend/issues/390)).

## v1.37.0 - 2024-10-21

### Added

- Added on hover functionality to all icons ([#22](https://github.com/project-lux/lux-frontend/issues/22)).
- Added support for wikidata images on object pages ([#390](https://github.com/project-lux/lux-frontend/issues/390)).

### Changed

- Changed Archive Sort Value AAT ([#408](https://github.com/project-lux/lux-frontend/issues/408)).

### Removed

- Removed Where is it at Yale? section and added its content to How do I see it? ([#249](https://github.com/project-lux/lux-frontend/issues/249)).

### Fixed

- Fixed rendering of entity headers ([#374](https://github.com/project-lux/lux-frontend/issues/374)).

## v1.36.1 - 2024-10-7

### Fixed

- Fixed results tab redirect functionality ([#298](https://github.com/project-lux/lux-frontend/issues/298)).

## v1.36.0 - 2024-10-7

### Added

- Added keyboard focus when navigating hierarchy ([#293](https://github.com/project-lux/lux-frontend/issues/293)).
- Added access statement to works pages ([#364](https://github.com/project-lux/lux-frontend/issues/364)).
- Added support for 404 pages ([#366](https://github.com/project-lux/lux-frontend/issues/366)).

### Changed

### Removed

### Fixed

- Fixed layout of snippets if data fails to render ([#375](https://github.com/project-lux/lux-frontend/issues/375)).
- Fixed professional activities rendering on people and group pages ([#321](https://github.com/project-lux/lux-frontend/issues/321)).
- Fixed results estimates when switching between simple and advanced search ([#298](https://github.com/project-lux/lux-frontend/issues/298)).

## v1.35.2 - 2024-10-4

### Fixed

- Fixed timeline links to support full dates ([#39](https://github.com/project-lux/lux-frontend/issues/39)).

## v1.35.1 - 2024-09-27

### Fixed

- Fixed day input issue with date facets ([#39](https://github.com/project-lux/lux-frontend/issues/39)).

## v1.35.0 - 2024-09-23

### Added

- Added new Yale contributing records ([#365](https://github.com/project-lux/lux-frontend/issues/365)).
- Added options dropdown to Name input in advanced search ([#318](https://github.com/project-lux/lux-frontend/issues/318)).

### Changed

- Changed advanced search date input to accept full dates ([#39](https://github.com/project-lux/lux-frontend/issues/39)).
- Changed facet dates to accept full dates ([#39](https://github.com/project-lux/lux-frontend/issues/39)).

### Removed

### Fixed

- Fixed accessibility issues with tabbed components ([#291](https://github.com/project-lux/lux-frontend/issues/291)).
- Fixed advanced search estimates requests ([#337](https://github.com/project-lux/lux-frontend/issues/337)).

## v1.34.1 - 2024-9-13

### Changed

- Changed the icon for numismatics ([#40](https://github.com/project-lux/lux-frontend/issues/40)).

## v1.34.0 - 2024-9-9

### Added

- Added support for additional icons ([#40](https://github.com/project-lux/lux-frontend/issues/40)).
- Added additional icons ([#40](https://github.com/project-lux/lux-frontend/issues/40)).
- Added subject on objects and works pages ([#62](https://github.com/project-lux/lux-frontend/issues/62)).

### Changed

- Changed order of HAL links on People/Group pages for related objects and works ([#313](https://github.com/project-lux/lux-frontend/issues/313)).
- Changed order of facets ([#317](https://github.com/project-lux/lux-frontend/issues/317)).
- Changed date inputs to support ISO dates ([#359](https://github.com/project-lux/lux-frontend/issues/359)).
- Changed advanced search date input to accept full dates ([#39](https://github.com/project-lux/lux-frontend/issues/39)).

### Removed

- Removed the years -9999 and 9999 from rendering ([#319](https://github.com/project-lux/lux-frontend/issues/319)).

### Fixed

- Fixed getEntityClass function to return rendered label ([#301](https://github.com/project-lux/lux-frontend/issues/301)).
- Fixed timeline search link estimates ([#314](https://github.com/project-lux/lux-frontend/issues/314)).

## v1.33.1 - 2024-8-23

### Removed

- Removed CE label from dates ([#310](https://github.com/project-lux/lux-frontend/issues/310)).

## v1.33.0 - 2024-8-19

### Added

- Added accessibility roles to hierarchy breadcrumbs ([#294](https://github.com/project-lux/lux-frontend/issues/294)).
- Added aria-role=tab to entity page tabs ([#291](https://github.com/project-lux/lux-frontend/issues/291)).
- Added images to event pages ([#311](https://github.com/project-lux/lux-frontend/issues/311)).

### Changed

- Changed parsing of person dates ([#310](https://github.com/project-lux/lux-frontend/issues/310)).

### Removed

### Fixed

- Fixed the rendering issues in the breadcrumb hierarchy ([#312](https://github.com/project-lux/lux-frontend/issues/312)).
- Fixed the hierarchy to not render when there is no data ([#297](https://github.com/project-lux/lux-frontend/issues/297)).
- Fixed the hierarchy rendering issues when navigating between pages ([#297](https://github.com/project-lux/lux-frontend/issues/297)).

## v1.32.2 - 2024-8-7

### Added

- Added support for bugherd in lux-byunit2 in the frontend server ([#327](https://github.com/project-lux/lux-frontend/issues/327)).

### Changed

### Removed

### Fixed

## v1.32.1 - 2024-8-7

### Added

- Added support for bugherd in lux-byunit2 ([#327](https://github.com/project-lux/lux-frontend/issues/327)).

### Changed

### Removed

### Fixed

## v1.32.0 - 2024-8-5

### Added

### Changed

- Changed Occupation label to Occupation/Role ([#45](https://github.com/project-lux/lux-frontend/issues/45)).

### Removed

### Fixed

- Fixed featured collections link ([#322](https://github.com/project-lux/lux-frontend/issues/322)).

## v1.31.3 - 2024-7-26

### Fixed

- Fixed issue with getAboutData in ObjectParser ([#196](https://github.com/project-lux/lux-frontend/issues/196)).

## v1.31.2 - 2024-7-25

### Fixed

- Fixed issue with getNames filtering with AATs ([#196](https://github.com/project-lux/lux-frontend/issues/196)).

## v1.31.1 - 2024-7-24

### Fixed

- Fixed issue with getName function and reading AATs ([#196](https://github.com/project-lux/lux-frontend/issues/196)).

## v1.31.0 - 2024-7-22

### Added

- Added events relationship to sets ([#88](https://github.com/project-lux/lux-frontend/issues/88)).
- Added Professional Activity to facets ([#268](https://github.com/project-lux/lux-frontend/issues/268)).

### Changed

### Removed

- Removed brackets from Show More/Less buttons ([#272](https://github.com/project-lux/lux-frontend/issues/272)).
- Removed data constants ([#196](https://github.com/project-lux/lux-frontend/issues/196)).

### Fixed

- Fixed issue with Site Improve events ([#222](https://github.com/project-lux/lux-frontend/issues/222)).

## v1.30.0 - 2024-7-8

### Added

- Added Object Class to facets and advanced search ([#178](https://github.com/project-lux/lux-frontend/issues/178)).
- Added Work Class to facets and advanced search ([#177](https://github.com/project-lux/lux-frontend/issues/177)).
- Added Concept Class to facets and advanced search ([#176](https://github.com/project-lux/lux-frontend/issues/176)).
- Added Event Class to facets and advanced search ([#175](https://github.com/project-lux/lux-frontend/issues/175)).

### Changed

- Changed Person or Group type label on agent entity pages ([#282](https://github.com/project-lux/lux-frontend/issues/282)).
- Changed facets requests to support pagination ([#252](https://github.com/project-lux/lux-frontend/issues/252)).

### Removed

### Fixed

## v1.29.2 - 2024-6-24

### Removed

- Removed workShownBy HAL link config ([#277](https://github.com/project-lux/lux-frontend/issues/277)).

## v1.29.1 - 2024-6-24

### Added

### Changed

- Changed Objects and Works Influenced Tabs to be combined with existing tabs ([#87](https://github.com/project-lux/lux-frontend/issues/87)).

### Removed

### Fixed

## v1.29.0 - 2024-6-24

### Added

- Added Objects and Works Influenced Tabs to Person & Group pages ([#87](https://github.com/project-lux/lux-frontend/issues/87)).
- Added results scope to the refine label ([#134](https://github.com/project-lux/lux-frontend/issues/134)).
- Added component term facets to concept results ([#68](https://github.com/project-lux/lux-frontend/issues/68)).

### Changed

### Removed

### Fixed

## v1.28.0 - 2024-6-10

### Added

- Added data validation to individual event data points ([#232](https://github.com/project-lux/lux-frontend/issues/232)).
- Added data validation to each entity page section ([#238](https://github.com/project-lux/lux-frontend/issues/238)).
- Added backup fonts for diacritics in data ([#13](https://github.com/project-lux/lux-frontend/issues/13)).

### Changed

- Changed Type labels to Categorized As ([#220](https://github.com/project-lux/lux-frontend/issues/220)).
- Changed the Person and Group selector in advanced search ([#190](https://github.com/project-lux/lux-frontend/issues/190)).
- Changed the hierarchy search buttons ([#84](https://github.com/project-lux/lux-frontend/issues/84)).

### Removed

- Removed Related Subjects accordion from People and Group pages ([#205](https://github.com/project-lux/lux-frontend/issues/205)).

### Fixed

- Fixed tooltip to be more accessible ([#255](https://github.com/project-lux/lux-frontend/issues/255)).

## v1.27.0 - 2024-5-28

### Added

- Added Public Domain to works advanced search ([#47](https://github.com/project-lux/lux-frontend/issues/47)).
- Added types to sets pages ([#241](https://github.com/project-lux/lux-frontend/issues/241)).
- Added images to place pages ([#242](https://github.com/project-lux/lux-frontend/issues/242)).

### Changed

- Changed the getIdentifiers function to return assigned_by agents ([#198](https://github.com/project-lux/lux-frontend/issues/198)).
- Changed archives to request works first then objects ([#27](https://github.com/project-lux/lux-frontend/issues/27)).

### Removed

- Removed Sort Numbers from being returned by getIdentifiers function ([#27](https://github.com/project-lux/lux-frontend/issues/27)).
- Removed functionality to push current entity to top of archive ([#27](https://github.com/project-lux/lux-frontend/issues/27)).

### Fixed

- Fixed default How Do I See It link text ([#243](https://github.com/project-lux/lux-frontend/issues/243)).
- Fixed advanced search alignment with icons ([#239](https://github.com/project-lux/lux-frontend/issues/239)).

## v1.26.0 - 2024-5-14

### Added

- Added search link for showing objects in archive with images ([#28](https://github.com/project-lux/lux-frontend/issues/28)).
- Added ErrorBoundary around facet accordions ([#225](https://github.com/project-lux/lux-frontend/issues/225)).

### Changed

- Changed notes labels to be from identified_by data point ([#195](https://github.com/project-lux/lux-frontend/issues/195)).
- Allowed Google bots in robots.txt ([#24](https://github.com/project-lux/lux-frontend/issues/24)).

### Removed

### Fixed

- Fixed spacing of links in search results lists on entity pages ([#199](https://github.com/project-lux/lux-frontend/issues/199)).
- Fixed documentation ([#216](https://github.com/project-lux/lux-frontend/issues/216)).
- Fixed advanced search add row button styling ([#138](https://github.com/project-lux/lux-frontend/issues/138)).
- Fixed styling of archives images search link ([#28](https://github.com/project-lux/lux-frontend/issues/28)).
- Fixed site improve from failing in Firefox ([#240](https://github.com/project-lux/lux-frontend/issues/240)).

## v1.25.0 - 2024-4-29

### Added

- Added on hover styling to date facets Apply button for accessibility ([#181](https://github.com/project-lux/lux-frontend/issues/181)).
- Added additional geographical information to the locations in object events ([#89](https://github.com/project-lux/lux-frontend/issues/89)).
- Added B.C.E. and C.E. to dates in timelines ([#52](https://github.com/project-lux/lux-frontend/issues/52)).
- Added SI page tracking events ([#124](https://github.com/project-lux/lux-frontend/issues/124)).

### Changed

### Removed

- Removed objects from events pages ([#142](https://github.com/project-lux/lux-frontend/issues/142)).
- Removed Campus Division label and replaced it with Responsible Unit ([#132](https://github.com/project-lux/lux-frontend/issues/132)).

### Fixed

- Fixed Related Subjects config for Event pages ([#180](https://github.com/project-lux/lux-frontend/issues/180)).
- Fixed Collections on entity pages ([#132](https://github.com/project-lux/lux-frontend/issues/132)).
- Fixed InternalLink in FeaturedCollections ([#124](https://github.com/project-lux/lux-frontend/issues/124)).

## v1.24.0 - 2024-4-15

### Added

- Added option for person/group in advanced search ([#141](https://github.com/project-lux/lux-frontend/issues/141)).
- Added Related People and Groups to event pages ([#8](https://github.com/project-lux/lux-frontend/issues/8)).
- Added Related Locations to event pages ([#9](https://github.com/project-lux/lux-frontend/issues/9)).
- Added SI event for simple search ([#160](https://github.com/project-lux/lux-frontend/issues/160)).
- Added SI event for facet events ([#163](https://github.com/project-lux/lux-frontend/issues/163)).
- Added SI event for advanced search ([#161](https://github.com/project-lux/lux-frontend/issues/161)).
- Added SI event for pagination ([#168](https://github.com/project-lux/lux-frontend/issues/168)).
- Added SI event for search switch ([#162](https://github.com/project-lux/lux-frontend/issues/162)).
- Added SI event for entity links ([#164](https://github.com/project-lux/lux-frontend/issues/164)).
- Added SI event for accordions ([#166](https://github.com/project-lux/lux-frontend/issues/166)).
- Added SI event for search links ([#171](https://github.com/project-lux/lux-frontend/issues/171)).
- Added SI event for errors ([#172](https://github.com/project-lux/lux-frontend/issues/172)).
- Added SI event for internal links ([#169](https://github.com/project-lux/lux-frontend/issues/169)).
- Added SI event for external links ([#167](https://github.com/project-lux/lux-frontend/issues/167)).
- Added Groups Founded accordion config ([#74](https://github.com/project-lux/lux-frontend/issues/74)).
- Removed public/ folder contents other than Universal Viewer, added index.html.template ([#77](https://github.com/project-lux/lux-frontend/issues/77)).

### Changed

### Removed

- Removed isSemantic boolean field from IHalLink ([#9](https://github.com/project-lux/lux-frontend/issues/9)).

### Fixed

- Fixed SI events with incorrect categories, actions, and labels ([#174](https://github.com/project-lux/lux-frontend/issues/174)).

## v1.23.0 - 2024-4-1

### Added

### Changed

### Removed

- Removed the Add Row button from single field options in advanced search ([#149](https://github.com/project-lux/lux-frontend/issues/149)).
- Removed Works About or Depicting People and Groups on concept pages ([#155](https://github.com/project-lux/lux-frontend/issues/155)).

### Fixed

- Fixed hierarchy on object pages ([#94](https://github.com/project-lux/lux-frontend/issues/94)).
- Fixed the hierarchy rendering when there is only the current entity ([#79](https://github.com/project-lux/lux-frontend/issues/79)).

## v1.22.0 - 2024-3-18

### Added

- Added People Active Here accordion to place pages ([#34](https://github.com/project-lux/lux-frontend/issues/34)).
- Added Place with Type on concept pages ([#107](https://github.com/project-lux/lux-frontend/issues/107)).
- Added Events with Type on concept pages ([#128](https://github.com/project-lux/lux-frontend/issues/128)).
- Added entity icon to About/Depicts ([#84](https://github.com/project-lux/lux-frontend/issues/84)).
- Added index.html.template and updated docs ([#77](https://github.com/project-lux/lux-frontend/issues/77)).
- Added event tracking abstraction ([#78](https://github.com/project-lux/lux-frontend/issues/78)).

### Changed

- Changed works included and objects included layout ([#85](https://github.com/project-lux/lux-frontend/issues/85)).

### Removed

- Deleted Google site verificatio file ([112](https://github.com/project-lux/lux-frontend/issues/112)).

### Fixed

- Fixed show all links to include sorting params ([#123](https://github.com/project-lux/lux-frontend/issues/123)).
- Fixed show all links on faceted search lists ([#135](https://github.com/project-lux/lux-frontend/issues/135)).
- Fixed names spacing ([#86](https://github.com/project-lux/lux-frontend/issues/86)).

## v1.21.0 - 2024-3-4

### Added

- Added help text for name field ([#50](https://github.com/project-lux/lux-frontend/issues/50)).
- Added link to advanced search help page in the advanced search ([#65](https://github.com/project-lux/lux-frontend/issues/65)).
- Added Search Tips link to the header ([#67](https://github.com/project-lux/lux-frontend/issues/67)).
- Added a message to indicate there are no objects or works related ([#59](https://github.com/project-lux/lux-frontend/issues/59)).
- Added Works About tab to events pages ([#19](https://github.com/project-lux/lux-frontend/issues/19)).
- Added Related Events to people and group pages ([#10](https://github.com/project-lux/lux-frontend/issues/10)).
- Added Related Materials to events pages ([#6](https://github.com/project-lux/lux-frontend/issues/6)).
- Added web pages to events pages ([#83](https://github.com/project-lux/lux-frontend/issues/83)).
- Added Object Types to events pages ([#4](https://github.com/project-lux/lux-frontend/issues/4)).
- Added Work Types to events pages ([#57](https://github.com/project-lux/lux-frontend/issues/57)).
- Added Related Subjects to events pages ([#7](https://github.com/project-lux/lux-frontend/issues/7)).

### Changed

- Changed objects/works rights info ([#11](https://github.com/project-lux/lux-frontend/issues/11)).
- Changed Search Tips link under search bar to be bolder ([#67](https://github.com/project-lux/lux-frontend/issues/67)).
- Changed Works label to Occupations ([#105](https://github.com/project-lux/lux-frontend/issues/105)).

### Removed

- Removed Has Digital Image facet from Places and Concept results ([#55](https://github.com/project-lux/lux-frontend/issues/55)).
- Removed How Do I See It section from events pages ([#83](https://github.com/project-lux/lux-frontend/issues/83)).

### Fixed

- Fixed spacing on person page ([#46](https://github.com/project-lux/lux-frontend/issues/46)).

## v1.20.0 - 2024-2-19

### Added

- Added license ([60](https://git.yale.edu/lux-its/lux-project/issues/60)).

### Changed

- Changed content pages to route to one route ([#1981](https://git.yale.edu/lux-its/lux-project/issues/1981)).
- Changed scope in search API endpoints ([#1980](https://git.yale.edu/lux-its/lux-project/issues/1980)).
- Changed scope in facets API endpoints ([#2002](https://git.yale.edu/lux-its/lux-project/issues/2002)).
- Changed facets and related lists to activity streams ([#2061](https://git.yale.edu/lux-its/lux-project/issues/2061)).

### Removed

- Removed the dependency on CMS content ([#2056](https://git.yale.edu/lux-its/lux-project/issues/2056)).

### Fixed

- Fixed search bar text when navigating results ([#2017](https://git.yale.edu/lux-its/lux-web/issues/2017)).
- Fixed inconsistent breakline width ([#2065](https://git.yale.edu/lux-its/lux-web/issues/2065)).
- Fixed typo in configuration for concept accordions ([#2061](https://git.yale.edu/lux-its/lux-web/issues/2061)).

## v1.19.0 - 2024-2-5

### Added

- Added image of object to corresponding works page ([#1868](https://git.yale.edu/lux-its/lux-web/issues/1868)).
- Added message to works when there is no About data ([#1821](https://git.yale.edu/lux-its/lux-web/issues/1821)).
- Added unit tests for components in the common folder ([#1814](https://git.yale.edu/lux-its/lux-web/issues/1814)).

### Changed

- Changed the parsing and rendering of Plan Your Visit link ([#1710](https://git.yale.edu/lux-its/lux-web/issues/1710)).
- Changed ErrorBoundary message ([#1858](https://git.yale.edu/lux-its/lux-web/issues/1858)).

### Removed

- Removed sorting name from names lists ([#1991](https://git.yale.edu/lux-its/lux-web/issues/1991)).

### Fixed

- Fixed the hasData function ([#2004](https://git.yale.edu/lux-its/lux-web/issues/2004)).
- Removed the unit when classified_as/id is components ([#2036](https://git.yale.edu/lux-its/lux-web/issues/2036)).
- Fixed the function for retrieving and rendering plan your visit links ([#1710](https://git.yale.edu/lux-its/lux-web/issues/1710)).

## v1.18.0 - 2024-1-22

### Added

- Added integration tests for CMS pages ([#1818](https://git.yale.edu/lux-its/lux-web/issues/1818)).
- Added identifiers to about section on sets pages ([#944](https://git.yale.edu/lux-its/lux-web/issues/944)).

### Changed

- Changed components location and names to better reflect usage ([#1840](https://git.yale.edu/lux-its/lux-web/issues/1840)).
- Changed PersonAndGroupParser functions to better reflect usage ([#1841](https://git.yale.edu/lux-its/lux-web/issues/1841)).
- Changed physical and digital objects pages to be one component ([#1811](https://git.yale.edu/lux-its/lux-web/issues/1811)).
- Changed the Person and Group pages to be one component ([#1812](https://git.yale.edu/lux-its/lux-web/issues/1812)).
- Changed linguistic objects page and visual item page and combined them into one works page ([#1823](https://git.yale.edu/lux-its/lux-web/issues/1823)).
- Changed folder structure of styled components ([#1825](https://git.yale.edu/lux-its/lux-web/issues/1825)).
- Changed CanIReuseIt component to be shared ([#1820](https://git.yale.edu/lux-its/lux-web/issues/1820)).
- Changed location of identifiers on objects pages ([#1359](https://git.yale.edu/lux-its/lux-web/issues/1359)).
- Changed location of identifiers on works pages ([#944](https://git.yale.edu/lux-its/lux-web/issues/944)).
- Changed the ProductionEventParser and EventParser into one parser ([#1919](https://git.yale.edu/lux-its/lux-web/issues/1919)).

### Removed

- Removed unused React components ([#1815](https://git.yale.edu/lux-its/lux-web/issues/1815)).
- Removed capitalization from facets checklists ([#1880](https://git.yale.edu/lux-its/lux-web/issues/1880)).
- Removed Where At Yale sections on works pages ([#944](https://git.yale.edu/lux-its/lux-web/issues/944)).

### Fixed

## v1.17.2 - 2024-1-11

### Added

### Changed

### Removed

- Removed date changes in advanced search ([#1878](https://git.yale.edu/lux-its/lux-web/issues/1878)).
- Removed date changes in facets ([#2007](https://git.yale.edu/lux-its/lux-web/issues/2007)).

### Fixed

## v1.17.0 - 2024-1-8

### Added

- Added integration tests for objects entity pages ([#1819](https://git.yale.edu/lux-its/lux-web/issues/1819)).
- Added integration tests for linguistic objects entity pages ([#1965](https://git.yale.edu/lux-its/lux-web/issues/1965)).
- Added integration tests for visual item entity pages ([#1966](https://git.yale.edu/lux-its/lux-web/issues/1966)).
- Added integration tests for collection pages ([#1967](https://git.yale.edu/lux-its/lux-web/issues/1967)).
- Added integration tests for sets pages ([#1968](https://git.yale.edu/lux-its/lux-web/issues/1968)).
- Added integration tests for place pages ([#1969](https://git.yale.edu/lux-its/lux-web/issues/1969)).
- Added integration tests for concept pages ([#1970](https://git.yale.edu/lux-its/lux-web/issues/1970)).
- Added integration tests for event pages ([#1971](https://git.yale.edu/lux-its/lux-web/issues/1971)).
- Added integration tests for person and group pages ([#1987](https://git.yale.edu/lux-its/lux-web/issues/1987)).
- Added View this record link on exhibition pages ([#1897](https://git.yale.edu/lux-its/lux-web/issues/1897)).
- Added cache viewer mode ([#1753](https://git.yale.edu/lux-its/lux-web/issues/1753)).
- Added SiteImprove events to track Results Tabs ([#1994](https://git.yale.edu/lux-its/lux-web/issues/1994)).
- Added integration tests for shared relationship components on entity pages ([#1972](https://git.yale.edu/lux-its/lux-web/issues/1972)).
- Added integration tests for entity page shared components ([#1973](https://git.yale.edu/lux-its/lux-web/issues/1973)).

### Changed

- Changed default advanced search help text when clearing the search ([#1867](https://git.yale.edu/lux-its/lux-web/issues/1867)).
- Changed the advanced search dates format ([#1878](https://git.yale.edu/lux-its/lux-web/issues/1878)).

### Removed

### Fixed

- Fixed the date facets to reflect the new api request structure ([#2007](https://git.yale.edu/lux-its/lux-web/issues/2007)).

## v1.16.0 - 2023-12-11

### Added

- Added integration tests for object results pages ([#1824](https://git.yale.edu/lux-its/lux-web/issues/1824)).
- Added integration tests for work results pages ([#1824](https://git.yale.edu/lux-its/lux-web/issues/1824)).
- Added integration tests for person and group results pages ([#1824](https://git.yale.edu/lux-its/lux-web/issues/1824)).
- Added integration tests for place results pages ([#1824](https://git.yale.edu/lux-its/lux-web/issues/1824)).
- Added integration tests for concept results pages ([#1824](https://git.yale.edu/lux-its/lux-web/issues/1824)).
- Added integration tests for event results pages ([#1824](https://git.yale.edu/lux-its/lux-web/issues/1824)).
- Added integration tests for shared results components ([#1824](https://git.yale.edu/lux-its/lux-web/issues/1824)).
- Added landing page integration tests ([1829](https://git.yale.edu/lux-its/lux-web/issues/1829)).

### Changed

- Changed ID input values to show primary name and not LUX ID ([#1851](https://git.yale.edu/lux-its/lux-web/issues/1851)).
- Changed the sorting labels on the results pages to match facets ([1797](https://git.yale.edu/lux-its/lux-web/issues/1797)).
- Changed the react router usage to prepare for v6 upgrade ([1935](https://git.yale.edu/lux-its/lux-web/issues/1935)).
- Changed the endpoint for facets requests ([1940](https://git.yale.edu/lux-its/lux-web/issues/1940)).

### Removed

### Fixed

- Fixed events advanced search button ([1940](https://git.yale.edu/lux-its/lux-web/issues/1940)).

## v1.15.0 - 2023-11-27

### Added

### Changed

- Changed the hierarchy header based on the entity type ([1903](https://git.yale.edu/lux-its/lux-web/issues/1903)).

### Removed

### Fixed

## v1.14.0 - 2023-11-13

### Added

- Added unit tests for the cms parsers ([#1834](https://git.yale.edu/lux-its/lux-web/issues/1834)).
- Added No option to boolean facets ([#1353](https://git.yale.edu/lux-its/lux-web/issues/1353)).
- Added advanced search integration tests ([#1817](https://git.yale.edu/lux-its/lux-web/issues/1817)).
- Added row highlight in accordions when user tabs to links ([#1851](https://git.yale.edu/lux-its/lux-web/issues/1851)).

### Changed

### Removed

### Fixed

- Fixed content expanding outside of advanced search container ([1628](https://git.yale.edu/lux-its/lux-web/issues/1628)).
- Fixed the date facet accordion to remain open after filtering by date ([1900](https://git.yale.edu/lux-its/lux-web/issues/1900)).
- Fixed the advanced search options dropdown checkbox list layout ([1732](https://git.yale.edu/lux-its/lux-web/issues/1732)).
- Fixed the pagination functionality and styling ([1769](https://git.yale.edu/lux-its/lux-web/issues/1769)).
- Fixed the pagination Go To Page functionality ([1769](https://git.yale.edu/lux-its/lux-web/issues/1769)).
- Fixed the pagination Go To Page input max ([1769](https://git.yale.edu/lux-its/lux-web/issues/1769)).

## v1.13.0 - 2023-10-30

### Added

- Added the facets functions unit tests ([#1833](https://git.yale.edu/lux-its/lux-web/issues/1833)).
- Added documentation to the project ([#1859](https://git.yale.edu/lux-its/lux-web/issues/1859)).
- Added unit tests for the entity parsers ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the ConceptParser ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the EventParser ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the ObjectParser ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the PersonParser ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the ProductionEventParser ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the mapHelper ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the WorkParser ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the SetParser ([#1835](https://git.yale.edu/lux-its/lux-web/issues/1835)).
- Added unit tests for the helper module ([#1836](https://git.yale.edu/lux-its/lux-web/issues/1836)).
- Added ellipses to results when there are multiple collections ([#1378](https://git.yale.edu/lux-its/lux-web/issues/1378)).
- Added missing names that are not the primary name/title ([#1849](https://git.yale.edu/lux-its/lux-web/issues/1849)).

### Changed

- Changes frontend error messages ([#1010](https://git.yale.edu/lux-its/lux-web/issues/1010)).

### Removed

### Fixed

- Fixed the UV width to prevent users from not being able to scroll while focused in the UV ([1779](https://git.yale.edu/lux-its/lux-web/issues/1779)).

## v1.12.0 - 2023-10-16

### Added

- Added the advanced search functions unit tests ([#1831](https://git.yale.edu/lux-its/lux-web/issues/1831)).
- Added unit tests for the lib folder ([#1832](https://git.yale.edu/lux-its/lux-web/issues/1832)).

### Changed

- Changed location of remove button in advanced search ([#1730](https://git.yale.edu/lux-its/lux-web/issues/1730)).
- Changed professional activity to be a link ([#1865](https://git.yale.edu/lux-its/lux-web/issues/1865)).
- Changed exhibition label and location ([#1594](https://git.yale.edu/lux-its/lux-web/issues/1594)).

### Removed

- Removed enzyme from the project ([#1803](https://git.yale.edu/lux-its/lux-web/issues/1803)).
- Removed outdated unit tests ([#1807](https://git.yale.edu/lux-its/lux-web/issues/1807)).
- Removed integration tests ([#1810](https://git.yale.edu/lux-its/lux-web/issues/1810)).

### Fixed

- Fixed About sections from rendering when there is no data ([#1593](https://git.yale.edu/lux-its/lux-web/issues/1593)).
- Fixed empty dropdowns in advanced search ([#1730](https://git.yale.edu/lux-its/lux-web/issues/1730)).

## v1.11.0 - 2023-10-2

### Added

- Added the advanced search and search tips to the header search bar ([#1670](https://git.yale.edu/lux-its/lux-web/issues/1670)).
- Added date range slider selection for facets ([#115](https://git.yale.edu/lux-its/lux-web/issues/115)).

### Changed

- Changed the rendering order of agents for production/publication events ([#1837](https://git.yale.edu/lux-its/lux-web/issues/1837)).

### Removed

### Fixed

- Fixed tabs styling on entity pages ([1838](https://git.yale.edu/lux-its/lux-web/issues/1838)).
- Fixed collections rendering on entity pages ([#1784](https://git.yale.edu/lux-its/lux-web/issues/1784)).
- Fixed switch to advanced search alert styling ([#1827](https://git.yale.edu/lux-its/lux-web/issues/1827)).
- Fixed hierarchy show more functionality ([#1864](https://git.yale.edu/lux-its/lux-web/issues/1864)).
- Fixed the event data rendering referred_to_by data ([#1879](https://git.yale.edu/lux-its/lux-web/issues/1879)).

## v1.10.0 - 2023-9-18

### Added

- Added page title (canvas label) to IIIF viewer ([#1778](https://git.yale.edu/lux-its/lux-web/issues/1778)).
- Added the language to the names and descriptions ([#1770](https://git.yale.edu/lux-its/lux-web/issues/1770)).
- Added sticky functionality to the landing page search bar ([#942](https://git.yale.edu/lux-its/lux-web/issues/942)).
- Added related events to Places pages ([#1739](https://git.yale.edu/lux-its/lux-web/issues/1739)).

### Changed

- Changed the Show All buttons styling ([1772](https://git.yale.edu/lux-its/lux-web/issues/1772)).
- Changed the results page navigation styling ([1668](https://git.yale.edu/lux-its/lux-web/issues/1668)).

### Removed

### Fixed

- Fixed the search button state after an error is detected ([1828](https://git.yale.edu/lux-its/lux-web/issues/1828)).
- Fixed the name and notes language styling ([1770](https://git.yale.edu/lux-its/lux-web/issues/1770)).

## v1.9.0 - 2023-9-5

### Fixed

- Fixed the accordion corners styling ([1658](https://git.yale.edu/lux-its/lux-web/issues/1658)).

## v1.8.0 - 2023-8-30

### Added

- Added Name entry to field select row ([1763](https://git.yale.edu/lux-its/lux-web/issues/1763)).
- Added call number as primary identifier on result snippets ([1744](https://git.yale.edu/lux-its/lux-web/issues/1744)).
- Added camera icon to entities with images in hierarchies ([1765](https://git.yale.edu/lux-its/lux-web/issues/1765)).
- Added accessibility focus to facets ([1540](https://git.yale.edu/lux-its/lux-web/issues/1540)).

### Changed

- Changed "has" to "have" in advanced search dropdown ([1734](https://git.yale.edu/lux-its/lux-web/issues/1734)).
- Changed production date sorting label to creation date ([1775](https://git.yale.edu/lux-its/lux-web/issues/1775)).
- Changed "has Name" to "have Name" ([1763](https://git.yale.edu/lux-its/lux-web/issues/1763)).

### Removed

- Removed unnecessary !important from CSS ([1459](https://git.yale.edu/lux-its/lux-web/issues/1459)).

### Fixed

- Fixed the clear facets functionality ([1782](https://git.yale.edu/lux-its/lux-web/issues/1782)).
- Fixed the styling of the PrimaryButton on hover ([1459](https://git.yale.edu/lux-its/lux-web/issues/1459)).

## v1.7.0 - 2023-8-14

### Added

- Added breadcrumb hierarcy to Object snippets that are part of archives ([1706](https://git.yale.edu/lux-its/lux-web/issues/1706)).

### Changed

- Changed the "Where at Yale?" section on Set pages to only show the Yale Collection (department), not other sets ([1711](https://git.yale.edu/lux-its/lux-web/issues/1711)).
- Changed the help text label with each selection ([1528](https://git.yale.edu/lux-its/lux-web/issues/1528)).
- Changed the size of h2 tags on the entity pages ([1634](https://git.yale.edu/lux-its/lux-web/issues/1634)).
- Changed data displayed for Collection on object result snippets ([1708](https://git.yale.edu/lux-its/lux-web/issues/1708)).

### Removed

### Fixed

- Fixed sorting of timeline years ([1703](https://git.yale.edu/lux-its/lux-web/issues/1703)).
- Fixed extraction of subject_of ([1606](https://git.yale.edu/lux-its/lux-web/issues/1606)).
- Fixed collections not rendering correctly in object snippets ([1708](https://git.yale.edu/lux-its/lux-web/issues/
- Fixed non-existent data having a place in Explore hierarchy ([1758](https://git.yale.edu/lux-its/lux-web/issues/1758)).
- Fixed collections not rendering correctly in object snippets ([1708](https://git.yale.edu/lux-its/lux-web/issues/1708)).

## v1.6.0 - 2023-7-24

### Added

- Added hierarchy breadcrumbs to objects header ([1204](https://git.yale.edu/lux-its/lux-web/issues/1204)).
- Added numbering to each result on the results page ([916](https://git.yale.edu/lux-its/lux-web/issues/916)).
- Added on hover functionality to icons on results pages ([1607](https://git.yale.edu/lux-its/lux-web/issues/1607)).
- Added breadcrumb hierarchy to concepts results snippets ([1707](https://git.yale.edu/lux-its/lux-web/issues/1707)).
- Added facet to filter by Person or Group ([1153](https://git.yale.edu/lux-its/lux-web/issues/1153)).
- Added HierarchyListItem component ([1644](https://git.yale.edu/lux-its/lux-web/issues/1644)).
- Added HierarchyList component ([1641](https://git.yale.edu/lux-its/lux-web/issues/1641)).
- Added expand button for hierarchy component ([1642](https://git.yale.edu/lux-its/lux-web/issues/1642)).
- Added collapsible container for hierarchy component ([1643](https://git.yale.edu/lux-its/lux-web/issues/1643)).
- Added hierarchy component to objects within archives ([1712](https://git.yale.edu/lux-its/lux-web/issues/1712)).

### Changed

- Changed hover off functionality to delay in advanced search dropdown ([1475](https://git.yale.edu/lux-its/lux-web/issues/1475)).
- Handle new data constants for different specimen types. Also update default data constants ([1692](https://git.yale.edu/lux-its/lux-web/issues/1692)).
- Changed hover off functionality to delay in advanced search options ([1475](https://git.yale.edu/lux-its/lux-web/issues/1475)).

### Removed

- Removed SiteImprove events from instances of ExternalLinks ([1704](https://git.yale.edu/lux-its/lux-web/issues/1704)).
- Removed results page numbering ([916](https://git.yale.edu/lux-its/lux-web/issues/916)).
- Removed icon tooltips ([1607](https://git.yale.edu/lux-its/lux-web/issues/1607)).

### Fixed

- Fixed group page label typo from Web Pages to Type ([1690](https://git.yale.edu/lux-its/lux-web/issues/1690)).
- Fixed images loading on entity pages when navigating between pages of the same type ([1591](https://git.yale.edu/lux-its/lux-web/issues/1591)).
- Fixed swap of boolean fields in advanced search ([1318](https://git.yale.edu/lux-its/lux-web/issues/1318)).
- Fixed tab sizing of related objects/works ([1557](https://git.yale.edu/lux-its/lux-web/issues/1557)).
- Fixed hierarchy component rendering at top level component ([1715](https://git.yale.edu/lux-its/lux-web/issues/1715)).

## v1.5.0 - 2023-7-10

### Added

- Added expand and collapse button to advanced search ([1581](https://git.yale.edu/lux-its/lux-web/issues/1581)).
- Added Google site verification file for lux.collections.yale.edu ([1684](https://git.yale.edu/lux-its/lux-web/issues/1684)).

### Changed

### Removed

### Fixed

- Fixed image alignment in results snippets ([1633](https://git.yale.edu/lux-its/lux-web/issues/1633)).
- Fixed failing facets due to encoding issue ([1675](https://git.yale.edu/lux-its/lux-web/issues/1675)).

### Security

## v1.4.0 - 2023-6-26

### Added

- Added archives hierarchy to archives ([1204](https://git.yale.edu/lux-its/lux-web/issues/1204)).
- Added event tracking for result sorting ([1605](https://git.yale.edu/lux-its/lux-web/issues/1605)).
- Added on hover highlight to related list rows ([1635](https://git.yale.edu/lux-its/lux-web/issues/1635)).

### Changed

- Changed advanced search dropdowns to be scrollable ([1659](https://git.yale.edu/lux-its/lux-web/issues/1659)).
- Changed timelines to be one timeline ([929](https://git.yale.edu/lux-its/lux-web/issues/929)).

### Removed

- Removed has digital image facet from events results ([1661](https://git.yale.edu/lux-its/lux-web/issues/1661)).
- Removed advanced search x-axis scrolling ([1679](https://git.yale.edu/lux-its/lux-web/issues/1679)).

### Fixed

- Fixed column width on sets page events ([1660](https://git.yale.edu/lux-its/lux-web/issues/1660)).
- Fixed advanced search content expanding outside container ([1628](https://git.yale.edu/lux-its/lux-web/issues/1628)).
- Fixed advanced search help text overflowing container ([1628](https://git.yale.edu/lux-its/lux-web/issues/1628)).

### Security

## v1.3.0 - 2023-6-12

### Added

- Added missing link from exhibition set to activity exhibition ([1186](https://git.yale.edu/lux-its/lux-web/issues/1186)).
- Added page loading functionality ([1636](https://git.yale.edu/lux-its/lux-web/issues/1636)).
- Added a redirect to first tab with results based on esimtates returned ([586](https://git.yale.edu/lux-its/lux-web/issues/586)).
- Added pagination to semantic related lists ([1306](https://git.yale.edu/lux-its/lux-web/issues/1306)).
- Added black overlay behind link in What is LUX? ([1631](https://git.yale.edu/lux-its/lux-web/issues/1631)).

### Changed

- Changed facet labels to match advanced search ([1482](https://git.yale.edu/lux-its/lux-web/issues/1482)).
- Changed the size of h2 on landing page ([1630](https://git.yale.edu/lux-its/lux-web/issues/1630)).
- Changed entity pages to render based on type and not URI ([1592](https://git.yale.edu/lux-its/lux-web/issues/1592)).

### Removed

- Removed missing entity relationships if 404 returned ([1579](https://git.yale.edu/lux-its/lux-web/issues/1579)).
- Removed entity page icon when in mobile view ([1637](https://git.yale.edu/lux-its/lux-web/issues/1637)).

### Fixed

- Fixed advanced search fields interfering with each other ([1578](https://git.yale.edu/lux-its/lux-web/issues/1578)).
- Fixed content collapsing too soon in results header ([1582](https://git.yale.edu/lux-its/lux-web/issues/1582)).
- Fixed search bar in header when hidden ([1608](https://git.yale.edu/lux-its/lux-web/issues/1608)).
- Fixed label rendering twice in production events ([1573](https://git.yale.edu/lux-its/lux-web/issues/1573)).
- Fixed related lists pagination ([1306](https://git.yale.edu/lux-its/lux-web/issues/1306)).

### Security

## v1.2.0 - 2023-5-30

### Added

- Added Open Graph meta tags so that shared links show as rich objects on various platforms ([1589](https://git.yale.edu/lux-its/lux-web/issues/1589)).
- Added mobile message ([1572](https://git.yale.edu/lux-its/lux-web/issues/1572)).
- Added message to facets on results page if no facets ([1559](https://git.yale.edu/lux-its/lux-web/issues/1559)).
- Added meta tags to show twitter cards ([1589](https://git.yale.edu/lux-its/lux-web/issues/1589)).

### Changed

- Changed the results page facets order ([1530](https://git.yale.edu/lux-its/lux-web/issues/1530)).
- Changed people & groups label in infographics section ([1200](https://git.yale.edu/lux-its/lux-web/issues/1200)).
- Changed the label of Source Object Creation to Creation of Archival Objects ([1609](https://git.yale.edu/lux-its/lux-web/issues/1609)).
- Changed the label of Set Creation to Creation of Archive ([1609](https://git.yale.edu/lux-its/lux-web/issues/1609)).

### Removed

- Removed ApiText inside a loop on person and group page ([1622](https://git.yale.edu/lux-its/lux-web/issues/1622)).
- Removed Expand from the Explore Hierarchy component ([1638](https://git.yale.edu/lux-its/lux-web/issues/1638)).

### Fixed

- Fixed font for list items in CMS content ([1345](https://git.yale.edu/lux-its/lux-web/issues/1345)).
- Fixed advanced searh switching of fields ([1580](https://git.yale.edu/lux-its/lux-web/issues/1580)).
- Fixed help text showing as not configured ([1611](https://git.yale.edu/lux-its/lux-web/issues/1611)).

### Security

## v1.1.0 - 2023-5-22

### Added

- Added used_for data to sets ([1560](https://git.yale.edu/lux-its/lux-web/issues/1560)).
- Added SalesForce link to feedback link ([1470](https://git.yale.edu/lux-its/lux-web/issues/1470)).
- Added input to group when switching to advanced search ([1284](https://git.yale.edu/lux-its/lux-web/issues/1284)).
- Added focus to header search bar ([1381](https://git.yale.edu/lux-its/lux-web/issues/1381)).
- Added IIIF viewer to sets pages ([1558](https://git.yale.edu/lux-its/lux-web/issues/1558)).
- Added Peabody Plan Your Visit link ([1070](https://git.yale.edu/lux-its/lux-web/issues/1070)).

### Changed

- Changed location of copyright statement ([1389](https://git.yale.edu/lux-its/lux-web/issues/1389)).
- Changed rendering of results page based on results array not estimates ([1324](https://git.yale.edu/lux-its/lux-web/issues/1324)).

### Removed

### Fixed

- Fixed grid/list view in results page ([1481](https://git.yale.edu/lux-its/lux-web/issues/1481)).
- Fixed sorting options when selecting ([1564](https://git.yale.edu/lux-its/lux-web/issues/1564)).
- Fixed the header search to prevent closing on error ([1556](https://git.yale.edu/lux-its/lux-web/issues/1556)).
- Fixed the shuffle option to show different results each time ([1561](https://git.yale.edu/lux-its/lux-web/issues/1561)).
- Fixed the header layout in mobile views ([1572](https://git.yale.edu/lux-its/lux-web/issues/1572)).
- Fixed the mobile view What's In LUX? layout ([1572](https://git.yale.edu/lux-its/lux-web/issues/1572)).
- Fixed the mobile view footer layout ([1572](https://git.yale.edu/lux-its/lux-web/issues/1572)).
- Fixed the mobile view for featured collections ([1572](https://git.yale.edu/lux-its/lux-web/issues/1572)).
- Fixed the advanced search to be hidden on screens smaller than 767px ([1572](https://git.yale.edu/lux-its/lux-web/issues/1572)).
- Fixed the CMS content pages on mobile view ([1572](https://git.yale.edu/lux-its/lux-web/issues/1572)).
- Fixed sorting options to match the backend configuration ([1561](https://git.yale.edu/lux-its/lux-web/issues/1561)).

### Security

## v1.0.0 - 2023-5-10

### Added

- Added param to search link to collapse advanced search ([1524](https://git.yale.edu/lux-its/lux-web/issues/1524)).
- Added scope of page to related lists ([1396](https://git.yale.edu/lux-its/lux-web/issues/1396)).

### Changed

- Changed related object and work types to accordions ([1388](https://git.yale.edu/lux-its/lux-web/issues/1388)).
- Changed related locations to be in accordions ([1527](https://git.yale.edu/lux-its/lux-web/issues/1527)).
- Changed estimates to use new MarkLogic API format ([1541](https://git.yale.edu/lux-its/lux-web/issues/1541)).
- Changed search options to not display on advanced search fields that are not top-level Anywhere or Name fields ([1536](https://git.yale.edu/lux-its/lux-web/issues/1536)).
- Changed labels to not change capitalization of 'IIIF Manifest' ([1551](https://git.yale.edu/lux-its/lux-web/issues/1551)).
- Changed Yale footer to link to the university home page ([1554](https://git.yale.edu/lux-its/lux-web/issues/1554)).

### Removed

- Removed share option from Universal Viewer ([1351](https://git.yale.edu/lux-its/lux-web/issues/1351)).
- Removed estimates under advanced search ([1533](https://git.yale.edu/lux-its/lux-web/issues/1533)).
- Removed related accordion if no corresponding data is returned ([1379](https://git.yale.edu/lux-its/lux-web/issues/1379)).

### Fixed

- Fixed tab box shading and hiearchy alignment ([1357](https://git.yale.edu/lux-its/lux-web/issues/1357)).
- Fixed event data rendering and extraction ([1517](https://git.yale.edu/lux-its/lux-web/issues/1517)).
- Fixed rendering errors showing in people page ([1521](https://git.yale.edu/lux-its/lux-web/issues/1521)).
- Made image viewer occupy the full width ([1392](https://git.yale.edu/lux-its/lux-web/issues/1392)).
- Fixed help text rendering when clearing the advanced search ([1531](https://git.yale.edu/lux-its/lux-web/issues/1531)).
- Fixed has digital image facet selection display ([1529](https://git.yale.edu/lux-its/lux-web/issues/1529)).
- Fixed advanced search groups on change ([1525](https://git.yale.edu/lux-its/lux-web/issues/1525)).
- Fixed ApiText references ([1548](https://git.yale.edu/lux-its/lux-web/issues/1548)).
- Fixed ProductionEventParser ([1550](https://git.yale.edu/lux-its/lux-web/issues/1550)).

### Security

## v0.19.0 - 2023-5-2

### Added

- Added campus division to sets ([1387](https://git.yale.edu/lux-its/lux-web/issues/1387)).
- Added advanced search button tooltips ([1322](https://git.yale.edu/lux-its/lux-web/issues/1322)).
- Added loading indicator when data is loading ([1407](https://git.yale.edu/lux-its/lux-web/issues/1407)).
- Added 404 page ([1449](https://git.yale.edu/lux-its/lux-web/issues/1449)).
- Added redirect for index.html ([1499](https://git.yale.edu/lux-its/lux-web/issues/1499)).
- Added help text to gear options on hover ([1453](https://git.yale.edu/lux-its/lux-web/issues/1453)).
- Added aria-label to dropdowns in advanced search ([1226](https://git.yale.edu/lux-its/lux-web/issues/1226)).
- Added error boundary ([1448](https://git.yale.edu/lux-its/lux-web/issues/1448)).

### Changed

- Changed facet checkbox to not render if 404 returned ([1406](https://git.yale.edu/lux-its/lux-web/issues/1406)).
- Changed placeholder text for input values ([1480](https://git.yale.edu/lux-its/lux-web/issues/1480)).
- Changed layout of right panel on entity pages ([1412](https://git.yale.edu/lux-its/lux-web/issues/1412)).
- Changed help text config to read backend config ([1471](https://git.yale.edu/lux-its/lux-web/issues/1471)).
- Changed related lists rendering ([1396](https://git.yale.edu/lux-its/lux-web/issues/1396)).
- Changed facets configuration to match backend ([1494](https://git.yale.edu/lux-its/lux-web/issues/1494)).
- Changed CMS parser so it retrieves featured collection search URL from a new field ([1509](https://git.yale.edu/lux-its/lux-web/issues/1509)).

### Removed

- Removed labelsMapping class ([1220](https://git.yale.edu/lux-its/lux-web/issues/1220)).
- Removed pagination from related lists ([1505](https://git.yale.edu/lux-its/lux-web/issues/1505)).
- Removed release banner from landing page ([1516](https://git.yale.edu/lux-its/lux-web/issues/1516)).
- Removed Bugherd from production environment ([1516](https://git.yale.edu/lux-its/lux-web/issues/1516)).

### Fixed

- Fixed advanced search filter function ([1478](https://git.yale.edu/lux-its/lux-web/issues/1478)).
- Fixed advanced search selected booleans ([1488](https://git.yale.edu/lux-its/lux-web/issues/1488)).
- Fixed rendering of professional activities data ([1360](https://git.yale.edu/lux-its/lux-web/issues/1360)).
- Fixed error handling for facets on results pages ([943](https://git.yale.edu/lux-its/lux-web/issues/943)).
- Fixed duplicate event data on entity pages ([1496](https://git.yale.edu/lux-its/lux-web/issues/1496)).
- Fixed member_of rendering for objects ([1376](https://git.yale.edu/lux-its/lux-web/issues/1376)).
- Fixed encoding URL parameters ([1506](https://git.yale.edu/lux-its/lux-web/issues/1506)).
- Fixed duplicate dates in timeline ([898](https://git.yale.edu/lux-its/lux-web/issues/898)).
- Fixed redirecting old PRD to new ([1499](https://git.yale.edu/lux-its/lux-web/issues/1499)).

### Security

## v0.18.0 - 2023-4-24

### Added

- Added attribution statement to group images ([1441](https://git.yale.edu/lux-its/lux-web/issues/1441)).
- Added types to concepts ([1450](https://git.yale.edu/lux-its/lux-web/issues/1450)).
- Added search criteria to links for related lists data ([1399](https://git.yale.edu/lux-its/lux-web/issues/1399)).
- Added vertical line and collapse to advanced search groups ([1436](https://git.yale.edu/lux-its/lux-web/issues/1436)).
- Added sticky functionality to advanced search help text ([1437](https://git.yale.edu/lux-its/lux-web/issues/1437)).

### Changed

- Changed basic advanced search styling ([1435](https://git.yale.edu/lux-its/lux-web/issues/1435)).
- Changed advanced search fields carries and carried by ([1377](https://git.yale.edu/lux-its/lux-web/issues/1377)).
- Changed default comparator value ([1377](https://git.yale.edu/lux-its/lux-web/issues/1377)).
- Changed Exact gear option to send \_complete in the request to ML ([1361](https://git.yale.edu/lux-its/lux-web/issues/1361)).
- Changed advanced search to remember which tab was searched on ([1422](https://git.yale.edu/lux-its/lux-web/issues/1422)).
- Changed gear options to use advanced search config ([1467](https://git.yale.edu/lux-its/lux-web/issues/1467)).

### Removed

- Removed Whitespace Sensitive from gear options ([1354](https://git.yale.edu/lux-its/lux-web/issues/1354)).

### Fixed

- Fixed hiding Has Digital Image facet when there isn't a 'Yes' option. ([1438](https://git.yale.edu/lux-its/lux-web/issues/1438)).
- Fixed sets page member of label ([1380](https://git.yale.edu/lux-its/lux-web/issues/1380)).
- Fixed type label for snippets ([1380](https://git.yale.edu/lux-its/lux-web/issues/1380)).
- Fixed getClassifiedAs to filter undefined values ([1446](https://git.yale.edu/lux-its/lux-web/issues/1446)).
- Fixed same estimates showing up for all tabs ([1462](https://git.yale.edu/lux-its/lux-web/issues/1462)).
- Fixed advanced search config query ([1464](https://git.yale.edu/lux-its/lux-web/issues/1464)).

### Security

## v0.17.0 - 2023-4-17

### Added

- Added new line button to all advanced search options ([1284](https://git.yale.edu/lux-its/lux-web/issues/1284)).
- Added Boost option to advanced search gear options ([1314](https://git.yale.edu/lux-its/lux-web/issues/1314)).
- Added official help text to config ([1216](https://git.yale.edu/lux-its/lux-web/issues/1216)).
- Added unit identifiers to results snippets ([1343](https://git.yale.edu/lux-its/lux-web/issues/1343)).
- Added imprints to works snippets ([1343](https://git.yale.edu/lux-its/lux-web/issues/1343)).
- Added new fields to advanced search ([1430](https://git.yale.edu/lux-its/lux-web/issues/1430)).
- Added access and reuse tooltips ([1298](https://git.yale.edu/lux-its/lux-web/issues/1298)).

### Changed

- Changed label Supertypes to Types ([1183](https://git.yale.edu/lux-its/lux-web/issues/1183)).
- Changed advanced search text formatting to allow double quotes ([1221](https://git.yale.edu/lux-its/lux-web/issues/1221)).
- Changed URL parameters to be shorter ([1370](https://git.yale.edu/lux-its/lux-web/issues/1370)).
- Changed the display for carries and carried by ([1341](https://git.yale.edu/lux-its/lux-web/issues/1341)).
- Changed person page labels to all be capitalized ([1391](https://git.yale.edu/lux-its/lux-web/issues/1391)).
- Changed DateItemList query to be greater than or equal to ([1394](https://git.yale.edu/lux-its/lux-web/issues/1394)).
- Changed the HAL links param from q to {tab}Aq ([1302](https://git.yale.edu/lux-its/lux-web/issues/1302)).
- Changed Unit label to Campus Division ([1192](https://git.yale.edu/lux-its/lux-web/issues/1192)).
- Changed objects snippet data ([1343](https://git.yale.edu/lux-its/lux-web/issues/1343)).
- Changed the display for carries and carried by ([1341](https://git.yale.edu/lux-its/lux-web/issues/1341)).
- Changed person page labels to all be capitalized ([1391](https://git.yale.edu/lux-its/lux-web/issues/1391)).
- Changed DateItemList query to be greater than or equal to ([1394](https://git.yale.edu/lux-its/lux-web/issues/1394)).

### Removed

- Removed relationship tab from entity pages and moved citations ([1193](https://git.yale.edu/lux-its/lux-web/issues/1193)).
- Removed "unable to retrieve info" message in PROD ([1317](https://git.yale.edu/lux-its/lux-web/issues/1317)).
- Removed visualization code by commenting it out as a temporary solution ([1426](https://git.yale.edu/lux-its/lux-web/issues/1426)).

### Fixed

- Fixed spacing overlooked in the issue ([1249](https://git.yale.edu/lux-its/lux-web/issues/1249)).
- Fixed "Concepts Influenced" search link ([1365](https://git.yale.edu/lux-its/lux-web/issues/1365)).
- Fixed heading size issue ([1355](https://git.yale.edu/lux-its/lux-web/issues/1355)).
- Fixed column layout for accordions ([976](https://git.yale.edu/lux-its/lux-web/issues/976)).
- Fixed tabs styling in entity pages ([997](https://git.yale.edu/lux-its/lux-web/issues/997)).
- Fixed right panel spacing and layout ([1319](https://git.yale.edu/lux-its/lux-web/issues/1319)).
- Fixed facet checkbox and text alignment ([1272](https://git.yale.edu/lux-its/lux-web/issues/1272)).
- Fixed citations spacing issues ([1391](https://git.yale.edu/lux-its/lux-web/issues/1391)).
- Fixed PersonParser error handling ([1375](https://git.yale.edu/lux-its/lux-web/issues/1375)).
- Fixed label issues ([1380](https://git.yale.edu/lux-its/lux-web/issues/1380)).
- Fixed object page styling ([1358](https://git.yale.edu/lux-its/lux-web/issues/1358)).
- Fixed layout of advanced search button on landing page ([1391](https://git.yale.edu/lux-its/lux-web/issues/1391)).
- Fixed ApiText return value ([1415](https://git.yale.edu/lux-its/lux-web/issues/1415)).
- Fixed getWorks function to filter undefined values ([1417](https://git.yale.edu/lux-its/lux-web/issues/1417)).
- Fixed rendering of about and represents properties ([1419](https://git.yale.edu/lux-its/lux-web/issues/1419)).
- Fixed encountered at and encountered by facets ([1414](https://git.yale.edu/lux-its/lux-web/issues/1414)).
- Fixed about search terms for works ([1423](https://git.yale.edu/lux-its/lux-web/issues/1423)).
- Fixed carries and carried by layout ([1341](https://git.yale.edu/lux-its/lux-web/issues/1341)).
- Fixed results header layout ([1243](https://git.yale.edu/lux-its/lux-web/issues/1243)).
- Fixed layout of landing & CMS content pages ([1409](https://git.yale.edu/lux-its/lux-web/issues/1409)).
- Fixed ellipsis after agents lists ([1343](https://git.yale.edu/lux-its/lux-web/issues/1343)).
- Fixed right panel spacing and layout ([1319](https://git.yale.edu/lux-its/lux-web/issues/1319)).
- Fixed facet checkbox and text alignment ([1272](https://git.yale.edu/lux-its/lux-web/issues/1272)).
- Fixed citations spacing issues ([1391](https://git.yale.edu/lux-its/lux-web/issues/1391)).
- Fixed PersonParser error handling ([1375](https://git.yale.edu/lux-its/lux-web/issues/1375)).
- Fixed label issues ([1380](https://git.yale.edu/lux-its/lux-web/issues/1380)).
- Fixed object page styling ([1358](https://git.yale.edu/lux-its/lux-web/issues/1358)).

### Security

## v0.16.0 - 2023-4-3

### Added

- Added advanced search help text ([1216](https://git.yale.edu/lux-its/lux-web/issues/1216)).
- Added created_by info to set pages ([1206](https://git.yale.edu/lux-its/lux-web/issues/1206)).
- Added support for \_content_html JSON property ([1273](https://git.yale.edu/lux-its/lux-web/issues/1273)).
- Added advanced search help text on hover of dropdown option ([1216](https://git.yale.edu/lux-its/lux-web/issues/1216)).
- Added advanced search text input formatting ([1221](https://git.yale.edu/lux-its/lux-web/issues/1221)).
- Added alt-text to entity icons ([1274](https://git.yale.edu/lux-its/lux-web/issues/1274)).
- Added "How do I see it" links to objects ([970](https://git.yale.edu/lux-its/lux-web/issues/970)).
- Added advanced search state management on results page ([1165](https://git.yale.edu/lux-its/lux-web/issues/1165)).
- Added advanced search collapsed content ([1214](https://git.yale.edu/lux-its/lux-web/issues/1214)).
- Added advanced search estimates as user types input ([1211](https://git.yale.edu/lux-its/lux-web/issues/1211)).
- Added profile=results when getting an item on results page ([1301](https://git.yale.edu/lux-its/lux-web/issues/1301)).
- Added "represents" to subjects ([1151](https://git.yale.edu/lux-its/lux-web/issues/1151)).
- Added support for search gear options ([1210](https://git.yale.edu/lux-its/lux-web/issues/1210)).
- Added encounter date as a sorting options for objects ([1297](https://git.yale.edu/lux-its/lux-web/issues/1297)).
- Added Has Digital Image facet to all results tabs ([1263](https://git.yale.edu/lux-its/lux-web/issues/1263)).
- Added Encounter Date facet to object tab ([1299](https://git.yale.edu/lux-its/lux-web/issues/1299)).
- Added Encounter Date Timelines to Agent, Concept, and Set Pages ([1300](https://git.yale.edu/lux-its/lux-web/issues/1300)).
- Added functionality for getting advanced search config from the backend ([1220](https://git.yale.edu/lux-its/lux-web/issues/1220)).

### Changed

- For facets, reverted Show All to Show More ([1192](https://git.yale.edu/lux-its/lux-web/issues/1191)).
- Changed semantic related lists rendering ([1260](https://git.yale.edu/lux-its/lux-web/issues/1260)).
- Changed grid view styling ([1248](https://git.yale.edu/lux-its/lux-web/issues/1248)).
- Changed the way labels are extracted for names/titles ([1334](https://git.yale.edu/lux-its/lux-web/issues/1334)).

### Removed

- Removed associated with from advanced search options ([1292](https://git.yale.edu/lux-its/lux-web/issues/1292)).
- Removed instances of "first" as a label ([1207](https://git.yale.edu/lux-its/lux-web/issues/1207)).
- Removed preferred terms from repeating in the about section ([1203](https://git.yale.edu/lux-its/lux-web/issues/1203)).

### Fixed

- Fixed sorting labels on people and groups results tab ([1283](https://git.yale.edu/lux-its/lux-web/issues/1283)).
- Set alt text for hero image ([1182](https://git.yale.edu/lux-its/lux-web/issues/1182)).
- Fixed negative dates rendering ([1290](https://git.yale.edu/lux-its/lux-web/issues/1290)).
- Fixed results page error handling ([948](https://git.yale.edu/lux-its/lux-web/issues/948)).
- Fixed missing production event data ([1323](https://git.yale.edu/lux-its/lux-web/issues/1323)).
- Fixed vertical spacing for links([1249](https://git.yale.edu/lux-its/lux-web/issues/1249)).
- Fixed CMS FAQ parsing bug and added FAQ groups ([1157](https://git.yale.edu/lux-its/lux-web/issues/1157),
  [1331](https://git.yale.edu/lux-its/lux-web/issues/1331)).
- Fixed dates extraction to check for null on people/group pages ([1290](https://git.yale.edu/lux-its/lux-web/issues/1290)).

### Security

## v0.15.0 - 2023-3-20

### Added

- Added advanced search remove row functionality and button ([1224](https://git.yale.edu/lux-its/lux-web/issues/1224)).
- Added functionality to populate advanced search with simple search query ([1219](https://git.yale.edu/lux-its/lux-web/issues/1219)).
- Added search toggle/switch feature ([1218](https://git.yale.edu/lux-its/lux-web/issues/1218)).
- Added results page state management ([1165](https://git.yale.edu/lux-its/lux-web/issues/1165)).
- Added advanced serach encountered search terms ([1271](https://git.yale.edu/lux-its/lux-web/issues/1271)).
- Added advanced search boolean values ([1223](https://git.yale.edu/lux-its/lux-web/issues/1223)).
- Added "influenced by" and "referred to by" to production event ([975](https://git.yale.edu/lux-its/lux-web/issues/975),
  [1150](https://git.yale.edu/lux-its/lux-web/issues/1150)).
- Added member of data to objects ([1376](https://git.yale.edu/lux-its/lux-web/issues/1376)).

### Changed

- Changed advanced search comparators labels ([1252](https://git.yale.edu/lux-its/lux-web/issues/1252)).
- Changed sorting layout on the results page ([1254](https://git.yale.edu/lux-its/lux-web/issues/1254)).
- Changed Show More to Show All ([1191](https://git.yale.edu/lux-its/lux-web/issues/1191)).

### Removed

- Removed old advanced search code ([1267](https://git.yale.edu/lux-its/lux-web/issues/1267)).
- Removed errant debugging labels ([1265](https://git.yale.edu/lux-its/lux-web/issues/1265)).

### Fixed

- Fixed back functionality to landing page ([1246](https://git.yale.edu/lux-its/lux-web/issues/1246)).
- Fixed subject search term in advanced search ([1275](https://git.yale.edu/lux-its/lux-web/issues/1275)).
- Fixed HAL link bug caused by state management changes ([1280](https://git.yale.edu/lux-its/lux-web/issues/1280)).

### Security

## v0.14.0 - 2023-3-6

### Added

- Added search button to simple search bar ([1132](https://git.yale.edu/lux-its/lux-web/issues/1132)).
- Added slice for storing frontend simple search input ([1134](https://git.yale.edu/lux-its/lux-web/issues/1134)).
- Added advanced search dropdown options to landing page ([1137](https://git.yale.edu/lux-its/lux-web/issues/1137)).
- Added advanced search aq param ([1139](https://git.yale.edu/lux-its/lux-web/issues/1139)).
- Re-enabled feedback form ([1158](https://git.yale.edu/lux-its/lux-web/issues/1158)).
- Added sorting to the results page ([1167](https://git.yale.edu/lux-its/lux-web/issues/1167)).
- Added translation from simple to advanced search ([1135](https://git.yale.edu/lux-its/lux-web/issues/1135)).
- Added advanced search container with title ([1172](https://git.yale.edu/lux-its/lux-web/issues/1172)).
- Added exhibitions to object page ([384](https://git.yale.edu/lux-its/lux-web/issues/384)).
- Added objects display to departments' group pages ([1149](https://git.yale.edu/lux-its/lux-web/issues/1149)).
- Added advanced search multiple/single field select row ([1174](https://git.yale.edu/lux-its/lux-web/issues/1174)).
- Added advanced search input row ([1175](https://git.yale.edu/lux-its/lux-web/issues/1175)).
- Added advanced search multiple field selection functionality ([1225](https://git.yale.edu/lux-its/lux-web/issues/1225)).
- Added advanced search relationship selection functionality ([1213](https://git.yale.edu/lux-its/lux-web/issues/1213)).
- Added advanced search reset button ([1227](https://git.yale.edu/lux-its/lux-web/issues/1227)).
- Added advanced search new line button ([1215](https://git.yale.edu/lux-its/lux-web/issues/1215)).
- Added advanced search range input ([1222](https://git.yale.edu/lux-its/lux-web/issues/1222)).
- Added advanced search submit functionality ([1209](https://git.yale.edu/lux-its/lux-web/issues/1209)).
- Added advanced search state management from aq param in URL ([1209](https://git.yale.edu/lux-its/lux-web/issues/1209)).

### Changed

- Changed facet search term from responsibleDepartments to responsibleCollections ([1143](https://git.yale.edu/lux-its/lux-web/issues/1143)).
- "How do I see it" section now includes additional entries ([970](https://git.yale.edu/lux-its/lux-web/issues/970)).

### Removed

- Removed release notes ([960](https://git.yale.edu/lux-its/lux-web/issues/960)).

### Fixed

- Fixed flickering in results page ([1155](https://git.yale.edu/lux-its/lux-web/issues/1155)).
- Fixed empty agents data from displaying ([1148](https://git.yale.edu/lux-its/lux-web/issues/1148)).
- Fixed blank screen when switching results tabs ([1139](https://git.yale.edu/lux-its/lux-web/issues/1139)).
- Fixed overlapping text in agents list ([1105](https://git.yale.edu/lux-its/lux-web/issues/1105)).
- Fixed tab from changing when searching from other tabs ([1166](https://git.yale.edu/lux-its/lux-web/issues/1166)).
- Fixed aria-label for facet removal button ([1145](https://git.yale.edu/lux-its/lux-web/issues/1145)).
- Fixed Available Online facet showing when nothing is available online ([1152](https://git.yale.edu/lux-its/lux-web/issues/1152)).
- Fixed landing page text overlap ([1184](https://git.yale.edu/lux-its/lux-web/issues/1184)).
- Fixed date facet comparators ([1202](https://git.yale.edu/lux-its/lux-web/issues/1202)).

### Security

## v0.13.0 - 2023-2-20

### Added

- Added link to entity on results image ([918](https://git.yale.edu/lux-its/lux-web/issues/918)).

### Changed

- Changed linguistic object production event label to creation ([492](https://git.yale.edu/lux-its/lux-web/issues/492)).
- Changed item type facet to work type on work results ([892](https://git.yale.edu/lux-its/lux-web/issues/892)).
- Changed label for People with Gender on concept page ([901](https://git.yale.edu/lux-its/lux-web/issues/901)).

### Removed

- Removed instances of the word agent in the frontend that is visible to the user ([901](https://git.yale.edu/lux-its/lux-web/issues/901)).

### Fixed

- Fixed IIIF viewer not showing for digital objects ([1117](https://git.yale.edu/lux-its/lux-web/issues/1117)).
- Fixed "search all" link crashing from place/depicts ([1122](https://git.yale.edu/lux-its/lux-web/issues/1122)).
- Fixed padding around original works titles ([888](https://git.yale.edu/lux-its/lux-web/issues/888)).

### Security

## v0.12.9 - 2023-2-10

### Added

- Added icon next to external links in CMS contents and made them to open in a new tab ([1061](https://git.yale.edu/lux-its/lux-web/issues/1061)).
- Added support for new 'Where at Yale' facets - Campus Division and Collection - ([1088](https://git.yale.edu/lux-its/lux-web/issues/1088)).
- Added exclude and optional checkboxes to advanced search rows ([1086](https://git.yale.edu/lux-its/lux-web/issues/1086)).
- Added unit data HAL link ([1070](https://git.yale.edu/lux-its/lux-web/issues/1070)).
- Added "is online" facet ([1079](https://git.yale.edu/lux-its/lux-web/issues/1079)).

### Changed

- Changed advanced search addition of groups ([1038](https://git.yale.edu/lux-its/lux-web/issues/1038)).
- Changed advanced search to be more simple ([1086](https://git.yale.edu/lux-its/lux-web/issues/1086)).
- Changed advanced search any label to be associated with ([1104](https://git.yale.edu/lux-its/lux-web/issues/1104)).
- Changed advanced search labels order and names ([1112](https://git.yale.edu/lux-its/lux-web/issues/1112)).

### Removed

- Removed Add Value button from text input ([1086](https://git.yale.edu/lux-its/lux-web/issues/1086)).
- Removed fields that only accept ids in advanced search config ([1100](https://git.yale.edu/lux-its/lux-web/issues/1100)).

### Fixed

- Fixed crash on free text search ([1034](https://git.yale.edu/lux-its/lux-web/issues/1034)).
- Fixed errors with search and facets ([1055](https://git.yale.edu/lux-its/lux-web/issues/1055)).
- Fixed HAL link related bugs ([1047](https://git.yale.edu/lux-its/lux-web/issues/1047),
  [1048](https://git.yale.edu/lux-its/lux-web/issues/1048),
  [1049](https://git.yale.edu/lux-its/lux-web/issues/1049),
  [1050](https://git.yale.edu/lux-its/lux-web/issues/1050),
  [1051](https://git.yale.edu/lux-its/lux-web/issues/1051),
  [1054](https://git.yale.edu/lux-its/lux-web/issues/1054),
  [1057](https://git.yale.edu/lux-its/lux-web/issues/1057),
  [1058](https://git.yale.edu/lux-its/lux-web/issues/1058),
  [1059](https://git.yale.edu/lux-its/lux-web/issues/1059)).
- Fixed IIIF manifest extraction ([1062](https://git.yale.edu/lux-its/lux-web/issues/1062)).
- Fixed advanced search dropdowns currently selected field ([1066](https://git.yale.edu/lux-its/lux-web/issues/1066)).
- Fixed advanced search config to match backend ([1072](https://git.yale.edu/lux-its/lux-web/issues/1072)).
- Fixed timeline links ([1075](https://git.yale.edu/lux-its/lux-web/issues/1075)).
- Fixed advanced search addition of text values ([1073](https://git.yale.edu/lux-its/lux-web/issues/1073)).
- Fixed advanced search NOT groups ([1074](https://git.yale.edu/lux-its/lux-web/issues/1074)).
- Fixed query for "carried by" ([1084](https://git.yale.edu/lux-its/lux-web/issues/1084)).
- Fixed white screen for search from What We Have ([1087](https://git.yale.edu/lux-its/lux-web/issues/1087)).
- Fixed facets fail when criteria is removed From Advanced Search ([1096](https://git.yale.edu/lux-its/lux-web/issues/1096)).
- Fixed simplified advanced search row layout ([1097](https://git.yale.edu/lux-its/lux-web/issues/1097)).
- Fixed language layout on linguistic page ([1104](https://git.yale.edu/lux-its/lux-web/issues/1104)).
- Fixed Where at Yale Facets and HAL Link ([1102](https://git.yale.edu/lux-its/lux-web/issues/1102)).
- Fixed facet removal error ([1079](https://git.yale.edu/lux-its/lux-web/issues/1079)).
- Fixed event date input type ([1114](https://git.yale.edu/lux-its/lux-web/issues/1114)).
- Made the searchbox not show query if it is a JSON, as a temporary fix ([1069](https://git.yale.edu/lux-its/lux-web/issues/1069)).

### Security

## v0.11.0 - 2023-1-30

### Added

### Changed

### Removed

### Fixed

- Fixed advanced search add groups functionality ([1038](https://git.yale.edu/lux-its/lux-web/issues/1038)).

### Security

## v0.10.0 - 2023-1-25

### Added

- Added advanced search reset button ([883](https://git.yale.edu/lux-its/lux-web/issues/883)).
- Added advanced search dimensions options ([1041](https://git.yale.edu/lux-its/lux-web/issues/1041)).

### Changed

### Removed

### Fixed

### Security

## v0.9.0 - 2023-1-23

### Added

- Added advanced search ([251](https://git.yale.edu/lux-its/lux-web/issues/251)).
- Added advanced search entity type selection dropdown and config ([880](https://git.yale.edu/lux-its/lux-web/issues/880)).
- Added advanced search new line functionality ([881](https://git.yale.edu/lux-its/lux-web/issues/881)).
- Added advanced search date input ([887](https://git.yale.edu/lux-its/lux-web/issues/887)).
- Added advanced search sample queries ([923](https://git.yale.edu/lux-its/lux-web/issues/923)).
- Added addSelectedField reducer ([988](https://git.yale.edu/lux-its/lux-web/issues/988)).
- Added unique identifiers to advanced search components ([987](https://git.yale.edu/lux-its/lux-web/issues/987)).
- Added advanced search ([251](https://git.yale.edu/lux-its/lux-web/issues/251)).
- Added advanced search entity type selection dropdown and config ([880](https://git.yale.edu/lux-its/lux-web/issues/880)).
- Added advanced search new line functionality ([881](https://git.yale.edu/lux-its/lux-web/issues/881)).
- Added advanced search date input ([887](https://git.yale.edu/lux-its/lux-web/issues/887)).
- Added advanced search sample queries ([923](https://git.yale.edu/lux-its/lux-web/issues/923)).
- Added unique identifiers to advanced search components ([987](https://git.yale.edu/lux-its/lux-web/issues/987)).
- Added addTextField reducer ([992](https://git.yale.edu/lux-its/lux-web/issues/992)).
- Added remove reducer and remove button functionality ([994](https://git.yale.edu/lux-its/lux-web/issues/994)).
- Added advanced search submit functionality ([1023](https://git.yale.edu/lux-its/lux-web/issues/1023)).
- Added buttons for image attribution statement ([959](https://git.yale.edu/lux-its/lux-web/issues/959)).
- Added advanced search add new line functionality ([1026](https://git.yale.edu/lux-its/lux-web/issues/1026)).
- Added addDateInput reducer ([993](https://git.yale.edu/lux-its/lux-web/issues/993)).

### Changed

### Removed

### Fixed

- Fixed HAL links errors ([1027](https://git.yale.edu/lux-its/lux-web/issues/1027)).
- Fixed facets to work with JSON ([1029](https://git.yale.edu/lux-its/lux-web/issues/1029)).
- Fixed Explore Hierarchy widget ([1025](https://git.yale.edu/lux-its/lux-web/issues/1025)).

### Security

## v0.8.0 - 2023-1-17

### Added

### Changed

### Removed

### Fixed

- Fixed negative dates to be editable ([1011](https://git.yale.edu/lux-its/lux-web/issues/1011)).
- Fixed minimum date does not reset when clearing facet selection ([1015](https://git.yale.edu/lux-its/lux-web/issues/1015))

### Security

## v0.7.0 - 2023-1-11

### Added

- Added disclaimer to contributing records ([582](https://git.yale.edu/lux-its/lux-web/issues/582)).
- Added support for HAL links ([1005](https://git.yale.edu/lux-its/lux-web/issues/1005)).
- Added advanced search store ([885](https://git.yale.edu/lux-its/lux-web/issues/885)).

### Changed

- Changed advanced search input based on field selection ([882](https://git.yale.edu/lux-its/lux-web/issues/882)).
- Changed advanced search fields with inverse options ([936](https://git.yale.edu/lux-its/lux-web/issues/936)).
- Changed advanced search input based on field selection ([882](https://git.yale.edu/lux-its/lux-web/issues/882)).
- Changed advanced search fields with inverse options ([936](https://git.yale.edu/lux-its/lux-web/issues/936)).
- Open content panel of IIIF viewer by default for multiple images ([1000](https://git.yale.edu/lux-its/lux-web/issues/1000)).
- Changed the advanced search after the demo ([958](https://git.yale.edu/lux-its/lux-web/issues/958)).
- Changed the advanced search config ([957](https://git.yale.edu/lux-its/lux-web/issues/957)).
- Changed the advanced search form to render a list instead of rows ([963](https://git.yale.edu/lux-its/lux-web/issues/963)).

### Removed

- Removed advanced search example queries ([947](https://git.yale.edu/lux-its/lux-web/issues/947)).

- Removed advanced search example queries ([947](https://git.yale.edu/lux-its/lux-web/issues/947)).

### Fixed

- Fixed new line button issues ([881](https://git.yale.edu/lux-its/lux-web/issues/881)).

### Security

## v0.6.0 - 2022-12-12

### Added

- Added birth place and death place facets for person results ([945](https://git.yale.edu/lux-its/lux-web/issues/945)).
- Added SiteImprove event tracking ([816](https://git.yale.edu/lux-its/lux-web/issues/816)).
- Added land acknowledgement under About LUX ([963](https://git.yale.edu/lux-its/lux-web/issues/963)).
- Added parent entity for chapters and titles ([974](https://git.yale.edu/lux-its/lux-web/issues/974)).
- Added description text to results pages ([915](https://git.yale.edu/lux-its/lux-web/issues/915)).

### Changed

- Changed calls to the dimension data constant to dimensionStatement ([951](https://git.yale.edu/lux-its/lux-web/issues/951)).
- Changed the order of Where at Yale and How Do I See It on objects and works ([972](https://git.yale.edu/lux-its/lux-web/issues/972)).

### Removed

- Removed h1 tag from site title to make sure there is only one h1 per page ([913](https://git.yale.edu/lux-its/lux-web/issues/913)).

### Fixed

- Fixed teal color to be darker for accessibility ([908](https://git.yale.edu/lux-its/lux-web/issues/908)).
- Made outline for hero image show only on focus, not on hover ([900](https://git.yale.edu/lux-its/lux-web/issues/900)).
- Fixed teal color to be darker for accessibility ([967](https://git.yale.edu/lux-its/lux-web/issues/967)).

### Security

## v0.5.0 - 2022-11-28

### Added

- Added View JSON link to sets and collections ([931](https://git.yale.edu/lux-its/lux-web/issues/931)).
- Added icons to related objects/works where no image is available ([930](https://git.yale.edu/lux-its/lux-web/issues/930)).
- Added related objects to events that are exhibitions ([932](https://git.yale.edu/lux-its/lux-web/issues/932)).
- Added ExpandableList around carried_by list ([927](https://git.yale.edu/lux-its/lux-web/issues/927)).

### Changed

- Changed entity header component to be reusable across all entity pages ([928](https://git.yale.edu/lux-its/lux-web/issues/928)).

### Removed

### Fixed

- Fixed issues regarding scrolling when changing pages ([889](https://git.yale.edu/lux-its/lux-web/issues/889)).
- Fixed produced_by extraction function ([940](https://git.yale.edu/lux-its/lux-web/issues/940)).
- Fixed feature collections view in landing page ([907](https://git.yale.edu/lux-its/lux-web/issues/907), [935](https://git.yale.edu/lux-its/lux-web/issues/935)).
- Fixed Plan Your Visit Link by using Regex Instead of Environment's Base URL Prefix ([794](https://git.yale.edu/lux-its/lux-web/issues/794))

### Security

## v0.4.7 - 2022-11-14

### Added

- Added changing page titles based on route ([871](https://git.yale.edu/lux-its/lux-web/issues/871)).
- Added icon to indicate an external link ([874](https://git.yale.edu/lux-its/lux-web/issues/874)).
- Added click-to-zoom to IIIF viewer ([899](https://git.yale.edu/lux-its/lux-web/issues/899)).

### Changed

- Changed the layout of labels and data in right panel on entity pages ([878](https://git.yale.edu/lux-its/lux-web/issues/878)).
- Changed results tabs headers for objects and works ([902](https://git.yale.edu/lux-its/lux-web/issues/902)).
- Changed the layout of events agents ([877](https://git.yale.edu/lux-its/lux-web/issues/877)).
- Made the hero image a link ([900](https://git.yale.edu/lux-its/lux-web/issues/900)).

### Removed

- Removed Contact link and Give Feedback link ([873](https://git.yale.edu/lux-its/lux-web/issues/873)).

### Fixed

- Fixed styling issues ([869](https://git.yale.edu/lux-its/lux-web/issues/869)).
- Fixed capitalization ([894](https://git.yale.edu/lux-its/lux-web/issues/894)).
- Fixed accessibility issue with h1 tag ([913](https://git.yale.edu/lux-its/lux-web/issues/913)).

### Security

## v0.4.2 Beta Release - 2022-10-20

### Added

- Added libraries for development ([PR-1](https://git.yale.edu/lux-its/lux-web/pull/1)).
- Added item page header ([PR-5](https://git.yale.edu/lux-its/lux-web/pull/5)).
- Added item section for content display ([PR-6](https://git.yale.edu/lux-its/lux-web/pull/6)).
- Added landing page feature ([PR-9](https://git.yale.edu/lux-its/lux-web/pull/9)).
- Added search container ([PR-10](https://git.yale.edu/lux-its/lux-web/pull/10)).
- Added shared properties types ([PR-16](https://git.yale.edu/lux-its/lux-web/pull/16)).
- Added digital object interface ([PR-17](https://git.yale.edu/lux-its/lux-web/pull/17)).
- Added physical object interface ([PR-18](https://git.yale.edu/lux-its/lux-web/pull/18)).
- Added textual work interface ([PR-19](https://git.yale.edu/lux-its/lux-web/pull/19)).
- Added visual work interface ([PR-20](https://git.yale.edu/lux-its/lux-web/pull/20)).
- Added event interface ([PR-21](https://git.yale.edu/lux-its/lux-web/pull/21)).
- Added set interface ([PR-22](https://git.yale.edu/lux-its/lux-web/pull/22)).
- Added group interface ([PR-24](https://git.yale.edu/lux-its/lux-web/pull/24)).
- Added person interface ([PR-25](https://git.yale.edu/lux-its/lux-web/pull/25)).
- Added place interface ([PR-26](https://git.yale.edu/lux-its/lux-web/pull/26)).
- Added provenance activity interface ([PR-27](https://git.yale.edu/lux-its/lux-web/pull/27)).
- Added redux api ([33](https://git.yale.edu/lux-its/lux-web/issues/33)).
- Added basic results page ([39](https://git.yale.edu/lux-its/lux-web/issues/39)).
- Added routing to item page from results page ([42](https://git.yale.edu/lux-its/lux-web/issues/42)).
- Added tabs to item page ([48](https://git.yale.edu/lux-its/lux-web/issues/48)).
- Added TextValue component ([54](https://git.yale.edu/lux-its/lux-web/issues/54)).
- Added ExternalLink component ([57](https://git.yale.edu/lux-its/lux-web/issues/57)).
- Added InLink component ([58](https://git.yale.edu/lux-its/lux-web/issues/58)).
- Added TextNote component ([55](https://git.yale.edu/lux-its/lux-web/issues/55)).
- Added Timeline container component ([63](https://git.yale.edu/lux-its/lux-web/issues/63)).
- Added Image component ([59](https://git.yale.edu/lux-its/lux-web/issues/59)).
- Added Tabs component for related objects ([96](https://git.yale.edu/lux-its/lux-web/issues/96)).
- Added Bio section grouping ([83](https://git.yale.edu/lux-its/lux-web/issues/83)).
- Added Expandible list component ([87](https://git.yale.edu/lux-its/lux-web/issues/87)).
- Added Biography data extraction helper functions ([100](https://git.yale.edu/lux-its/lux-web/issues/100)).
- Added collapsible container ([108](https://git.yale.edu/lux-its/lux-web/issues/108)).
- Added relationship view component ([107](https://git.yale.edu/lux-its/lux-web/issues/107)).
- Added Images section grouping ([85](https://git.yale.edu/lux-its/lux-web/issues/85)).
- Added Images extraction helper functions ([104](https://git.yale.edu/lux-its/lux-web/issues/104)).
- Added SearchLink component ([111](https://git.yale.edu/lux-its/lux-web/issues/111)).
- Added objects by grouping ([90](https://git.yale.edu/lux-its/lux-web/issues/90)).
- Added related locations container ([132](https://git.yale.edu/lux-its/lux-web/issues/132)).
- Added treemap container ([133](https://git.yale.edu/lux-its/lux-web/issues/133)).
- Added where at yale container ([134](https://git.yale.edu/lux-its/lux-web/issues/134)).
- Added person page ([135](https://git.yale.edu/lux-its/lux-web/issues/135)).
- Added images components to person page ([141](https://git.yale.edu/lux-its/lux-web/issues/141)).
- Added Biography component to person page ([142](https://git.yale.edu/lux-its/lux-web/issues/142)).
- Added related objects component to person page ([143](https://git.yale.edu/lux-its/lux-web/issues/143)).
- Added related agents component to person page ([144](https://git.yale.edu/lux-its/lux-web/issues/144)).
- Added related subjects component to person page ([145](https://git.yale.edu/lux-its/lux-web/issues/145)).
- Added related events component to person page ([146](https://git.yale.edu/lux-its/lux-web/issues/146)).
- Added related genres component to person page ([147](https://git.yale.edu/lux-its/lux-web/issues/147)).
- Added person results tab ([169](https://git.yale.edu/lux-its/lux-web/issues/169)).
- Added results list ([174](https://git.yale.edu/lux-its/lux-web/issues/174)).
- Added results container ([165](https://git.yale.edu/lux-its/lux-web/issues/165)).
- Added person results snippet ([178](https://git.yale.edu/lux-its/lux-web/issues/178)).
- Added facets container ([168](https://git.yale.edu/lux-its/lux-web/issues/168)).
- Added results header ([167](https://git.yale.edu/lux-its/lux-web/issues/167)).
- Added tabs to results page ([185](https://git.yale.edu/lux-its/lux-web/issues/185)).
- Added person results integration test ([188](https://git.yale.edu/lux-its/lux-web/issues/188)).
- Added physical objects data extraction functions ([189](https://git.yale.edu/lux-its/lux-web/issues/189)).
- Added object title extraction function ([190](https://git.yale.edu/lux-its/lux-web/issues/190)).
- Added object part of extraction function ([191](https://git.yale.edu/lux-its/lux-web/issues/191)).
- Added object materials extraction function ([194](https://git.yale.edu/lux-its/lux-web/issues/194)).
- Added object item type extraction function ([192](https://git.yale.edu/lux-its/lux-web/issues/192)).
- Added object production event extraction function ([195](https://git.yale.edu/lux-its/lux-web/issues/195)).
- Added config ids for physical objects ([207](https://git.yale.edu/lux-its/lux-web/issues/207)).
- Added identifiers extraction function ([211](https://git.yale.edu/lux-its/lux-web/issues/211)).
- Added referred_to_by extraction function ([209](https://git.yale.edu/lux-its/lux-web/issues/209)).
- Added get reference id extraction function ([214](https://git.yale.edu/lux-its/lux-web/issues/214)).
- Added physical objects page ([217](https://git.yale.edu/lux-its/lux-web/issues/217)).
- Added text value components physical objects page ([218](https://git.yale.edu/lux-its/lux-web/issues/218)).
- Added record link components physical objects page ([219](https://git.yale.edu/lux-its/lux-web/issues/219)).
- Added Where at Yale panel to physical objects page ([221](https://git.yale.edu/lux-its/lux-web/issues/221)).
- Added notes/statements to physical objects page ([220](https://git.yale.edu/lux-its/lux-web/issues/220)).
- Added header to physical objects page ([229](https://git.yale.edu/lux-its/lux-web/issues/229)).
- Added external links to physical objects page ([228](https://git.yale.edu/lux-its/lux-web/issues/228)).
- Added link menu to physical objects page ([232](https://git.yale.edu/lux-its/lux-web/issues/232)).
- Added getName function ([253](https://git.yale.edu/lux-its/lux-web/issues/253)).
- Added objects results snippet ([238](https://git.yale.edu/lux-its/lux-web/issues/238)).
- Added digital objects page ([248](https://git.yale.edu/lux-its/lux-web/issues/248)).
- Added types to search endpoints for result tabs ([274](https://git.yale.edu/lux-its/lux-web/issues/274)).
- Added linguistic objects page ([249](https://git.yale.edu/lux-its/lux-web/issues/249)).
- Added linguistic objects about section ([276](https://git.yale.edu/lux-its/lux-web/issues/276)).
- Added linguistic objects side panel ([283](https://git.yale.edu/lux-its/lux-web/issues/283)).
- Added linguistic objects results ([246](https://git.yale.edu/lux-its/lux-web/issues/246)).
- Added archive set page ([250](https://git.yale.edu/lux-its/lux-web/issues/250)).
- Added archive set results ([247](https://git.yale.edu/lux-its/lux-web/issues/247)).
- Added ObjectParser ([298](https://git.yale.edu/lux-its/lux-web/issues/298)).
- Added PersonParser ([297](https://git.yale.edu/lux-its/lux-web/issues/297)).
- Added site link to object page ([308](https://git.yale.edu/lux-its/lux-web/issues/308)).
- Added WorkParser ([302](https://git.yale.edu/lux-its/lux-web/issues/302)).
- Added EventParser ([301](https://git.yale.edu/lux-its/lux-web/issues/301)).
- Added type to the event results snippet ([321](https://git.yale.edu/lux-its/lux-web/issues/321)).
- Added ConceptParser ([300](https://git.yale.edu/lux-its/lux-web/issues/300)).
- Added support for visual item pages ([323](https://git.yale.edu/lux-its/lux-web/issues/323)).
- Added type to person result snippet ([333](https://git.yale.edu/lux-its/lux-web/issues/333)).
- Added Bugherd snippet ([324](https://git.yale.edu/lux-its/lux-web/issues/324)).
- Added pagination to the results tabs ([341](https://git.yale.edu/lux-its/lux-web/issues/341)).
- Added dimensions parser function ([193](https://git.yale.edu/lux-its/lux-web/issues/193)).
- Added identifiers to event page ([358](https://git.yale.edu/lux-its/lux-web/issues/358)).
- Added HTML parser for notes ([367](https://git.yale.edu/lux-its/lux-web/issues/367)).
- Added contributing records to place page ([420](https://git.yale.edu/lux-its/lux-web/issues/420)).
- Added original work agent for objects ([391](https://git.yale.edu/lux-its/lux-web/issues/391)).
- Added warning regarding limited functionality to landing page ([456](https://git.yale.edu/lux-its/lux-web/issues/456)).
- Added creation event to digital object page ([374](https://git.yale.edu/lux-its/lux-web/issues/374)).
- Added identifiers to works pages ([364](https://git.yale.edu/lux-its/lux-web/issues/364)).
- Added used_for event on visual works page ([463](https://git.yale.edu/lux-its/lux-web/issues/463)).
- Added subject_to on works page ([475](https://git.yale.edu/lux-its/lux-web/issues/475)).
- Added objects created tab to person page ([485](https://git.yale.edu/lux-its/lux-web/issues/485)).
- Added action menu to the concept page ([506](https://git.yale.edu/lux-its/lux-web/issues/506)).
- Added styling to the results snippets ([505](https://git.yale.edu/lux-its/lux-web/issues/505)).
- Added collections page ([464](https://git.yale.edu/lux-its/lux-web/issues/464)).
- Added actions menu to all entity pages ([540](https://git.yale.edu/lux-its/lux-web/issues/540)).
- Added facet container ([512](https://git.yale.edu/lux-its/lux-web/issues/512)).
- Added facet selected widget ([515](https://git.yale.edu/lux-its/lux-web/issues/515)).
- Added facet selection row ([514](https://git.yale.edu/lux-its/lux-web/issues/514)).
- Added facet accordion for sections ([113](https://git.yale.edu/lux-its/lux-web/issues/113)).
- Added facet checklist ([114](https://git.yale.edu/lux-its/lux-web/issues/114)).
- Added facet requests for checklist item ([539](https://git.yale.edu/lux-its/lux-web/issues/539)).
- Added facet checklist submission ([551](https://git.yale.edu/lux-its/lux-web/issues/551)).
- Added facet selection functionality ([515](https://git.yale.edu/lux-its/lux-web/issues/515)).
- Added GA-4 analytics code ([37](https://git.yale.edu/lux-its/lux-web/issues/37)).
- Added search bar to results page ([563](https://git.yale.edu/lux-its/lux-web/issues/563)).
- Added facet date input ([513](https://git.yale.edu/lux-its/lux-web/issues/513)).
- Added page number to the url for naviation purposes ([568](https://git.yale.edu/lux-its/lux-web/issues/568)).
- Added works created by tab to people page ([446](https://git.yale.edu/lux-its/lux-web/issues/446)).
- Added related agents data ([442](https://git.yale.edu/lux-its/lux-web/issues/442)).
- Added temporary work facets ([591](https://git.yale.edu/lux-its/lux-web/issues/591)).
- Added Currency type for concepts and groupings ([599](https://git.yale.edu/lux-its/lux-web/issues/599)).
- Added branch for testing ML v1.0.5 ([599](https://git.yale.edu/lux-its/lux-web/issues/599)).
- Added console.log for metadata and warnings for testing purposes ([599](https://git.yale.edu/lux-its/lux-web/issues/599)).
- Added facetsOnly parameter to faceted searches ([599](https://git.yale.edu/lux-its/lux-web/issues/599)).
- Added support for not displaying facets if empty array ([599](https://git.yale.edu/lux-its/lux-web/issues/599)).
- Added search tag error message ([608](https://git.yale.edu/lux-its/lux-web/issues/608)).
- Added What We Have section to person page ([437](https://git.yale.edu/lux-its/lux-web/issues/437)).
- Added works about section to person page ([445](https://git.yale.edu/lux-its/lux-web/issues/445)).
- Added "Objects Created/Encountered" for place page ([431](https://git.yale.edu/lux-its/lux-web/issues/431)).
- Added "Works created or encountered at", "Works about" and "Objects published at" for place page ([430](https://git.yale.edu/lux-its/lux-web/issues/430), [429](https://git.yale.edu/lux-its/lux-web/issues/429), [428](https://git.yale.edu/lux-its/lux-web/issues/428)).
- Added when timeline list to person page ([444](https://git.yale.edu/lux-its/lux-web/issues/444)).
- Added when timeline graph to person page ([444](https://git.yale.edu/lux-its/lux-web/issues/444)).
- Added works created by to group page ([446](https://git.yale.edu/lux-its/lux-web/issues/446)).
- Added works about by to group page ([445](https://git.yale.edu/lux-its/lux-web/issues/445)).
- Added objects created by to group page ([447](https://git.yale.edu/lux-its/lux-web/issues/447)).
- Added related agents to group page ([442](https://git.yale.edu/lux-its/lux-web/issues/442)).
- Added related subjects to group page ([441](https://git.yale.edu/lux-its/lux-web/issues/441)).
- Added related materials to group page ([439](https://git.yale.edu/lux-its/lux-web/issues/439)).
- Added what we have section to group page ([437](https://git.yale.edu/lux-its/lux-web/issues/437)).
- Added timeline section to group page ([444](https://git.yale.edu/lux-its/lux-web/issues/444)).
- Added objects related to section on concepts page ([417](https://git.yale.edu/lux-its/lux-web/issues/417)).
- Added works related to section on concepts page ([418](https://git.yale.edu/lux-its/lux-web/issues/418)).
- Added facets to peeopl/group results page ([638](https://git.yale.edu/lux-its/lux-web/issues/638)).
- Added explore section to place page ([427](https://git.yale.edu/lux-its/lux-web/issues/427)).
- Added facets to the place results page ([641](https://git.yale.edu/lux-its/lux-web/issues/641)).
- Added facets to the concept results page ([642](https://git.yale.edu/lux-its/lux-web/issues/642)).
- Added facets to the event results page ([643](https://git.yale.edu/lux-its/lux-web/issues/643)).
- Added ServiceNow link to footer ([574](https://git.yale.edu/lux-its/lux-web/issues/574)).
- Added What We Have section to the concepts page ([410](https://git.yale.edu/lux-its/lux-web/issues/410)).
- Added related agents to the place page ([426](https://git.yale.edu/lux-its/lux-web/issues/426)).
- Added related agents to the concept page ([414](https://git.yale.edu/lux-its/lux-web/issues/414)).
- Added timelines (when created/encountered) to the concept page ([415](https://git.yale.edu/lux-its/lux-web/issues/415)).
- Added infographic section to landing page ([565](https://git.yale.edu/lux-its/lux-web/issues/565)).
- Added parts property data to events page ([378](https://git.yale.edu/lux-its/lux-web/issues/378)).
- Added additional subject_to links ([507](https://git.yale.edu/lux-its/lux-web/issues/507)).
- Added Related Materials accordion to Place page ([613](https://git.yale.edu/lux-its/lux-web/issues/613)).
- Added explore hierarchy to concepts page ([416](https://git.yale.edu/lux-its/lux-web/issues/416)).
- Added hero image, featured collections, and footer blocks in landing page ([565](https://git.yale.edu/lux-its/lux-web/issues/565)).
- Added references to objects on the objects page ([386](https://git.yale.edu/lux-its/lux-web/issues/386)).
- Added Related Places accordion - to be changed to a map - to the Place page ([612](https://git.yale.edu/lux-its/lux-web/issues/612)).
- Added access point to digital objects entity page ([380](https://git.yale.edu/lux-its/lux-web/issues/380)).
- Added What We Have section to the place page ([422](https://git.yale.edu/lux-its/lux-web/issues/422)).
- Added related subjects to Place page ([425](https://git.yale.edu/lux-its/lux-web/issues/425)).
- Added list of types on results snippets ([570](https://git.yale.edu/lux-its/lux-web/issues/570)).
- Added browse by image container and view ([166](https://git.yale.edu/lux-its/lux-web/issues/166)).
- Added encountered_by data to the objects page ([700](https://git.yale.edu/lux-its/lux-web/issues/700)).
- Added addtional CMS contents ([697](https://git.yale.edu/lux-its/lux-web/issues/697)).
- Added advanced search page and base components ([705](https://git.yale.edu/lux-its/lux-web/issues/705)).
- Added advanced search input ([710](https://git.yale.edu/lux-its/lux-web/issues/710)).
- Added advanced search dropdown ([711](https://git.yale.edu/lux-its/lux-web/issues/711)).
- Added advanced search form container ([714](https://git.yale.edu/lux-its/lux-web/issues/714)).
- Added people born and died at place on place page ([724](https://git.yale.edu/lux-its/lux-web/issues/724)).
- Added people with gender, nationality, occupation, type to concept page ([726](https://git.yale.edu/lux-its/lux-web/issues/726)).
- Added expandable search bar to the header ([49](https://git.yale.edu/lux-its/lux-web/issues/49)).
- Added SiteImprove script ([746](https://git.yale.edu/lux-its/lux-web/issues/746)).
- Added member of section to groups page ([731](https://git.yale.edu/lux-its/lux-web/issues/731)).
- Added type to group and person page ([754](https://git.yale.edu/lux-its/lux-web/issues/754)).
- Added conceptInfluencedId to place, person, group, and concept pages ([756](https://git.yale.edu/lux-its/lux-web/issues/756)).
- Added carried by and shown by to works ([755](https://git.yale.edu/lux-its/lux-web/issues/755)).
- Added Help (FAQ) page ([744](https://git.yale.edu/lux-its/lux-web/issues/744)).
- Added updates to sbx ([762](https://git.yale.edu/lux-its/lux-web/issues/762)).
- Added all memeber_of data points ([768](https://git.yale.edu/lux-its/lux-web/issues/768)).
- Added updates to sbx ([762](https://git.yale.edu/lux-its/lux-web/issues/762)).
- Added ML v1.0.5 changes to frontend ([727](https://git.yale.edu/lux-its/lux-web/issues/727)).
- Added locations to concept pages ([615](https://git.yale.edu/lux-its/lux-web/issues/615)).
- Added estimates back into the results ([777](https://git.yale.edu/lux-its/lux-web/issues/777)).
- Added supertype icons ([764](https://git.yale.edu/lux-its/lux-web/issues/764)).
- Added unit data to objects and works pages ([793](https://git.yale.edu/lux-its/lux-web/issues/793)).
- Added digitally_carries and digitally_shows ([803](https://git.yale.edu/lux-its/lux-web/issues/803)).
- Added workDepictsAgentId to person page and workDepictsPlaceId to place page ([807](https://git.yale.edu/lux-its/lux-web/issues/807)).
- Added actions link based on unit data ([794](https://git.yale.edu/lux-its/lux-web/issues/794)).
- Added search links to related lists ([815](https://git.yale.edu/lux-its/lux-web/issues/815)).
- Added parentheses around the search criteria ([824](https://git.yale.edu/lux-its/lux-web/issues/824)).
- Added error handling for search results ([801](https://git.yale.edu/lux-its/lux-web/issues/801)).
- Added feedback form to the actions menu ([829](https://git.yale.edu/lux-its/lux-web/issues/829)).
- Added parentheses around the search criteria in facet requests ([824](https://git.yale.edu/lux-its/lux-web/issues/824)).
- Added explore hierarchy to sets page ([241](https://git.yale.edu/lux-its/lux-web/issues/241)).
- Added materials to objects pages ([846](https://git.yale.edu/lux-its/lux-web/issues/846)).
- Added collection pages faceted sections ([842](https://git.yale.edu/lux-its/lux-web/issues/842)).
- Added search query to results page ([767](https://git.yale.edu/lux-its/lux-web/issues/767)).

### Changed

- Changed routes for pages ([PR-3](https://git.yale.edu/lux-its/lux-web/pull/3)).
- Changed folder structure for tests ([PR-4](https://git.yale.edu/lux-its/lux-web/pull/4)).
- Changed incorrect properties in entity interfaces ([PR-23](https://git.yale.edu/lux-its/lux-web/pull/23)).
- Changed item header component ([53](https://git.yale.edu/lux-its/lux-web/issues/53)).
- Changed common functionality for shared widgets ([86](https://git.yale.edu/lux-its/lux-web/issues/86)).
- Changed TextValue to accept list style prop ([119](https://git.yale.edu/lux-its/lux-web/issues/119)).
- Changed RelationshipContainer to make API query calls ([123](https://git.yale.edu/lux-its/lux-web/issues/123)).
- Changed RecordLink to accommodate data structure changes ([129](https://git.yale.edu/lux-its/lux-web/issues/129)).
- Changed ItemHeader for person page ([148](https://git.yale.edu/lux-its/lux-web/issues/148)).
- Changed integration testing ([159](https://git.yale.edu/lux-its/lux-web/issues/159)).
- Changed search results interface ([175](https://git.yale.edu/lux-its/lux-web/issues/175)).
- Changed routing ([261](https://git.yale.edu/lux-its/lux-web/issues/261)).
- Changed getReferredToBy function ([265](https://git.yale.edu/lux-its/lux-web/issues/265)).
- Changed object result snippet ([263](https://git.yale.edu/lux-its/lux-web/issues/263)).
- Changed getReferredToBy function ([265](https://git.yale.edu/lux-its/lux-web/issues/265)).
- Changed results snippets ([270](https://git.yale.edu/lux-its/lux-web/issues/270)).
- Changed extraction functions to return empty array or null ([278](https://git.yale.edu/lux-its/lux-web/issues/278)).
- Changed linguistic object event section ([284](https://git.yale.edu/lux-its/lux-web/issues/284)).
- Changed getAgents to get all agents ([309](https://git.yale.edu/lux-its/lux-web/issues/309)).
- Changed names and title rendering ([312](https://git.yale.edu/lux-its/lux-web/issues/312)).
- Changed export json to view json ([351](https://git.yale.edu/lux-its/lux-web/issues/351)).
- Changed search params to include parentheses ([449](https://git.yale.edu/lux-its/lux-web/issues/449)).
- Changed production event to include attributed_by ([345](https://git.yale.edu/lux-its/lux-web/issues/345)).
- Changed dimensions rendering based on dimensions statement ([472](https://git.yale.edu/lux-its/lux-web/issues/472)).
- Changed the way biography data is rendered ([470](https://git.yale.edu/lux-its/lux-web/issues/470)).
- Changed notes rendering ([466](https://git.yale.edu/lux-its/lux-web/issues/466)).
- Changed the label for the original work agent ([494](https://git.yale.edu/lux-its/lux-web/issues/494)).
- Changed access statement location on page ([496](https://git.yale.edu/lux-its/lux-web/issues/496)).
- Changed search query to accommodate ML v1.0.2 ([521](https://git.yale.edu/lux-its/lux-web/issues/521)).
- Changed the way contributing records are rendered ([504](https://git.yale.edu/lux-its/lux-web/issues/504)).
- Changed the base URL env name ([651](https://git.yale.edu/lux-its/lux-web/issues/651)).
- Changed referrerPolicy for the ServiceNow link to send path and query part of URL too ([574](https://git.yale.edu/lux-its/lux-web/issues/574)).
- Changed the url string when user selects facets on results page ([662](https://git.yale.edu/lux-its/lux-web/issues/662)).
- Changed labels for notes ([528](https://git.yale.edu/lux-its/lux-web/issues/528)).
- Changed layout for "About LUX" contents ([697](https://git.yale.edu/lux-its/lux-web/issues/697)).
- Changed searchbox to allow setting an ID ([739](https://git.yale.edu/lux-its/lux-web/issues/739)).
- Changed the person snippet header ([735](https://git.yale.edu/lux-its/lux-web/issues/735)).
- Changed the rendering of related objects/works agents ([734](https://git.yale.edu/lux-its/lux-web/issues/734)).
- Changed the production event labels and missing data ([492](https://git.yale.edu/lux-its/lux-web/issues/492)).
- Changed data labels and values to descriptions lists, terms, and details ([691](https://git.yale.edu/lux-its/lux-web/issues/691)).
- Changed how facets are called on the results page ([670](https://git.yale.edu/lux-its/lux-web/issues/670)).
- Made the left contents panel be closed on load ([749](https://git.yale.edu/lux-its/lux-web/issues/749)).
- Search tips link now points to a distict CMS page ([744](https://git.yale.edu/lux-its/lux-web/issues/744)).
- Changed results page to only send search request once ([790](https://git.yale.edu/lux-its/lux-web/issues/790)).
- Frontend now sends facet search requests using a different domain name ([789](https://git.yale.edu/lux-its/lux-web/issues/789)).
- Using a relative path for LUX record link for the hero image ([795](https://git.yale.edu/lux-its/lux-web/issues/795)).
- Changed 'Can I re-use it?' section to link to rights info page ([388](https://git.yale.edu/lux-its/lux-web/issues/388)).
- Changed contact link with new production environment link ([796](https://git.yale.edu/lux-its/lux-web/issues/796)).
- Changed the tab headers ([818](https://git.yale.edu/lux-its/lux-web/issues/818)).
- Changed entity header to shorten long names ([808](https://git.yale.edu/lux-its/lux-web/issues/808)).
- Changed 'Limited Functionality' warning to say 'Beta' instead of 'Alpha' ([827](https://git.yale.edu/lux-its/lux-web/issues/827)).
- Changed 'Can I re-use it?' section to conditionally display default message, and the wording for the rights info link ([833](https://git.yale.edu/lux-its/lux-web/issues/833)).
- Changed ExploreHierarchy to use an array of child queries ([241](https://git.yale.edu/lux-its/lux-web/issues/241)).
- Changed the people and orgs icon on entity pages ([859](https://git.yale.edu/lux-its/lux-web/issues/859)).
- Divided FAQ (help) page into three: General, Search Tips, and Rights ([820](https://git.yale.edu/lux-its/lux-web/issues/820)).
- Robots.txt is now created by server depending on the environment ([863](https://git.yale.edu/lux-its/lux-web/issues/863)).
- Increased page limit to 100 for content retrieval through CMS API ([811](https://git.yale.edu/lux-its/lux-web/issues/811)).

### Removed

- Removed Counter feature and additional files ([PR-2](https://git.yale.edu/lux-its/lux-web/pull/2))
- Removed getIds function ([288](https://git.yale.edu/lux-its/lux-web/issues/288)).
- Removed NoDataFound ([307](https://git.yale.edu/lux-its/lux-web/issues/307)).
- Removed item type from types list ([465](https://git.yale.edu/lux-its/lux-web/issues/465)).
- Removed item type from types list ([473](https://git.yale.edu/lux-its/lux-web/issues/473)).
- Removed unit on site link at bottom of object pages ([498](https://git.yale.edu/lux-its/lux-web/issues/498)).
- Removed item from rendering in item list ([620](https://git.yale.edu/lux-its/lux-web/issues/620)).
- Removed estimates from tabs temporarily ([777](https://git.yale.edu/lux-its/lux-web/issues/777)).
- Removed Show All 0 Results links ([809](https://git.yale.edu/lux-its/lux-web/issues/809)).
- Removed link to record on unit site from bottom of page on works ([807](https://git.yale.edu/lux-its/lux-web/issues/807)).
- Removed related lists that are duplicates ([727](https://git.yale.edu/lux-its/lux-web/issues/727)).
- Removed items from related concepts lists ([830](https://git.yale.edu/lux-its/lux-web/issues/830)).
- Removed link to record on unit site from bottom of all pages ([844](https://git.yale.edu/lux-its/lux-web/issues/844)).
- Removed unwanted related dropdowns on place page ([843](https://git.yale.edu/lux-its/lux-web/issues/843)).

### Fixed

- Fixed redirecting from landing page to results page ([44](https://git.yale.edu/lux-its/lux-web/issues/44)).
- Fixed eslint issues in types folder ([46](https://git.yale.edu/lux-its/lux-web/issues/46)).
- Fixed blank data sections in physical objects page ([234](https://git.yale.edu/lux-its/lux-web/issues/234)).
- Fixed errors on person page ([256](https://git.yale.edu/lux-its/lux-web/issues/256)).
- Fixed linting errors ([258](https://git.yale.edu/lux-its/lux-web/issues/258)).
- Fixed results snippets filtering ([304](https://git.yale.edu/lux-its/lux-web/issues/304)).
- Fixed undefined urls passed to RecordLink ([310](https://git.yale.edu/lux-its/lux-web/issues/310)).
- Fixed broken links or flagged them as WIP ([327](https://git.yale.edu/lux-its/lux-web/issues/327)).
- Fixed actions menu on object pages ([328](https://git.yale.edu/lux-its/lux-web/issues/328)).
- Fixed person results ([329](https://git.yale.edu/lux-its/lux-web/issues/329)).
- Fixed person page missing data ([338](https://git.yale.edu/lux-its/lux-web/issues/338)).
- Fixed group page data extraction issues ([340](https://git.yale.edu/lux-its/lux-web/issues/340)).
- Fixed person and group page dates rendering ([357](https://git.yale.edu/lux-its/lux-web/issues/357)).
- Fixed works results snippets ([356](https://git.yale.edu/lux-its/lux-web/issues/356)).
- Fixed member_of function ([476](https://git.yale.edu/lux-its/lux-web/issues/476)).
- Fixed various dates issues ([475](https://git.yale.edu/lux-its/lux-web/issues/475)).
- Fixed original work link ([471](https://git.yale.edu/lux-its/lux-web/issues/471)).
- Fixed breaking tests and updated mocks ([489](https://git.yale.edu/lux-its/lux-web/issues/489)).
- Fixed formation data extraction and rendering ([497](https://git.yale.edu/lux-its/lux-web/issues/497)).
- Fixed missing event properties ([495](https://git.yale.edu/lux-its/lux-web/issues/495)).
- Fixed back functionality when returning to results page ([462](https://git.yale.edu/lux-its/lux-web/issues/462)).
- Fixed swapped results tabs for concepts and events ([533](https://git.yale.edu/lux-its/lux-web/issues/533)).
- Fixed the search tag for related objects on person page ([536](https://git.yale.edu/lux-its/lux-web/issues/536)).
- Fixed objects page layout ([546](https://git.yale.edu/lux-its/lux-web/issues/546)).
- Fixed "See all ..." link not resolving to valid results ([543](https://git.yale.edu/lux-its/lux-web/issues/543)).
- Fixed styling for results tabs ([548](https://git.yale.edu/lux-its/lux-web/issues/548)).
- Fixed misalignment of labels and values in works result snippets ([545](https://git.yale.edu/lux-its/lux-web/issues/545)).
- Fixed misalignment of thumbnails in person/created or discovered by ([559](https://git.yale.edu/lux-its/lux-web/issues/559)).
- Restored links in result lists ([544](https://git.yale.edu/lux-its/lux-web/issues/544))
- Fixed pagination and facet error ([577](https://git.yale.edu/lux-its/lux-web/issues/577)).
- Fixed bugs on related sections on person page ([442](https://git.yale.edu/lux-its/lux-web/issues/442)).
- Fixed place of birth and death ([590](https://git.yale.edu/lux-its/lux-web/issues/590)).
- Fixed checkbox selection by clicking text ([567](https://git.yale.edu/lux-its/lux-web/issues/567)).
- Fixed invalid link to record site appearing when it does not exist ([584](https://git.yale.edu/lux-its/lux-web/issues/584)).
- Fixed empty search string causing error by ignoring it on submission ([585](https://git.yale.edu/lux-its/lux-web/issues/585)).
- Fixed empty search string causing error by ignoring it when read on the results page ([585](https://git.yale.edu/lux-its/lux-web/issues/585)).
- Fixed person page integration tests ([445](https://git.yale.edu/lux-its/lux-web/issues/445)).
- Fixed rendering of agent role in case of empty role ([619](https://git.yale.edu/lux-its/lux-web/issues/619)).
- Fixed formation and dissolution functions on group pages ([624](https://git.yale.edu/lux-its/lux-web/issues/624)).
- Fixed concept snippet description preview ([588](https://git.yale.edu/lux-its/lux-web/issues/588)).
- Fixed the group page search tags config ([635](https://git.yale.edu/lux-its/lux-web/issues/635)).
- Fixed related agents to not show current agent ([442](https://git.yale.edu/lux-its/lux-web/issues/442)).
- Fixed date facets for the event results page ([643](https://git.yale.edu/lux-its/lux-web/issues/643)).
- Fixed person and group page timeline query requests ([653](https://git.yale.edu/lux-its/lux-web/issues/653)).
- Fixed action menu on concept page ([506](https://git.yale.edu/lux-its/lux-web/issues/506)).
- Fixed the snippet titles so they cut off ([594](https://git.yale.edu/lux-its/lux-web/issues/594)).
- Fixed the Places tab labels ([669](https://git.yale.edu/lux-its/lux-web/issues/669)).
- Fixed results totals from changing on facet selection ([663](https://git.yale.edu/lux-its/lux-web/issues/663)).
- Fixed selected filters functionality for checklists ([662](https://git.yale.edu/lux-its/lux-web/issues/662)).
- Fixed facet functionality for dates ([662](https://git.yale.edu/lux-its/lux-web/issues/662)).
- Fixed facet date sorting function ([685](https://git.yale.edu/lux-its/lux-web/issues/685)).
- Fixed syntax error in related sections requests on entity pages ([687](https://git.yale.edu/lux-its/lux-web/issues/687)).
- Fixed random selection of featured collections in landing page ([692](https://git.yale.edu/lux-its/lux-web/issues/692)).
- Fixed toggle graph/list button on entity pages ([664](https://git.yale.edu/lux-its/lux-web/issues/664)).
- Fixed content and info panels not appearing in universal viewer ([676](https://git.yale.edu/lux-its/lux-web/issues/676)).
- Fixed checkbox should be checked facet is selected ([601](https://git.yale.edu/lux-its/lux-web/issues/601)).
- Fixed ServiceNow link to send ref_url ([716](https://git.yale.edu/lux-its/lux-web/issues/716)).
- Fixed facets to be sent as AND in search request ([703](https://git.yale.edu/lux-its/lux-web/issues/703)).
- Fixed current url captured for ServiceNow link ([716](https://git.yale.edu/lux-its/lux-web/issues/716)).
- Fixed dropdown options for advanced search ([711](https://git.yale.edu/lux-its/lux-web/issues/711)).
- Fixed backwards incompatibilities for ML v1.0.5 ([732](https://git.yale.edu/lux-its/lux-web/issues/732)).
- Fixed failing integration tests ([736](https://git.yale.edu/lux-its/lux-web/issues/736)).
- Fixed encountered_by agent labels ([700](https://git.yale.edu/lux-its/lux-web/issues/700)).
- Fixed data constants ([761](https://git.yale.edu/lux-its/lux-web/issues/761)).
- Fix encountered_by agent labels ([700](https://git.yale.edu/lux-its/lux-web/issues/700)).
- Fixed facet date range to accommodate negative dates ([583](https://git.yale.edu/lux-its/lux-web/issues/583)).
- Fixed results page facets requests ([775](https://git.yale.edu/lux-its/lux-web/issues/775)).
- Fixed zoom controls not showing in IIIF viewer ([742](https://git.yale.edu/lux-its/lux-web/issues/742)).
- Fixed Works' "Can I re-use it?" secition to display correct "Subject To" when available ([372](https://git.yale.edu/lux-its/lux-web/issues/372)).
- Fixed some hero images not being retreived ([811](https://git.yale.edu/lux-its/lux-web/issues/811)).
- Fixed UV thumbnail size problem by upgrading UV ([848](https://git.yale.edu/lux-its/lux-web/issues/848)).
- Fixed search bar not being editable and error display on results page ([857](https://git.yale.edu/lux-its/lux-web/issues/857)).
