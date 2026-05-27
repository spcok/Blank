import { z } from 'zod';

// --- 1. CORE HUSBANDRY ---

export const animalSchema = z.object({
  id: z.string().uuid(),
  entity_type: z.string(),
  parent_mob_id: z.string().uuid().nullable().optional(),
  census_count: z.number().int(),
  name: z.string().nullable().optional(),
  species: z.string().nullable().optional(),
  latin_name: z.string().nullable().optional(),
  category: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  image_url: z.string().nullable().optional(),
  distribution_map_url: z.string().nullable().optional(),
  hazard_rating: z.string().nullable().optional(),
  is_venomous: z.boolean(),
  weight_unit: z.string(),
  flying_weight_g: z.number().nullable().optional(),
  winter_weight_g: z.number().nullable().optional(),
  average_target_weight: z.number().nullable().optional(),
  date_of_birth: z.string().nullable().optional(),
  is_dob_unknown: z.boolean(),
  gender: z.string().nullable().optional(),
  microchip_id: z.string().nullable().optional(),
  ring_number: z.string().nullable().optional(),
  has_no_id: z.boolean(),
  red_list_status: z.string(),
  description: z.string().nullable().optional(),
  special_requirements: z.string().nullable().optional(),
  critical_husbandry_notes: z.string().nullable().optional(),
  ambient_temp_only: z.boolean(),
  target_day_temp_c: z.number().nullable().optional(),
  target_night_temp_c: z.number().nullable().optional(),
  water_tipping_temp: z.number().nullable().optional(),
  target_humidity_min_percent: z.number().nullable().optional(),
  target_humidity_max_percent: z.number().nullable().optional(),
  misting_frequency: z.string().nullable().optional(),
  acquisition_date: z.string().nullable().optional(),
  acquisition_type: z.string().nullable().optional(),
  origin: z.string().nullable().optional(),
  origin_location: z.string().nullable().optional(),
  lineage_unknown: z.boolean(),
  sire_id: z.string().uuid().nullable().optional(),
  dam_id: z.string().uuid().nullable().optional(),
  is_boarding: z.boolean(),
  is_quarantine: z.boolean(),
  display_order: z.number().int(),
  archived: z.boolean(),
  archive_reason: z.string().nullable().optional(),
  archive_type: z.string().nullable().optional(),
  archived_at: z.string().nullable().optional(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
  sign_content: z.string().nullable().optional(),
});
export type Animal = z.infer<typeof animalSchema>;

export const feedingScheduleSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid(),
  scheduled_date: z.string(),
  food_type: z.string(),
  quantity: z.number(),
  calci_dust: z.boolean(),
  additional_notes: z.string().nullable().optional(),
  is_completed: z.boolean(),
  completed_at: z.string().nullable().optional(),
  completed_by: z.string().uuid().nullable().optional(),
  next_feed_date: z.string().nullable().optional(),
  interval_days: z.number().int().nullable().optional(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
  feed_not_required: z.boolean().nullable().optional(),
});
export type FeedingSchedule = z.infer<typeof feedingScheduleSchema>;

// --- 2. CLINICAL & MEDICAL LOGGING ---

