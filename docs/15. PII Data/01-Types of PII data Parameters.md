---
sidebar_position: 1
---

# Types of PII Data Parameters

The **Digital Personal Data Protection Act (DPDPA), 2023** represents India's first comprehensive framework dedicated to safeguarding the privacy of individuals in the digital age. This legislation, accompanied by the rules notified on **14th November, 2025**, establishes a structured regime for how organizations, governments, and intermediaries collect, process, store, and share personal data to protect personal data and the need to process such personal data for lawful purposes. Its enactment is a direct response to the exponential growth of India's digital economy and the increasing volume of personal information being processed on digital platforms. By codifying the responsibilities of organizations and the rights of individuals, DPDPA provides a legal foundation to ensure that privacy is not merely aspirational but enforceable.

---

## Necessity for the Law

The necessity for this law arises from several developments over the past decade. India has seen a major rise in data breaches, cyberattacks, and misuse of personal information. These incidents have reduced people's trust in digital services, caused many to face constant spam and harassment, and even led to financial losses for a large number of individuals. In **2017, the Supreme Court of India affirmed the right to privacy as a fundamental right under the Constitution**, placing an obligation on the state to protect individuals from misuse of their personal information. With nearly a billion internet users and an economy increasingly driven by digital services, India could no longer rely on sectoral or ad hoc frameworks. **DPDPA fills this void**, bringing uniformity, accountability, and legal recourse into the realm of data protection.

---

## Global Alignment

The Act and its rules are also designed to position India on the global stage. Comparable frameworks such as the **General Data Protection Regulation (GDPR) 2016** in the European Union and the **California Consumer Privacy Act (CCPA) 2018** in the United States have already set high standards for data governance. Without its own robust system, India risked being excluded from global digital trade conversations, cross-border data transfer agreements, and investor confidence. By enacting DPDPA, India has placed itself in alignment with international norms, assuring foreign investors and trade partners that data originating in India will be governed by transparent and reliable standards.

---

## Purpose of the DPDPA

The purpose of the DPDPA extends beyond regulation. It aims to empower individuals, referred to as **Data Principals**, by granting them meaningful rights over their personal data, including the right to **access, correct, erase, and withdraw consent** at any time. On the organizational side, it obliges **Data Fiduciaries**, including both private corporations and government bodies, to process data lawfully, fairly, and transparently. Special provisions address the protection of children and persons with disabilities, while entities designated as **Significant Data Fiduciaries** are subject to stricter obligations such as audits, **Data Protection Impact Assessments**, and the appointment of dedicated **Data Protection Officers**.

---

## DPDPA vs GDPR Terminologies

| DPDPA Terminology (India) | GDPR Terminology (EU) |
| --- | --- |
| Data Principal | Data Subject |
| Data Fiduciary | Data Controller |
| Data Processor | Data Processor |
| Data Protection Board | Supervisory Authority |
| Consent Manager | *(no direct equivalent)* |
| Significant Data Fiduciary | *(no direct equivalent)* |

The mapping is close but not identical. The DPDPA collapses controller and processor accountability into the Data Fiduciary, has no separate category for "sensitive personal data", and treats all personal data as warranting the same baseline safeguards under Rule 6. That makes **knowing which parameter is personal data** the single most important input to any compliance programme - which is what this page is for.

---

## Implementation

Implementation of the Act is not optional. The DPDP Act Rules were officially released on **14th November 2025**. All organizations across industries are now required to align their operations with these rules. The implementation timeline for organizations is **18 months** from the date of release, while **Consent Managers** must comply within **12 months**. For some, this will mean redesigning customer onboarding flows to ensure explicit and informed consent; for others, it will mean investing in encryption, access control, breach notification mechanisms, and governance structures. Failure to comply carries significant consequences, including penalties of up to **₹250 crore**. Conversely, timely compliance will enhance consumer trust, provide a competitive advantage, and mitigate legal and financial risks.

---

## DPDPA Rules Enforcement Timelines

