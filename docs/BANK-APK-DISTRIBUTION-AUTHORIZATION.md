# BOKER STORE — Bank APK distribution authorization register

## Purpose
Obtain bank-issued Android APK files and explicit written permission for BOKER STORE to host and distribute them directly. A Google Play listing, a developer's public APK mirror, or a page saying "download" is not by itself permission to mirror the binary.

## Request required from each bank
1. Current production APK supplied by the bank or its authorized developer through an official channel.
2. Written authorization naming **BOKER STORE / BOKER PHARMA – IT Department** as an authorized third-party distributor, and explicitly allowing hosting, caching, and direct public downloads from the BOKER STORE domain/CDN.
3. Confirmation of package name, version code/name, supported Android ABIs, minimum Android version, signing-certificate SHA-256, and official release date.
4. Confirmation that updates and emergency withdrawal notices will be provided to BOKER STORE.
5. Brand/icon/description usage approval, if required.

## Bank contacts and initial source review
| App | Institution | Contact channel | Official source | Initial status |
|---|---|---|---|---|
| Bankak | Bank of Khartoum | info@bok.sd | https://bankofkhartoum.com/sudan/digital/bankak/bankak-account | Special restriction: bank security guidance says use Google Store/iOS Store only. Do not mirror unless the bank gives a written exception. |
| Fawry SD | Faisal Islamic Bank | info@fib-sd.com | https://fib-sd.com/ar/services/23 | Official page advertises a download link; verify target ownership and request redistribution permission. |
| O-Cash | Omdurman National Bank | info@onb.com.sd | https://www.onb-sd.com/index/EServices/MobileBanking | Official page mentions Google Play and a direct link; verify the actual destination and obtain written permission. |
| Al Baraka SD | Al Baraka Bank Sudan | info@albaraka.com.sd | https://www.albaraka.com.sd/ | Official page currently points to Google Play; request APK and permission. |
| Hala Plus | National Bank of Sudan | marketing@nbs.sd (verify) | https://nbs.sd/ | Contact requires confirmation; request official APK and permission. |
| Watani | Workers National Bank | marketing@wnb-sd.com (verify) | https://www.wnb-sd.com/ | Contact requires confirmation; request official APK and permission. |
| AMIN Plus | Sudanese Islamic Bank | info@sib.sd | https://sib.sd/ar/Contact | Official site links to Play/App Store; request APK and permission. |
| Edikhark | Savings and Social Development Bank | omda@ssdbank.com (verify); ssdbank.sudan@gmail.com | https://ssdbank.com/ | Request bank-issued APK and written permission. |

## Publication gate
An app remains `pending` in `downloads.json` until all of the following are recorded: written permission evidence, official APK provenance, package/version metadata, file size/MIME, SHA-256, signing-certificate SHA-256, malware scan result, and reviewer approval. Do not activate a download URL before then.

## Security note
Banking APKs are high-risk software. Never use APK aggregator/mirror sites, never re-sign or modify the bank's package, and never publish a binary solely because it can be downloaded publicly.

## Outreach status
No email has been sent as part of this repository change. The contact details above are a preparation list and should be verified against the bank's current official contact directory before sending.
