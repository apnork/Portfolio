/**
 * Professional certifications. Never invent years, IDs or verification links:
 * leave `year` / `url` as null until confirmed and the UI will omit them.
 * Links and years below come from the credential pages themselves (checked 2026-12-09).
 * Credential IDs are deliberately not shown.
 */
export const certifications = [
  { id: 6, name: 'SnowPro Specialty: Gen AI', issuer: 'Snowflake', year: 2026, url: 'https://achieve.snowflake.com/be4d3900-1a26-485e-a6e2-1794ef611b7d#acc.0cws1ZGa' }, // issued 16 Oct 2026
  { id: 1, name: 'SnowPro Core', issuer: 'Snowflake', year: 2025, url: 'https://achieve.snowflake.com/f5be1fed-46be-4570-ba40-48843b9288a7#acc.giv6KGoH' }, // issued 3 Feb 2025
  { id: 2, name: 'Apache Airflow 3 Fundamentals', issuer: 'Astronomer', year: 2026, url: 'https://www.credly.com/badges/0cd4d3f5-ce8d-42d6-953a-5a3892c1d213/public_url' }, // issued 23 Feb 2026
  { id: 3, name: 'Hands-On Essentials: Data Warehouse', issuer: 'Snowflake', year: 2022, url: 'https://www.credly.com/badges/d858343a-e2e0-47ec-8d13-0350294163a3?source=linked_in_profile' }, // issued 27 Jan 2022
  { id: 4, name: 'Core Designer', issuer: 'Dataiku', year: 2024, url: 'https://verify.skilljar.com/c/ot4ffnny2ya9' }, // completed 28 Jan 2024
  // TODO: confirm — not on the 2026-12-09 resume, so there is no credential link. Keep or remove?
  { id: 5, name: 'Advanced Designer', issuer: 'Dataiku', year: 2024, url: null },
];