| Effective Sections | Timeline | Approximate Date | Description |
| --- | --- | --- | --- |
| Section 1(2), Section 2, Sections 18-26, 35, 38-43, Sections 44(1) & 44(3) | On Gazette Publication | 14 November 2025 | Foundational provisions including definitions, duties, administrative powers, and governance structure take effect immediately. |
| Section 6(9), Section 27(1)(d) | +12 Months from Publication | 14 November 2026 | Obligations for Consent Managers and specific duties related to data transfer, reporting, and operational readiness become enforceable. |
| Sections 3-5, Sections 6(1-8,10), Sections 7-17, Sections 28-34, 36, 37, Section 44(2) | +18 Months from Publication | 14 May 2027 | Core compliance obligations for organizations: consent, notice, processing rules, data principal rights, security safeguards, breach notification, grievance mechanisms, governance, and Significant Data Fiduciary requirements become mandatory. |

---

## Core Essence

At its core, the DPDPA is a response to the digital transformation of India's economy and society. It is both a protective shield for individuals and a trust-building mechanism for businesses. By setting clear rules, creating a dedicated regulatory body in the form of the Data Protection Board, and aligning India with international best practices, the Act is not merely a law but a cornerstone for India's secure digital future.

---

## From the PDF to personal data

The source PDF lists **3,823 field occurrences** across **68 applications**. This page is a curated subset: it includes only field names that point clearly to data about an identifiable person. Field names alone do not prove that a value is collected or stored. Technical keys, authentication secrets, workflow names and ambiguous fields are not counted as PII here.

