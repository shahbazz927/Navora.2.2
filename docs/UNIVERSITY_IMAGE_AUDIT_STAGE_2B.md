# NAVORA Study Abroad Image Audit — Stage 2B

Audit date: 2026-12-23  
Scope: 33 detailed Study Abroad university profiles  
Mode: audit only — no code, data, or image-download changes made

## 1. Executive summary

- All 33 scoped profiles currently resolve to the neutral placeholder.
- Recommended outcome: **27 profiles with a verified Wikimedia Commons image**, **6 profiles kept on the placeholder**.
- **0 official-source images approved.** Official university pages reviewed did not provide an explicit commercial-reuse-compatible licence; standard copyright/all-rights-reserved terms apply unless written permission is obtained.
- All 27 recommended images use commercial-reuse-compatible licences: CC BY 2.0/3.0/4.0 or CC BY-SA 2.0/3.0/4.0. No NC or ND images are recommended.
- All 27 require attribution. CC BY-SA images also require share-alike treatment for adaptations such as cropping or resizing.
- No images were downloaded and no repository files were changed.
- Current image state: `src/data/universityImages.json` has `"totalCollected": 0` and `"images": {}`; every university currently receives `/images/universities/university-photo-placeholder.svg` through `getUniversityImage`.

## 2. Scope and repository state

The 33 profiles in this audit are the detailed profiles spread across:

- `src/data/universityProfiles/profilesMalaysia.ts` — 5
- `src/data/universityProfiles/profilesSingapore.ts` — 5
- `src/data/universityProfiles/profilesEuropeWestSouth.ts` — 8
- `src/data/universityProfiles/profilesNorthAmericaUkAus.ts` — 5
- `src/data/universityProfiles/profilesEuropeNorthEast.ts` — 4
- `src/data/universityProfiles/profilesUae.ts` — 6

The repository contains 37 detailed profiles in total. The four profiles in `src/data/universityProfiles/profilesValidation.ts` are validation targets and are excluded from this 33-profile audit:

- `malaysia-ucsi-university`
- `sweden-lund-university`
- `netherlands-utrecht-university-of-applied-sciences`
- `usa-dartmouth-college`

Related existing behaviour:

- `src/data/universityImages.json` is empty.
- `src/lib/universityImageResolver.ts` falls back to `UNIVERSITY_IMAGE_PLACEHOLDER` for every university with no verified record.
- `src/components/university/UniversityHero.tsx` already handles placeholder/fallback presentation.
- `src/lib/universityProfileResolver.test.ts` validates placeholder/verified-image behaviour and expects every populated image record to carry `src`, `sourceUrl`, `license`, `author`, and `verifiedAt`.
- All 27 recommended images are from Wikimedia Commons, so the existing resolver's `isWikimedia: true` behaviour is accurate for these candidates. No official-source image is proposed.

## 3. Approved image recommendations (27)

Notes for the table:

- “Image URL” uses the exact Commons `Special:FilePath` endpoint. These are usable HTTPS image endpoints but are not direct `upload.wikimedia.org` CDN URLs.
- Direct `upload.wikimedia.org` URLs were not resolved because the Commons API/file pages were rate-limited during the audit.
- Before implementation, resolve the direct CDN URL or confirm that the `Special:FilePath` endpoint is acceptable for the download step, and re-check the file page for the final current revision.
- Attribution strings and licence links should be stored with each record; do not expose an image without its author and licence.