export const clinicalScheduleSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid(),
  schedule_type: z.string(),
  medication_name: z.string(),
  dosage: z.string(),
  route: z.string(),
  start_date: z.string(),
  end_date: z.string().nullable().optional(),
  frequency: z.string(),
  status: z.string(),
  assigned_to: z.string().uuid().nullable().optional(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid(),
  modified_by: z.string().uuid(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type ClinicalSchedule = z.infer<typeof clinicalScheduleSchema>;

export const clinicalRecordSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid(),
  record_type: z.string(),
  record_date: z.string(),
  soap_subjective: z.string(),
  soap_objective: z.string(),
  soap_assessment: z.string(),
  soap_plan: z.string(),
  weight_grams: z.number(),
  conductor_role: z.string(),
  conducted_by: z.string().uuid(),
  external_vet_name: z.string().nullable().optional(),
  external_vet_clinic: z.string().nullable().optional(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid(),
  modified_by: z.string().uuid(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type ClinicalRecord = z.infer<typeof clinicalRecordSchema>;

export const clinicalAttachmentSchema = z.object({
  id: z.string().uuid(),
  record_id: z.string().uuid(),
  file_name: z.string(),
  file_type: z.string(),
  file_url: z.string(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid(),
  created_at: z.string(),
});
export type ClinicalAttachment = z.infer<typeof clinicalAttachmentSchema>;

export const medicationLogSchema = z.object({
  id: z.string().uuid(),
  schedule_id: z.string().uuid(),
  animal_id: z.string().uuid(),
  administered_at: z.string(),
  status: z.string(),
  notes: z.string().nullable().optional(),
  administered_by: z.string().uuid(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid(),
  modified_by: z.string().uuid(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type MedicationLog = z.infer<typeof medicationLogSchema>;

export const isolationLogSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid(),
  isolation_type: z.string(),
  start_date: z.string(),
  end_date: z.string().nullable().optional(),
  location: z.string(),
  reason_notes: z.string(),
  status: z.string(),
  authorized_by: z.string().uuid(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid(),
  modified_by: z.string().uuid(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type IsolationLog = z.infer<typeof isolationLogSchema>;

// --- 3. DAILY LOGS, ROUNDS & INCIDENTS ---

export const dailyLogSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid(),
  log_type: z.string(),
  log_date: z.string(),
  notes: z.string().nullable().optional(),
  weight_grams: z.number().nullable().optional(),
  weight_unit: z.string().nullable().optional(),
  basking_temp_c: z.number().nullable().optional(),
  cool_temp_c: z.number().nullable().optional(),
  temperature_c: z.number().nullable().optional(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
  weight_not_required: z.boolean().nullable().optional(),
  feed_details: z.unknown().nullable().optional(),
});
export type DailyLog = z.infer<typeof dailyLogSchema>;

export const dailyRoundsSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid(),
  date: z.string(),
  shift: z.string(),
  section: z.string().nullable().optional(),
  is_alive: z.boolean(),
  water_checked: z.boolean(),
  locks_secured: z.boolean(),
  animal_issue_note: z.string().nullable().optional(),
  general_section_note: z.string().nullable().optional(),
  completed_by: z.string().uuid(),
  completed_at: z.string(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type DailyRounds = z.infer<typeof dailyRoundsSchema>;

export const incidentSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  incident_date: z.string(),
  incident_type: z.string(),
  severity: z.string(),
  location: z.string(),
  description: z.string(),
  immediate_action_taken: z.string().nullable().optional(),
  animal_involved: z.boolean(),
  first_aid_required: z.boolean(),
  root_cause_analysis: z.string().nullable().optional(),
  prevention_action: z.string().nullable().optional(),
  investigation_status: z.string(),
  investigation_officer_id: z.string().uuid().nullable().optional(),
  is_deleted: z.boolean(),
  created_at: z.string(),
  modified_at: z.string(),
});
export type Incident = z.infer<typeof incidentSchema>;

export const firstAidLogSchema = z.object({
  id: z.string().uuid(),
  incident_id: z.string().uuid().nullable().optional(),
  person_involved_name: z.string(),
  incident_date: z.string(),
  person_type: z.string(),
  location: z.string(),
  what_happened: z.string(),
  injury_details: z.string(),
  provided_aid: z.string(),
  witnesses: z.string().nullable().optional(),
  animal_involved: z.boolean(),
  is_riddor_reportable: z.boolean(),
  outcome: z.string().nullable().optional(),
  first_aider_id: z.string().uuid().nullable().optional(),
  is_deleted: z.boolean(),
  created_at: z.string(),
  modified_at: z.string(),
});
export type FirstAidLog = z.infer<typeof firstAidLogSchema>;

// --- 4. LOGISTICS & MOVEMENTS ---

export const internalMovementSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid().nullable().optional(),
  movement_date: z.string(),
  from_location: z.string().nullable().optional(),
  to_location: z.string(),
  reason_notes: z.string().nullable().optional(),
  moved_by: z.string().uuid().nullable().optional(),
  is_deleted: z.boolean().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
});
export type InternalMovement = z.infer<typeof internalMovementSchema>;

export const externalTransferSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid().nullable().optional(),
  transfer_type: z.string(),
  transfer_date: z.string(),
  entity_name: z.string(),
  contact_details: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
  authorized_by: z.string().uuid().nullable().optional(),
  is_deleted: z.boolean().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
});
export type ExternalTransfer = z.infer<typeof externalTransferSchema>;

// --- 5. WORKFORCE & ROSTERS ---

export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().nullable().optional(),
  name: z.string().nullable().optional(),
  initials: z.string().nullable().optional(),
  role: z.string().nullable().optional(),
  is_deleted: z.boolean(),
  created_at: z.string(),
  phone: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  signature_url: z.string().nullable().optional(),
  pin: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
  cv_url: z.string().nullable().optional(),
  emergency_contact_name: z.string().nullable().optional(),
  emergency_contact_phone: z.string().nullable().optional(),
  start_date: z.string().nullable().optional(),
  hr_notes: z.string().nullable().optional(),
  avatar_url: z.string().nullable().optional(),
  dob: z.string().nullable().optional(),
  end_date: z.string().nullable().optional(),
  is_active: z.boolean(),
  requires_password_change: z.boolean(),
});
export type User = z.infer<typeof userSchema>;

export const shiftSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid().nullable().optional(),
  start_time: z.string(),
  end_time: z.string(),
  assigned_area: z.string().nullable().optional(),
  is_deleted: z.boolean().nullable().optional(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
});
export type Shift = z.infer<typeof shiftSchema>;

export const shiftPatternSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid().nullable().optional(),
  monday: z.boolean().nullable().optional(),
  tuesday: z.boolean().nullable().optional(),
  wednesday: z.boolean().nullable().optional(),
  thursday: z.boolean().nullable().optional(),
  friday: z.boolean().nullable().optional(),
  saturday: z.boolean().nullable().optional(),
  sunday: z.boolean().nullable().optional(),
  start_time: z.string(),
  end_time: z.string(),
  assigned_area: z.string().nullable().optional(),
  is_deleted: z.boolean().nullable().optional(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
});
export type ShiftPattern = z.infer<typeof shiftPatternSchema>;

export const timesheetSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid().nullable().optional(),
  shift_date: z.string(),
  clock_in_time: z.string(),
  clock_out_time: z.string().nullable().optional(),
  status: z.string(),
  notes: z.string().nullable().optional(),
  auto_clocked_out: z.boolean(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type Timesheet = z.infer<typeof timesheetSchema>;

export const leaveRequestSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid().nullable().optional(),
  start_date: z.string(),
  end_date: z.string(),
  status: z.string(),
  reviewed_by: z.string().uuid().nullable().optional(),
  notes: z.string().nullable().optional(),
  is_deleted: z.boolean().nullable().optional(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string().nullable().optional(),
  updated_at: z.string().nullable().optional(),
});
export type LeaveRequest = z.infer<typeof leaveRequestSchema>;

// --- 6. TASKS & MAINTENANCE ---

export const taskSchema = z.object({
  id: z.string().uuid(),
  animal_id: z.string().uuid().nullable().optional(),
  title: z.string(),
  description: z.string().nullable().optional(),
  assigned_to: z.string().uuid().nullable().optional(),
  due_date: z.string().nullable().optional(),
  task_type: z.string().nullable().optional(),
  status: z.string().nullable().optional(),
  completed_at: z.string().nullable().optional(),
  completed_by: z.string().uuid().nullable().optional(),
  location: z.string().nullable().optional(),
  priority: z.string(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type Task = z.infer<typeof taskSchema>;

export const maintenanceTicketSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable().optional(),
  category: z.string(),
  status: z.string(),
  priority: z.string(),
  location: z.string(),
  equipment_tag: z.string().nullable().optional(),
  assigned_to: z.string().uuid().nullable().optional(),
  reported_by: z.string().uuid().nullable().optional(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type MaintenanceTicket = z.infer<typeof maintenanceTicketSchema>;

export const operationalListSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable().optional(),
  category: z.string().nullable().optional(),
  is_deleted: z.boolean(),
  created_by: z.string().uuid().nullable().optional(),
  modified_by: z.string().uuid().nullable().optional(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type OperationalList = z.infer<typeof operationalListSchema>;

export const safetyDrillSchema = z.object({
  id: z.string().uuid(),
  drill_date: z.string(),
  drill_type: z.string(),
  scenario_description: z.string(),
  areas_involved: z.string(),
  duration_seconds: z.number().int(),
  roll_call_completed: z.boolean(),
  issues_observed: z.string().nullable().optional(),
  corrective_actions: z.string().nullable().optional(),
  status: z.string(),
  conducted_by: z.string().uuid().nullable().optional(),
  is_simulation: z.boolean(),
  is_deleted: z.boolean(),
  created_at: z.string(),
  modified_at: z.string(),
});
export type SafetyDrill = z.infer<typeof safetyDrillSchema>;

// --- 7. CONFIGURATION & COMPLIANCE ---

export const zlaDocumentSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  category: z.string(),
  file_url: z.string(),
  upload_date: z.string(),
  is_deleted: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
  _modified: z.string().nullable().optional(),
});
export type ZlaDocument = z.infer<typeof zlaDocumentSchema>;

export const organisationSchema = z.object({
  id: z.string().uuid(),
  org_name: z.string(),
  logo_url: z.string().nullable().optional(),
  contact_email: z.string().nullable().optional(),
  contact_phone: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  zla_license_number: z.string().nullable().optional(),
  official_website: z.string().nullable().optional(),
  adoption_portal: z.string().nullable().optional(),
  is_deleted: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
});
export type Organisation = z.infer<typeof organisationSchema>;

export const rolePermissionSchema = z.object({
  id: z.string().uuid(),
  role: z.string(),
  permission: z.string(),
});
export type RolePermission = z.infer<typeof rolePermissionSchema>;