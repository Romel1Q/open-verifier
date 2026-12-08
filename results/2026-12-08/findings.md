# Open Verifier findings: 2026-12-08

Automated WCAG 2.2 A/AA check of 112 public pages (105 scanned, 6 blocked by bot checks, 1 unreachable). Engine: axe-core 4.14.1 in Chrome 158.0.8127.107.

**WCAG 2.1 AA (the ADA Title II legal standard):** 69% of scanned pages had at least one failure.

- Federal services people with disabilities use: 67% of 12 pages
- Florida state services: 60% of 10 pages
- Florida local government: 70% of 83 pages

**Including WCAG 2.2 rules:** 71% of scanned pages had at least one failure; 71% had a serious or critical one. 679 failing elements in total (median 2 per page).

## Federal services people with disabilities use

12 pages scanned. 67% had at least one failure; 67% had a serious or critical one. Median 1 failing elements per page.

| Most common failure | Pages | Who it hurts |
|---|---:|---|
| label-content-name-mismatch | 6 | A button or link says one thing on screen but has a different hidden name, so people who use voice control can't activate it by saying what they see. |
| listitem | 2 | List items sit outside a proper list, so screen readers can't announce them correctly. |
| aria-hidden-focus | 1 | Hidden elements can still receive keyboard focus, so keyboard users land on things they can't see. |
| list | 1 | Lists are built incorrectly, so screen readers misreport how many items there are. |
| aria-prohibited-attr | 1 | Accessibility labels are placed where screen readers ignore them. |
| frame-title | 1 | Embedded frames have no title, so screen-reader users don't know what they contain. |

## Florida state services

10 pages scanned. 70% had at least one failure; 70% had a serious or critical one. Median 2 failing elements per page.

| Most common failure | Pages | Who it hurts |
|---|---:|---|
| target-size | 3 | Tap targets are too small or too close together for people with limited hand control. |
| color-contrast | 2 | Text is too faint against its background, so people with low vision or color blindness can't read it. |
| html-has-lang | 2 | The page doesn't declare its language, so screen readers may read it with the wrong pronunciation. |
| aria-hidden-focus | 2 | Hidden elements can still receive keyboard focus, so keyboard users land on things they can't see. |
| link-name | 2 | Links have no readable name, so a screen reader announces just "link" with no destination. |
| document-title | 1 | The page has no title, so screen-reader users can't tell which page or tab they are on. |

## Florida local government

83 pages scanned. 72% had at least one failure; 72% had a serious or critical one. Median 3 failing elements per page.

| Most common failure | Pages | Who it hurts |
|---|---:|---|
| link-name | 35 | Links have no readable name, so a screen reader announces just "link" with no destination. |
| color-contrast | 26 | Text is too faint against its background, so people with low vision or color blindness can't read it. |
| label-content-name-mismatch | 18 | A button or link says one thing on screen but has a different hidden name, so people who use voice control can't activate it by saying what they see. |
| aria-prohibited-attr | 11 | Accessibility labels are placed where screen readers ignore them. |
| aria-allowed-attr | 9 | Accessibility attributes are used incorrectly, giving screen readers wrong information. |
| frame-title | 9 | Embedded frames have no title, so screen-reader users don't know what they contain. |

## Every page