| Profile | University | Recommended file | Author | Licence | Evidence URLs |
|---|---|---|---|---|---|
| `taylors` | Taylor's University | `Taylors Lakeside Campus.jpg` | Yewvie | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Taylors_Lakeside_Campus.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Taylors_Lakeside_Campus.jpg |
| `monash-my` | Monash University Malaysia | `Cmglee Sunway Monash University.jpg` | Cmglee | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Cmglee_Sunway_Monash_University.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Cmglee_Sunway_Monash_University.jpg<br>Note: licence corroborated by multiple independent credit pages; direct file-page fetch was rate-limited. |
| `utm` | Universiti Teknologi Malaysia | `Sultan Ibrahim Chancellor Building.jpg` | Chongkian | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Sultan_Ibrahim_Chancellor_Building.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Sultan_Ibrahim_Chancellor_Building.jpg |
| `um` | Universiti Malaya | `Dewan Tunku Canselor UM 2021 01.jpg` | `*angys*` | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Dewan_Tunku_Canselor_UM_2021_01.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Dewan_Tunku_Canselor_UM_2021_01.jpg |
| `ntu` | Nanyang Technological University | `The Hive, NTU (I).jpg` | Supanut Arunoprayote | CC BY 4.0 | Source: https://commons.wikimedia.org/wiki/File:The_Hive,_NTU_(I).jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/The_Hive,_NTU_(I).jpg |
| `nus` | National University of Singapore | `NUS Science, February 2020.jpg` | Joshua Rommel Hayag Vargas | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:NUS_Science,_February_2020.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/NUS_Science,_February_2020.jpg |
| `sit` | Singapore Institute of Technology | `Singapore Institute of Technology Punggol Campus 07-08-2025(2).jpg` | LN9267 | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Singapore_Institute_of_Technology_Punggol_Campus_07-08-2025(2).jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Singapore_Institute_of_Technology_Punggol_Campus_07-08-2025(2).jpg<br>Note: current Punggol campus; licence corroborated by external credit page; direct file-page fetch was rate-limited. |
| `smu` | Singapore Management University | `Administration Building, Singapore Management University - 20120926.jpg` | Erwin Soo | CC BY 2.0 | Source: https://commons.wikimedia.org/wiki/File:Administration_Building,_Singapore_Management_University_-_20120926.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Administration_Building,_Singapore_Management_University_-_20120926.jpg<br>Note: Flickr-origin, FlickreviewR confirmed. |
| `sutd` | Singapore University of Technology and Design | `Singapore University of Technology and Design (SUTD) campus.jpg` | Wzhkevin | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Singapore_University_of_Technology_and_Design_(SUTD)_campus.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Singapore_University_of_Technology_and_Design_(SUTD)_campus.jpg |
| `rwth` | RWTH Aachen University | `Templergraben Aachen August 2020 RWTH Aachen Hauptgebäude.jpg` | Qwertzu111111 | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Templergraben_Aachen_August_2020_RWTH_Aachen_Hauptgeb%C3%A4ude.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Templergraben_Aachen_August_2020_RWTH_Aachen_Hauptgeb%C3%A4ude.jpg |
| `tum` | Technical University of Munich | `Arcisstr. 21 TUM Muenchen-1.jpg` | Rufus46 | CC BY-SA 3.0 | Source: https://commons.wikimedia.org/wiki/File:Arcisstr._21_TUM_Muenchen-1.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Arcisstr._21_TUM_Muenchen-1.jpg<br>Note: 3,564 × 2,343; Munich main campus. |
| `hecf` | HEC Paris | `Chateau, HEC Paris, Jouy-en-Josas, South view 20160501 1.jpg` | DXR | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Chateau,_HEC_Paris,_Jouy-en-Josas,_South_view_20160501_1.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Chateau,_HEC_Paris,_Jouy-en-Josas,_South_view_20160501_1.jpg<br>Note: Commons Quality image. |
| `tudelft` | TU Delft | `Delft - TU-gebouw van werktuigbouw.jpg` | M.M.Minderhoud or Wikipedia/Michiel1972 | CC BY-SA 3.0 (also 2.5/2.0/1.0, GFDL) | Source: https://commons.wikimedia.org/wiki/File:Delft_-_TU-gebouw_van_werktuigbouw.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Delft_-_TU-gebouw_van_werktuigbouw.jpg<br>Note: credit line should use the author field exactly; 2,592 × 1,944. |
| `polimi` | Politecnico di Milano | `Polimi Leonardo campus main building.jpg` | NuclearNiranjan | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Polimi_Leonardo_campus_main_building.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Polimi_Leonardo_campus_main_building.jpg |
| `tcd` | Trinity College Dublin | `Trinity College Dublin from street.JPG` | Cotton | CC BY-SA 3.0 | Source: https://commons.wikimedia.org/wiki/File:Trinity_College_Dublin_from_street.JPG<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Trinity_College_Dublin_from_street.JPG<br>Note: 2,272 × 1,704; street-facing campus view. |
| `ku-leuven` | KU Leuven | `KU Leuven library 1.JPG` | Soti | CC BY-SA 3.0 | Source: https://commons.wikimedia.org/wiki/File:KU_Leuven_library_1.JPG<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/KU_Leuven_library_1.JPG<br>Note: 2,000 × 1,329; Wiki Loves Monuments 2012. |
| `ub` | University of Barcelona | `Barcelona University Campus Mundet 01.jpg` | Ad Meskens | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Barcelona_University_Campus_Mundet_01.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Barcelona_University_Campus_Mundet_01.jpg<br>Note: 3,000 × 3,246; credit as “© Ad Meskens / Wikimedia Commons”. |
| `georgiatech-usa` | Georgia Institute of Technology | `Tech Tower lawn.jpg` | JJonahJackalope | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Tech_Tower_lawn.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Tech_Tower_lawn.jpg |
| `eth-like-usa2` | University of Michigan–Ann Arbor | `Dana Natural Resources Building University of Michigan Ann Arbor Michigan.JPG` | Dwight Burdette | CC BY 3.0 | Source: https://commons.wikimedia.org/wiki/File:Dana_Natural_Resources_Building_University_of_Michigan_Ann_Arbor_Michigan.JPG<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Dana_Natural_Resources_Building_University_of_Michigan_Ann_Arbor_Michigan.JPG |
| `uoe` | University of Edinburgh | `Old College, Edinburgh University (7002983883).jpg` | dun_deagh | CC BY-SA 2.0 | Source: https://commons.wikimedia.org/wiki/File:Old_College,_Edinburgh_University_(7002983883).jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Old_College,_Edinburgh_University_(7002983883).jpg<br>Note: Flickr-origin, FlickreviewR confirmed. |
| `uoft` | University of Toronto | `Toronto Campus August 2017.jpg` | Arild Vågen | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Toronto_Campus_August_2017.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Toronto_Campus_August_2017.jpg<br>Note: 3,221 × 2,577; licence corroborated by independent credit page; direct file-page fetch was rate-limited. |
| `unsw` | UNSW Sydney | `Australian School of Business UNSW.jpg` | unsw.flickr | CC BY 2.0 | Source: https://commons.wikimedia.org/wiki/File:Australian_School_of_Business_UNSW.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Australian_School_of_Business_UNSW.jpg<br>Note: 4,368 × 2,912; Flickr-origin, FlickreviewR confirmed. |
| `kth` | KTH Royal Institute of Technology | `Main Building, KTH Royal Institute of Technology, June 29 2023.jpg` | Jason Li | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:Main_Building,_KTH_Royal_Institute_of_Technology,_June_29_2023.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/Main_Building,_KTH_Royal_Institute_of_Technology,_June_29_2023.jpg |
| `ntnu` | NTNU | `NTNU Trondheim Mainbuilding.jpg` | Shekko | CC BY-SA 3.0 (also 2.5/2.0/1.0, GFDL) | Source: https://commons.wikimedia.org/wiki/File:NTNU_Trondheim_Mainbuilding.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/NTNU_Trondheim_Mainbuilding.jpg<br>Note: 2,560 × 1,920; main building. |
| `uwarsaw` | University of Warsaw | `University of Warsaw Main Campus, Warsaw, Poland, 2019, 04.jpg` | Kgbo | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:University_of_Warsaw_Main_Campus,_Warsaw,_Poland,_2019,_04.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/University_of_Warsaw_Main_Campus,_Warsaw,_Poland,_2019,_04.jpg |
| `rtu` | Riga Technical University | `Rīgas Tehniskā universitāte.jpg` | Edgars Košovojs | CC BY-SA 3.0 | Source: https://commons.wikimedia.org/wiki/File:R%C4%ABgas_Tehnisk%C4%81_universit%C4%81te.jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/R%C4%ABgas_Tehnisk%C4%81_universit%C4%81te.jpg<br>Note: 3,968 × 2,976; 2012 photo. |
| `aus` | American University of Sharjah | `American University of Sharjah (33).jpg` | Gureni | CC BY-SA 4.0 | Source: https://commons.wikimedia.org/wiki/File:American_University_of_Sharjah_(33).jpg<br>Image: https://commons.wikimedia.org/wiki/Special:FilePath/American_University_of_Sharjah_(33).jpg<br>Note: 7,360 × 4,912; licence corroborated by multiple independent credit pages; direct file-page fetch was rate-limited. |