The DPDPA defines personal data as data about an individual identifiable by or in relation to that data. Accordingly, a trip or account ID is included only where it links to a person. **PII** and **SPII** below are practical risk labels; SPII is not a separate statutory category in the DPDPA. [DPDP Act, section 2(t)](https://www.meity.gov.in/static/uploads/2024/02/Digital-Personal-Data-Protection-Act-2023.pdf#page=3)

The table has **one row per kind of personal data**. The PDF’s exact field spellings are grouped under that row in the [curated master list](./02-PII%20Parameter%20Master%20List.mdx). A generic key such as `aadhaar` is not silently treated as a number, photo or document; its value must be checked in the application before classification.

## Using the regexes

The **Detection regex** column contains one PCRE2 pattern per item (`rg -nP`). Most patterns match a data value. For city, diagnosis, messages and search queries, the pattern matches an observed field name together with a quoted JSON or JavaScript value. Matches are candidates: confirm their context and run applicable checksums.

```bash
rg -nP '(?i)(?<![A-Z0-9])[A-Z]{3}P[A-Z]\d{4}[A-Z](?![A-Z0-9])' src/
```

## Curated PII and SPII data items

**49 data items** across **11 categories**; **314 exact PDF field spellings** retained. The counts describe this curated list, not the whole PDF.

### Aadhaar

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 1 | **Aadhaar number**<br/>`AADHAAR_INPUT_DIGITS`, `aadhaar_no`, `AADHAAR_NUMBER`, `aadhaar_number` *and 5 more in the master list* | SPII | The 12-digit identity number assigned to an individual by UIDAI. The pattern finds candidates; validate the checksum before treating a hit as an Aadhaar number. | `(?<!\d)[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}(?!\d)` |
| 2 | **Name linked to Aadhaar**<br/>`aadhaarName` | PII | The individual’s name as recorded for an Aadhaar-linked identity record. | `^(?:[A-Z][a-z]{1,20}\|[A-Z]{2,20})(?:\s+(?:[A-Z]\.?\|[A-Z][a-z]{1,20}\|[A-Z]{2,20})){1,3}$` |
| 3 | **Address linked to Aadhaar**<br/>`aadhaarAddress`, `aadhar_address` | PII | The individual’s residential address in an Aadhaar-linked record. | `(?i)\b[SDWCH]/O\b[^\n]{5,200}?(?<!\d)(?:1[1-9]\|[2-9]\d)\d\s?\d{3}(?!\d)` |
| 4 | **Mobile number linked to Aadhaar**<br/>`aadhaarMobileNumber` | PII | The contact number associated with the individual’s Aadhaar record; the pattern covers Indian mobile formats only. | `(?<![\d+])(?:(?:\+\|00)?91[\s-]?\|0)?[6-9]\d{4}[\s-]?\d{5}(?!\d)` |
| 5 | **Aadhaar photograph**<br/>`aadhaarPhoto`, `aadhar_photo`, `aadharPhoto` | PII | The face photograph associated with an Aadhaar record; inspect image content and storage context. | `(?i)(?:data:image/(?:jpe?g\|png\|webp\|heic);base64,[A-Za-z0-9+/=]{20,}\|(?<![A-Za-z0-9+/])(?:/9j/\|iVBORw0KGgo\|UklGR)[A-Za-z0-9+/=]{100,})` |
| 6 | **Aadhaar QR payload**<br/>`aadhaarQR` | SPII | QR payload containing Aadhaar identity information; a field name alone cannot establish which elements are encoded. | `(?i)<PrintLetterBarcodeData\b[^>]*\buid\s*=\s*["\x27]?\d{12}` |
| 7 | **Aadhaar document**<br/>`AadhaarCard` | SPII | A copy of the Aadhaar card that can contain the number, photograph, name and address. | `(?i)\bUIDAI\b\|unique identification authority of india\|आधार\|मेरा आधार` |

### PAN

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 8 | **PAN number**<br/>`KEY_PAN_NUMBER`, `KEY_USER_PAN_NUMBER`, `PAN`, `pan` *and 4 more in the master list* | SPII | The individual’s Permanent Account Number used for tax and financial identification. | `(?i)(?<![A-Z0-9])[A-Z]{3}P[A-Z]\d{4}[A-Z](?![A-Z0-9])` |

### ABHA

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 9 | **ABHA address**<br/>`ABHA_ADDRESS`, `abhaAddress` | SPII | A health-account address associated with an individual; confirm the issued address in context. | `(?i)(?<![\w.@-])[a-z0-9][a-z0-9._]{2,30}@abdm(?![\w.@])` |

### Personal identity

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 10 | **Full name**<br/>`FULL_NAME`, `full_name`, `FullName`, `fullName` *and 1 more in the master list* | PII | A person’s complete name, directly identifying when used with an account or record. | `^(?:[A-Z][a-z]{1,20}\|[A-Z]{2,20})(?:\s+(?:[A-Z]\.?\|[A-Z][a-z]{1,20}\|[A-Z]{2,20})){1,3}$` |
| 11 | **Given name**<br/>`FIRST_NAME`, `first_name`, `FirstName`, `firstName` *and 2 more in the master list* | PII | The first or given part of a person’s name. | `(?i)^[a-z][a-z'.-]{1,30}$` |
| 12 | **Family name**<br/>`family_name`, `LAST_NAME`, `last_name`, `LastName` *and 2 more in the master list* | PII | The last, family or surname portion of a person’s name. | `(?i)^[a-z][a-z'.-]{1,30}$` |
| 13 | **Parent or nominee name**<br/>`beneficiary_name`, `NOMINEE_NAME`, `nomineeName` | PII | The name of another identifiable person, such as a parent, nominee or beneficiary. | `^(?:[A-Z][a-z]{1,20}\|[A-Z]{2,20})(?:\s+(?:[A-Z]\.?\|[A-Z][a-z]{1,20}\|[A-Z]{2,20})){1,3}$` |
| 14 | **Username or account handle**<br/>`profileName`, `USER_NAME`, `user_name`, `userName` *and 1 more in the master list* | PII | A public or account-specific handle that identifies a person within a service. | `^@?[A-Za-z0-9](?:[A-Za-z0-9._-]{1,28}[A-Za-z0-9])?$` |
| 15 | **Date of birth**<br/>`birth_date`, `BIRTHDATE`, `birthDate`, `birthdate` *and 9 more in the master list* | PII | A person’s birth date; generic date regexes cannot distinguish it from other dates. | `(?i)(?<!\d)(?:(?:0?[1-9]\|[12]\d\|3[01])[-/. ](?:0?[1-9]\|1[0-2])[-/. ](?:19\|20)\d{2}\|(?:19\|20)\d{2}-(?:0[1-9]\|1[0-2])-(?:0[1-9]\|[12]\d\|3[01])\|(?:0?[1-9]\|[12]\d\|3[01])[- ]?(?:jan\|feb\|mar\|apr\|may\|jun\|jul\|aug\|sep\|oct\|nov\|dec)[a-z]*[- ,.]*(?:19\|20)\d{2})(?!\d)` |
| 16 | **Gender**<br/>`GENDER`, `gender`, `user_gender` | PII | The gender or sex attribute recorded about an individual. | `(?i)^\s*(?:m\|f\|male\|female\|man\|woman\|transgender\|trans(?:man\|woman)?\|non[- ]?binary\|other\|others\|prefer not to say)\s*$` |
| 17 | **Person photograph**<br/>`PROFILE_PIC`, `profile_pic`, `profile_picture`, `profilePic` *and 2 more in the master list* | PII | A profile photograph or selfie depicting an identifiable person. It becomes biometric data if processed for unique identification. | `(?i)(?:data:image/(?:jpe?g\|png\|webp\|heic);base64,[A-Za-z0-9+/=]{20,}\|(?<![A-Za-z0-9+/])(?:/9j/\|iVBORw0KGgo\|UklGR)[A-Za-z0-9+/=]{100,})` |

### Contact information

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 18 | **Email address**<br/>`account_info_email`, `contact_email`, `contactEmail`, `CUSTOMER_EMAIL` *and 26 more in the master list* | PII | An address used to contact or identify a person; the pattern finds address-shaped values. | `(?i)(?<![A-Z0-9._%+-])[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}(?![A-Z0-9.-])` |
| 19 | **Mobile or telephone number**<br/>`beneficiary_mobile_number`, `BENEFICIARY_PHONE`, `beneficiary_phone_number`, `contact_number` *and 17 more in the master list* | PII | A person’s telephone number. The pattern finds Indian mobile numbers; other countries and landlines need manual review. | `(?<![\d+])(?:(?:\+\|00)?91[\s-]?\|0)?[6-9]\d{4}[\s-]?\d{5}(?!\d)` |
| 20 | **Street or full postal address**<br/>`address`, `address_full`, `address_line`, `address_line1` *and 20 more in the master list* | PII | A delivery or residence address associated with an individual; inspect structure and context. | `(?i)(?:\b(?:flat\|house\|plot\|door\|shop\|room\|h\.?\s?no\.?\|building\|bldg\|wing)\b\.?\s*(?:no\.?\|#\|-)?\s*[A-Za-z]?\d[\w/-]*\|\b\d{1,4}[A-Za-z]?(?:/[A-Za-z0-9]+)?\s*,?\s+[A-Za-z0-9 .,'/-]{2,60}\b(?:road\|rd\|street\|st\|lane\|marg\|nagar\|colony\|sector\|society\|apartments?\|chowk\|layout\|extension\|cross\|main)\b)` |
| 21 | **Postal code**<br/>`address_pin_code`, `address_postal_code`, `address_zip`, `addressZip` | PII | The postal part of an individual’s address; a six-digit pattern alone would produce many false positives. | `(?<!\d)(?:1[1-9]\|[2-9]\d)\d[ ]?\d{3}(?!\d)` |
| 22 | **City or region**<br/>`address_city`, `address_country`, `address_state`, `addressCity` *and 4 more in the master list* | PII | City, state, district or region when stored as part of a person’s address or profile. | `(?i)(?<![A-Za-z0-9_$])["\x27]?(?:address_country\|addressLocality\|addressCountry\|address_state\|addressRegion\|address_city\|addressState\|addressCity)["\x27]?\s*[:=]\s*(?<q>["\x27])(?<value>(?:\\.\|(?!\k<q>)[^\\\r\n]){1,1000})\k<q>` |

### Payment and banking

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 23 | **Payment card number**<br/>`CARD_NUMBER`, `card_number`, `CardNumber`, `cardNumber` *and 3 more in the master list* | SPII | The primary account number printed on a payment card; validate length and Luhn checksum in context. | `(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)` |
| 24 | **Card security code**<br/>`card_cvv`, `cardCvv`, `CVV`, `cvv` | SPII | CVV or CVC printed on a card; a three or four digit value is not distinctive enough for a standalone regex. | `^\d{3,4}$` |
| 25 | **Bank account number**<br/>`BANK_ACCOUNT_NUMBER`, `bank_account_number`, `bankAccountNo` | SPII | A personal bank account number; formats vary by bank and cannot be reliably isolated by regex alone. | `(?<!\d)\d{9,18}(?!\d)` |
| 26 | **Bank account holder name**<br/>`account_holder_name`, `BANK_ACCOUNT_NAME`, `bankAccountName` | PII | The named holder of a financial account. | `^(?:[A-Z][a-z]{1,20}\|[A-Z]{2,20})(?:\s+(?:[A-Z]\.?\|[A-Z][a-z]{1,20}\|[A-Z]{2,20})){1,3}$` |
| 27 | **UPI payment address**<br/>`arg_payee_upi_id`, `beneficery_upi_id`, `UPI_ID`, `upi_id` *and 3 more in the master list* | SPII | A UPI virtual payment address or UPI ID linked to an individual; confirm the payment handle in context. | `(?i)(?<![\w.@+-])[a-z0-9][a-z0-9._-]{1,48}@[a-z]{2,20}(?![\w.@])` |
| 28 | **Transaction reference**<br/>`payment_id`, `TRANSACTION_ID`, `transaction_id`, `transactionID` *and 3 more in the master list* | PII | A payment or transfer identifier that links to a person’s transaction history. | `(?i)(?<![A-Za-z0-9])(?:trip\|ride\|booking\|bkg\|order\|ord\|txn\|trx\|utr\|pay\|pmt\|ref)[-_]?(?=[A-Za-z0-9]*\d)[A-Za-z0-9]{6,32}(?![A-Za-z0-9])` |
| 29 | **Income or salary amount**<br/>`annual_income`, `fixed_income`, `income`, `netIncome` | SPII | A recorded income or salary amount attributable to an individual. | `(?i)(?:(?:₹\|\brs\.?\|\binr)\s?(?:\d{1,2}(?:,\d{2})*,\d{3}\|\d{1,3}(?:,\d{3})+\|\d+)(?:\.\d{1,2})?(?:\s?(?:lpa\|lakhs?\|lacs?\|crores?\|cr\|k)\b)?\|\b\d+(?:\.\d+)?\s?(?:lpa\|lakhs? per annum)\b)` |

### Children

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 30 | **Child email address**<br/>`child_login_email` | PII | An email address associated with a child’s account. | `(?i)(?<![A-Z0-9._%+-])[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}(?![A-Z0-9.-])` |
| 31 | **Child date of birth**<br/>`kid_birthday` | PII | A child’s birth date, which also establishes whether child-specific duties apply. | `(?i)(?<!\d)(?:(?:0?[1-9]\|[12]\d\|3[01])[-/. ](?:0?[1-9]\|1[0-2])[-/. ](?:19\|20)\d{2}\|(?:19\|20)\d{2}-(?:0[1-9]\|1[0-2])-(?:0[1-9]\|[12]\d\|3[01])\|(?:0?[1-9]\|[12]\d\|3[01])[- ]?(?:jan\|feb\|mar\|apr\|may\|jun\|jul\|aug\|sep\|oct\|nov\|dec)[a-z]*[- ,.]*(?:19\|20)\d{2})(?!\d)` |

### Health data

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 32 | **Blood glucose result**<br/>`average_blood_glucose`, `avg_glucose`, `blood_glucose`, `blood_glucose_average` *and 3 more in the master list* | SPII | A glucose measurement or result tied to a person; exclude targets, tracking flags and device settings. | `(?i)(?<![\d.])\d{1,3}(?:\.\d{1,2})?\s?(?:mg\s?/\s?dl\|mmol\s?/\s?l)\b` |
| 33 | **Blood pressure result**<br/>`blood_pressure` | SPII | A person’s systolic or diastolic blood-pressure measurement. | `(?i)(?<!\d)(?:[6-9]\d\|1\d{2}\|2\d{2})\s?/\s?(?:4\d\|[5-9]\d\|1[0-4]\d)(?:\s?mm\s?hg)?(?!\d)` |
| 34 | **Heart rate result**<br/>`averageHeartRate`, `avg_heart_rate`, `current_day_resting_heart_rate`, `heart_rate` *and 2 more in the master list* | SPII | A measured heart rate or resting heart rate associated with a person. | `(?i)(?<!\d)(?:[3-9]\d\|1\d{2}\|2[0-4]\d)\s?(?:bpm\|beats?\s?/\s?min(?:ute)?)\b` |
| 35 | **Body measurement**<br/>`current_weight`, `height`, `weight` | SPII | A person’s recorded height, weight or body-mass index. | `(?i)(?<![\d.])\d{2,3}(?:\.\d{1,2})?\s?(?:kgs?\|kilograms?\|lbs?\|pounds?)\b` |
| 36 | **Medical diagnosis or allergy**<br/>`diagnosis` | SPII | A recorded condition, diagnosis or allergy belonging to a patient. | `(?i)(?<![A-Za-z0-9_$])["\x27]?(?:diagnosis)["\x27]?\s*[:=]\s*(?<q>["\x27])(?<value>(?:\\.\|(?!\k<q>)[^\\\r\n]){1,1000})\k<q>` |
| 37 | **Prescription or medication**<br/>`erx_medicines`, `prescription`, `prescriptions` | SPII | Medicines or prescriptions recorded for an identifiable patient. | `(?i)\b\d+(?:\.\d+)?\s?(?:mg\|mcg\|µg\|ml\|iu\|g)\b` |
| 38 | **Sleep result**<br/>`sleep_duration`, `sleep_time` | SPII | Sleep duration or recorded sleep outcome attributed to an individual. | `(?i)(?<![\d:])(?:\d{1,2}\s?(?:h\|hr\|hrs\|hours?)\s?(?:\d{1,2}\s?(?:m\|min\|mins\|minutes?))?\|\d{1,2}:[0-5]\d(?::[0-5]\d)?)(?![\d:])` |

### Location and movement

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 39 | **Latitude**<br/>`address_latitude`, `dropoff_lat`, `GPSLatitude`, `gpsLatitude` *and 5 more in the master list* | PII | The north-south coordinate of a person’s position when attached to their record or trip. | `(?<![\d.])[-+]?(?:[0-8]?\d\.\d{4,}\|90\.0{4,})(?!\d)` |
| 40 | **Longitude**<br/>`address_longitude`, `dropoff_lng`, `dropoff_long`, `GPSLongitude` *and 5 more in the master list* | PII | The east-west coordinate of a person’s position when attached to their record or trip. | `(?<![\d.])[-+]?(?:1[0-7]\d\.\d{4,}\|[1-9]?\d\.\d{4,}\|180\.0{4,})(?!\d)` |
| 41 | **Pickup or drop-off location**<br/>`dropoff_location`, `dropoffLocation`, `pickup_location`, `pickupLocation` | PII | A location in an identifiable person’s journey; place labels need contextual review. | `(?<![\d.])[-+]?(?:[0-8]?\d\.\d{4,}\|90\.0{4,})\s*[,;/ ]\s*[-+]?(?:1[0-7]\d\.\d{4,}\|[1-9]?\d\.\d{4,}\|180\.0{4,})(?!\d)` |
| 42 | **Trip identifier**<br/>`active_trip_id`, `ring_trip_id`, `sf_trip_id`, `trip_id` *and 1 more in the master list* | PII | A trip reference that becomes personal when joined to a rider or driver record. | `(?i)(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])` |
| 43 | **Vehicle registration number**<br/>`vehicle_number`, `vehicleNumber` | PII | A registration number that can identify the vehicle owner or driver through linked records. | `(?i)(?<![A-Z0-9])(?:[A-Z]{2}[ -]?\d{1,2}[ -]?[A-Z]{1,3}[ -]?\d{4}\|\d{2}[ -]?BH[ -]?\d{4}[ -]?[A-Z]{1,2})(?![A-Z0-9])` |

### Linked identifiers

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 44 | **User or customer ID**<br/>`account_id`, `AccountId`, `accountId`, `customer_id` *and 16 more in the master list* | PII | An account identifier that singles out a user in the application; treat as personal when linked to the account record. | `(?i)(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])` |
| 45 | **Device ID**<br/>`advertising_id`, `advertisingId`, `advertisingid`, `af_device_id` *and 12 more in the master list* | PII | A persistent device identifier used to link activity to an individual or account; formats vary across platforms. | `(?i)(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])` |
| 46 | **IP address**<br/>`IP_ADDRESS`, `ip_address`, `ip_addresses`, `IPAddress` *and 3 more in the master list* | PII | A network address recorded with a user’s activity. The pattern covers IPv4; inspect IPv6 separately. | `(?<![\d.])(?:(?:25[0-5]\|2[0-4]\d\|1\d{2}\|[1-9]?\d)\.){3}(?:25[0-5]\|2[0-4]\d\|1\d{2}\|[1-9]?\d)(?!\d\|\.\d)` |
| 47 | **Order or booking ID**<br/>`af_order_id`, `BOOKING_ID`, `booking_id`, `bookingId` *and 7 more in the master list* | PII | A purchase or reservation reference that links to the individual’s order or travel record. | `(?i)(?<![0-9a-f])[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?![0-9a-f])` |

### Communications and work

| Sr. No. | Data item and PDF field examples | PII / SPII | Description | Detection regex |
| --- | --- | --- | --- | --- |
| 48 | **Personal message content**<br/>`email_body`, `emailBody`, `MESSAGE_CONTENT`, `message_content` *and 1 more in the master list* | PII | The contents of a message sent or received by an identifiable person; inspect text for further sensitive data. | `(?i)(?<![A-Za-z0-9_$])["\x27]?(?:MESSAGE_CONTENT\|message_content\|messageContent\|email_body\|emailBody)["\x27]?\s*[:=]\s*(?<q>["\x27])(?<value>(?:\\.\|(?!\k<q>)[^\\\r\n]){1,1000})\k<q>` |
| 49 | **Personal search query**<br/>`SEARCH_QUERY`, `search_query`, `SearchQuery`, `searchQuery` | PII | A search query recorded with a user or account and potentially revealing their interests. | `(?i)(?<![A-Za-z0-9_$])["\x27]?(?:SEARCH_QUERY\|search_query\|SearchQuery\|searchQuery)["\x27]?\s*[:=]\s*(?<q>["\x27])(?<value>(?:\\.\|(?!\k<q>)[^\\\r\n]){1,1000})\k<q>` |

## Scope and limitations

- The PDF is an inventory of *field names*, not sample values. Inclusion is based on a specific personal-data meaning in the name and must be checked against the application schema.
- OTPs, passwords, tokens, session identifiers, workflow flags, counters, generic files, app metadata and unverified names are outside this PII list. They may still need security controls.
- Value regexes have false positives and do not validate ownership, context or checksum. Data types without a distinctive value format require manual review.
- Linked identifiers, location, health and communication records are personal data only when associated with an identifiable individual.