| Page | Group | Result | Failing elements | Serious/critical |
|---|---|---|---:|---:|
| [IRS](https://www.irs.gov) | Federal services people with disabilities use | 1 rules failed | 1 | 1 |
| [IRS: Where's my refund](https://www.irs.gov/refunds) | Federal services people with disabilities use | 1 rules failed | 1 | 1 |
| [Social Security](https://www.ssa.gov) | Federal services people with disabilities use | 2 rules failed | 11 | 11 |
| [Social Security: disability benefits](https://www.ssa.gov/disability) | Federal services people with disabilities use | 2 rules failed | 2 | 2 |
| [Medicaid.gov](https://www.medicaid.gov) | Federal services people with disabilities use | 2 rules failed | 8 | 8 |
| [Veterans Affairs](https://www.va.gov) | Federal services people with disabilities use | 1 rules failed | 1 | 1 |
| [Medicare](https://www.medicare.gov) | Federal services people with disabilities use | 3 rules failed | 4 | 4 |
| [HealthCare.gov](https://www.healthcare.gov) | Federal services people with disabilities use | No automated failures | 0 | 0 |
| [USA.gov](https://www.usa.gov) | Federal services people with disabilities use | No automated failures | 0 | 0 |
| [ADA.gov](https://www.ada.gov) | Federal services people with disabilities use | No automated failures | 0 | 0 |
| [Federal Student Aid](https://studentaid.gov) | Federal services people with disabilities use | error |  |  |
| [Ticket to Work](https://choosework.ssa.gov) | Federal services people with disabilities use | 1 rules failed | 17 | 17 |
| [Login.gov](https://www.login.gov) | Federal services people with disabilities use | No automated failures | 0 | 0 |
| [MyFlorida.com (state portal)](https://www.myflorida.com) | Florida state services | No automated failures | 0 | 0 |
| [Florida ACCESS benefits portal](https://myaccess.myflfamilies.com) | Florida state services | blocked |  |  |
| [Florida DCF](https://www.myflfamilies.com) | Florida state services | No automated failures | 0 | 0 |
| [Florida Division of Blind Services](https://dbs.fldoe.org) | Florida state services | 2 rules failed | 26 | 26 |
| [Florida Vocational Rehabilitation](https://www.rehabworks.org) | Florida state services | 1 rules failed | 25 | 25 |
| [FloridaCommerce (unemployment)](https://www.floridajobs.org) | Florida state services | 2 rules failed | 2 | 2 |
| [Agency for Persons with Disabilities](https://apd.myflorida.com) | Florida state services | 2 rules failed | 15 | 15 |
| [Florida DMV (FLHSMV)](https://www.flhsmv.gov) | Florida state services | 3 rules failed | 6 | 6 |
| [Florida Department of Health](https://www.floridahealth.gov) | Florida state services | 2 rules failed | 2 | 2 |
| [Florida Medicaid (AHCA)](https://ahca.myflorida.com) | Florida state services | No automated failures | 0 | 0 |
| [Florida Unclaimed Property](https://www.fltreasurehunt.gov) | Florida state services | 1 rules failed | 1 | 1 |
| [Florida Department of Education](https://www.fldoe.org) | Florida state services | blocked |  |  |
| [City of Jacksonville](https://www.jacksonville.gov) | Florida local government | 1 rules failed | 7 | 7 |
| [Miami-Dade County](https://www.miamidade.gov) | Florida local government | blocked |  |  |
| [Broward County](https://www.broward.org) | Florida local government | blocked |  |  |
| [Orange County](https://www.ocfl.net) | Florida local government | 1 rules failed | 2 | 2 |
| [Hillsborough County](https://www.hillsboroughcounty.org) | Florida local government | 2 rules failed | 29 | 29 |
| [Pinellas County](https://www.pinellas.gov) | Florida local government | 1 rules failed | 1 | 1 |
| [St. Johns County](https://www.sjcfl.us) | Florida local government | 1 rules failed | 2 | 2 |
| [Clay County](https://www.claycountygov.com) | Florida local government | blocked |  |  |
| [Nassau County](https://www.nassaucountyfl.com) | Florida local government | 2 rules failed | 2 | 2 |
| [Lee County](https://www.leegov.com) | Florida local government | blocked |  |  |
| [City of Orlando](https://www.orlando.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of Tampa](https://www.tampa.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of Miami](https://www.miami.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of St. Petersburg](https://www.stpete.org) | Florida local government | No automated failures | 0 | 0 |
| [City of Tallahassee](https://www.talgov.com) | Florida local government | 3 rules failed | 3 | 3 |
| [City of Fort Lauderdale](https://www.fortlauderdale.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of Palatka](https://palatka-fl.gov) | Florida local government | 5 rules failed | 6 | 6 |
| [Bay County](https://www.baycountyfl.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of Hialeah](https://www.hialeahfl.gov) | Florida local government | 1 rules failed | 1 | 1 |
| [City of Hollywood](https://www.hollywoodfl.org) | Florida local government | No automated failures | 0 | 0 |
| [City of Pensacola](https://www.cityofpensacola.com) | Florida local government | 3 rules failed | 12 | 12 |
| [City of Homestead](https://www.cityofhomestead.com) | Florida local government | 2 rules failed | 5 | 5 |
| [City of Alachua](https://www.cityofalachua.com) | Florida local government | 1 rules failed | 8 | 8 |
| [City of Aventura](https://www.cityofaventura.com) | Florida local government | No automated failures | 0 | 0 |
| [City of Bartow](https://bartow.org) | Florida local government | No automated failures | 0 | 0 |
| [City of Belleair](https://townofbelleair.com) | Florida local government | 1 rules failed | 4 | 4 |
| [City of Boynton Beach](https://www.boynton-beach.org) | Florida local government | 3 rules failed | 5 | 5 |
| [City of Callaway](https://cityofcallaway.com) | Florida local government | No automated failures | 0 | 0 |
| [City of Casselberry](https://www.casselberry.org) | Florida local government | 3 rules failed | 9 | 9 |
| [City of Chipley](https://cityofchipley.com) | Florida local government | No automated failures | 0 | 0 |
| [City of Clewiston](https://clewiston-fl.gov) | Florida local government | 1 rules failed | 34 | 34 |
| [City of Cocoa](https://cocoafl.gov) | Florida local government | 5 rules failed | 26 | 26 |
| [City of Cocoabeach](https://cityofcocoabeach.com) | Florida local government | 2 rules failed | 3 | 3 |
| [City of Crestview](https://cityofcrestview.org) | Florida local government | 7 rules failed | 59 | 59 |
| [City of Debary](https://debary.org) | Florida local government | 1 rules failed | 4 | 4 |
| [City of Deerfieldbeach](https://www.deerfield-beach.com) | Florida local government | 3 rules failed | 31 | 31 |
| [City of Deland](https://delandfl.gov) | Florida local government | 1 rules failed | 1 | 1 |
| [City of Edgewater](https://www.cityofedgewater.org) | Florida local government | 4 rules failed | 4 | 4 |
| [City of Deltona](https://deltonafl.gov) | Florida local government | 2 rules failed | 11 | 11 |
| [City of Flaglerbeach](https://cityofflaglerbeach.com) | Florida local government | 1 rules failed | 3 | 3 |
| [City of Fernandinabeach](https://www.fbfl.us) | Florida local government | 1 rules failed | 1 | 1 |
| [City of Florida City](https://www.floridacityfl.gov) | Florida local government | 1 rules failed | 2 | 2 |
| [City of Fort Walton Beach](http://www.fwb.org) | Florida local government | No automated failures | 0 | 0 |
| [City of Hainescity](https://hainescityfl.gov) | Florida local government | 2 rules failed | 5 | 5 |
| [City of Hallandale Beach](https://www.hallandalebeachfl.gov) | Florida local government | 2 rules failed | 3 | 3 |
| [City of Indian Harbour Beach](https://www.indianharbourbeach.gov) | Florida local government | 2 rules failed | 25 | 25 |
| [City of Homestead](https://www.homesteadfl.gov) | Florida local government | 2 rules failed | 5 | 5 |
| [City of Jupiter](https://jupiter.fl.us) | Florida local government | No automated failures | 0 | 0 |
| [City of Indianharbourbeach](https://indianharbourbeach.org) | Florida local government | 1 rules failed | 23 | 23 |
| [City of Lakehamilton](https://townoflakehamilton.com) | Florida local government | No automated failures | 0 | 0 |
| [City of Lakemary](https://lakemaryfl.com) | Florida local government | 1 rules failed | 2 | 2 |
| [City of Lakewales](https://www.lakewalesfl.gov) | Florida local government | 4 rules failed | 6 | 6 |
| [City of Lantana](https://lantana.org) | Florida local government | 2 rules failed | 5 | 5 |
| [City of Longboatkey](https://www.longboatkey.org) | Florida local government | 5 rules failed | 5 | 5 |
| [City of Longwood](https://longwoodfl.org) | Florida local government | 1 rules failed | 1 | 1 |
| [City of Macclenny](https://www.cityofmacclenny.com) | Florida local government | No automated failures | 0 | 0 |
| [City of Maitland](https://maitlandfl.gov) | Florida local government | 3 rules failed | 3 | 3 |
| [City of Margate](https://www.margatefl.com) | Florida local government | 3 rules failed | 9 | 9 |
| [City of Marianna](https://cityofmarianna.com) | Florida local government | 1 rules failed | 20 | 20 |
| [City of Mascotte](https://cityofmascotte.com) | Florida local government | 2 rules failed | 2 | 2 |
| [City of Miami Gardens](https://www.miamigardens-fl.gov) | Florida local government | 7 rules failed | 18 | 18 |
| [City of Milton](https://www.miltonfl.org) | Florida local government | 1 rules failed | 1 | 1 |
| [City of Mountdora](https://www.mountdora.gov) | Florida local government | 3 rules failed | 7 | 7 |
| [City of Niceville](https://cityofniceville.org) | Florida local government | 4 rules failed | 6 | 6 |
| [City of New Smyrna Beach](https://www.cityofnsb.com) | Florida local government | 3 rules failed | 5 | 5 |
| [City of North Miami](https://www.northmiamifl.gov) | Florida local government | 5 rules failed | 11 | 11 |
| [City of Oakland](https://oaklandfl.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of Ocoee](https://ocoee.org) | Florida local government | 1 rules failed | 1 | 1 |
| [City of Opa-locka](https://www.opalockafl.gov) | Florida local government | 3 rules failed | 11 | 11 |
| [City of Panama City](https://www.panamacity.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of Palm Beach Gardens](https://www.pbgfl.gov) | Florida local government | 4 rules failed | 8 | 8 |
| [City of Rockledge](https://cityofrockledge.org) | Florida local government | No automated failures | 0 | 0 |
| [City of Royal Palm Beach](https://www.royalpalmbeachfl.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of Sebastian](https://www.cityofsebastian.org) | Florida local government | 2 rules failed | 2 | 2 |
| [City of Southdaytona](https://www.southdaytona.org) | Florida local government | 4 rules failed | 44 | 44 |
| [City of St. Cloud](https://www.stcloudfl.gov) | Florida local government | No automated failures | 0 | 0 |
| [City of Stuart](https://stuartfl.gov) | Florida local government | 1 rules failed | 1 | 1 |
| [City of Tavares](https://tavaresfl.gov) | Florida local government | 2 rules failed | 8 | 8 |
| [City of Temple Terrace](https://www.templeterrace.gov) | Florida local government | 1 rules failed | 1 | 1 |
| [City of Titusville](https://www.titusville.com) | Florida local government | 2 rules failed | 14 | 14 |
| [City of Umatilla](https://www.umatillafl.org) | Florida local government | No automated failures | 0 | 0 |
| [City of Webster](https://www.webstertx.gov) | Florida local government | No automated failures | 0 | 0 |
| [Levy County](https://levycounty.org) | Florida local government | 2 rules failed | 2 | 2 |
| [City of Wintersprings](https://winterspringsfl.org) | Florida local government | 5 rules failed | 14 | 14 |
| [Village of Wellington](https://www.wellingtonfl.gov) | Florida local government | 4 rules failed | 4 | 4 |
| [Santa Rosa County](https://www.santarosa.fl.gov) | Florida local government | No automated failures | 0 | 0 |
| [Walton County](https://www.mywaltonfl.gov) | Florida local government | 2 rules failed | 10 | 10 |

## Limits

Automated rules find only part of real barriers (keyboard traps, confusing reading order and unclear content need human testers). "No automated failures" does not mean a page is accessible. Each page's evidence file records the exact time, tool versions and a SHA-256 fingerprint of the page so anyone can re-run the check.