## 4. Keep placeholder (6)

| Profile | University | Reason | What was found |
|---|---|---|---|
| `apu` | Asia Pacific University of Technology & Innovation | No suitable licensed image of the current campus | Commons has only two old UCTI-era files: `UCTI Exterior.jpg` and `UCTI Interior.jpg`. The interior is public-domain self-release by WPSamson but is a 2011 portrait interior from the old UCTI era; the exterior licence/quality was not sufficient to represent the current 2017 APU campus. |
| `hw-dubai` | Heriot-Watt University Dubai | No Dubai campus photo found | `Category:Heriot-Watt University Dubai` has only 5 files, apparently staff/provost portraits, not campus imagery. UK Heriot-Watt photos depict the wrong campus and were rejected. |
| `khalifa` | Khalifa University | No safely licensed campus image | Commons category contains logos and a portrait. `Khalifa University.jpg` and `Khalifa University Entrance.jpg` are associated with `Commons:Deletion requests/Files uploaded by Ayratayrat` (copyright concern). Rejected. |
| `uaeu` | United Arab Emirates University | No verified, adequate campus image | Only low-resolution/inadequately verified files surfaced (for example a 593 × 595 `United Arab Emirates University (9717029334).jpg` and an uncertain `University life.jpg`). Rejected pending better evidence. |
| `birmingham-dubai` | University of Birmingham Dubai | No Dubai-specific campus image found | No Dubai campus category was found. University of Birmingham images on Commons depict the Edgbaston, UK campus, so they are not valid for the Dubai campus. |
| `uowd` | University of Wollongong in Dubai | Licence/provenance not verified | `UOWD Campus.jpg` exists at 2,950 × 2,349 but its author/licence metadata was not retrievable. A local English Wikipedia file, `Wollongong University Dubai.jpg`, has a CC BY-SA 4.0 own-work tag but a conflicting author/uploader history and is a 1,840 × 1,840 square image. Hold as placeholder until primary metadata is confirmed. |

Placeholder asset to keep using: `/images/universities/university-photo-placeholder.svg`.

## 5. Rejected or non-preferred candidates

| University | Candidate | Reason not selected |
|---|---|---|
| APU | `UCTI Exterior.jpg`, `UCTI Interior.jpg` | Old UCTI-era imagery, not the current 2017 APU campus; interior is portrait and not hero-suitable; exterior licence/quality not sufficient. |
| UTM | `Kuala Lumpur Malaysia UTM-Campus-Kuala-Lumpur-02.jpg` | Valid CC BY-SA 3.0 / Uwe Aranas image, but shows the Kuala Lumpur branch campus, not the main Skudai campus. Main-campus `Sultan Ibrahim Chancellor Building.jpg` selected instead. |
| Monash Malaysia | `Monash University Malaysia (221208) 01.jpg` | 12,000 × 9,000 candidate but author/licence metadata was not verified; Cmglee image selected instead. |
| NTNU | `Campus NTNU Gløshaugen.jpg` | Official NTNU Flickr image under CC BY 2.0 with FlickreviewR confirmation, but the review notes an upload-licence mismatch (upload specified CC BY-SA 2.0). Safer main-building image selected. |
| Toronto | `University of Toronto aerial view.jpg` | Valid CC BY-SA 3.0/Cmglee, but only 2,048 × 1,024 (512 KB) and therefore a weak hero image. Kept as fallback only. |
| RTU | `Main building of Riga technical university.jpg` | Associated with a Commons deletion discussion; avoid. Older 2002 photo is valid but low-resolution; the 2012 `Rīgas Tehniskā universitāte.jpg` selected. |
| UB | `University of Barcelona - main buildings 02.jpg` | Likely suitable, but exact file-page licence/author was not confirmed. Confirmed `Barcelona University Campus Mundet 01.jpg` by Ad Meskens selected instead. |
| AUS | `AUS flag at sunset.jpg` | Valid CC BY-SA 3.0/Basil D Soufi, but a flag-only image rather than a campus view. Campus photo `(33)` selected instead. |
| Khalifa | `Khalifa University.jpg`, `Khalifa University Entrance.jpg` | Deletion request over copyright concern; do not use. |
| Heriot-Watt Dubai | Any UK Heriot-Watt campus photo | Depicts the wrong campus (Edinburgh, UK). |
| Birmingham Dubai | Any University of Birmingham Edgbaston photo | Depicts the wrong campus (UK). |

## 6. Official-source research

Official university pages encountered or reviewed during the audit included, among others:

- APU: `https://www.apu.edu.my/campus` and `https://www.apu.edu.my/our-story`
- SIT: `https://www.singaporetech.edu.sg/about/punggol-campus`
- AUS: `https://www.aus.edu/gallery/photos` and `https://www.aus.edu/media/photos/aus-campus`
- UOWD: `https://www.uowdubai.ac.ae/our-campus` and `https://www.uowdubai.ac.ae/media/gallery`

Finding: official pages either showed standard copyright/all-rights-reserved notices or did not provide an explicit commercial-reuse-compatible licence. No official-source image has been approved. Do not scrape or reuse official campus photos without written permission from the institution or photographer.

For the six placeholder profiles, the recommended next step — only if better coverage is required — is an explicit permission request to each university’s communications/marketing team. Otherwise, keep the neutral placeholder.

## 7. Verification caveats and limitations

1. Wikimedia Commons file pages and API requests returned HTTP 429 during the audit. Licence/author evidence was collected from indexed file-page snippets, category pages, existing credit pages, and multiple independent credit references.
2. For `monash-my`, `sit`, `uoft`, and `aus`, the chosen image’s licence/author was corroborated by multiple independent credit pages rather than a directly fetched primary file page. Re-check the primary file page before implementation.
3. The `Special:FilePath` URLs in this report are exact Commons image endpoints but were not HTTP-downloaded. Direct `upload.wikimedia.org` URLs remain unresolved because the API was unavailable.
4. No image files were downloaded to the repository and no code/test changes were made.
5. Shell commands timed out during the audit, so no automated test run was performed. This is consistent with the audit-only instruction.
6. The 598-record university dataset and 4 validation profiles were not modified.

## 8. Recommended implementation (pending approval only)

1. Add image records only for the 27 approved profiles in `src/data/universityImages.json`.
2. For each record, include:
   - `id`
   - `src` — confirmed direct Commons image URL or approved `Special:FilePath` URL
   - `sourceUrl` — Commons file page URL
   - `author`
   - `license`
   - `licenseUrl`
   - `attribution`
   - `verifiedAt` — implementation date
   - `isWikimedia: true`
3. Do not add records for the six placeholder profiles.
4. Keep `UniversityHero.tsx` and `getUniversityImage` fallback behaviour unchanged unless implementation separately adds explicit source-type handling.
5. Re-run the existing image resolution tests after implementation. All current tests expect any populated record to have `src`, `sourceUrl`, `license`, `author`, and `verifiedAt`.
6. Before downloading, re-verify each file page and resolve the direct image URL; do not rely on the secondary credit pages alone for final publication.
