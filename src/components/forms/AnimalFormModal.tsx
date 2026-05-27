Phase: Context payload: objective: architecture (Strict rules): Task

[CONTEXT]
We are executing the Hybrid UI Graft phase. The objective is to replace the legacy `AnimalFormModal.tsx` with a TanStack Form integrated version, preserving 100% of the UI/UX visually while routing all mutations through the offline `repository.ts` outbox.

[TASK]
Create the following file exactly as written below. Ensure the file path is strictly followed. 

---

### File 1: `src/components/forms/AnimalFormModal.tsx`
```typescript
import React, { useState } from 'react';
import { UploadCloud, Image as ImageIcon, Map, X } from 'lucide-react';
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { repository } from '../../services/repository';
import { animalSchema, type Animal } from '../../schema/models';
import { z } from 'zod';

// ZOD LAW: We derive the exact form schema from the database truth, omitting edge-generated fields.
const formSchema = animalSchema.omit({ 
  id: true, 
  created_at: true, 
  updated_at: true,
  created_by: true,
  modified_by: true 
});

type FormData = z.infer<typeof formSchema>;

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="bg-[#0A0B0E] border border-slate-800/80 rounded-2xl p-5 shadow-inner space-y-4">
    <h3 className="font-black text-emerald-500 uppercase tracking-widest text-[10px] border-b border-slate-800/80 pb-2">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">{children}</div>
  </div>
);

// Helper to bridge TanStack Form fields with the legacy UI layout
function FormField({ form, name, label, type = 'text', options, required }: any) {
  return (
    <form.Field
      name={name}
      children={(field: any) => (
        <div className="space-y-1.5">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
            {label} {required && <span className="text-rose-500 text-xs">*</span>}
          </label>
          {type === 'select' ? (
            <select required={required} value={field.state.value || ''} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} className="w-full bg-[#0F1117] border border-slate-800/80 rounded-xl px-3 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-emerald-500/50">
              <option value="">Select...</option>
              {options?.map((o: string) => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : type === 'checkbox' ? (
            <div className="flex items-center h-10">
              <input type="checkbox" checked={!!field.state.value} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.checked)} className="w-5 h-5 rounded bg-[#0F1117] border-slate-800/80 text-emerald-500 focus:ring-emerald-500" />
            </div>
          ) : (
            <input required={required} type={type} value={field.state.value === null || field.state.value === undefined ? '' : field.state.value} onBlur={field.handleBlur} onChange={(e) => field.handleChange(type === 'number' ? (e.target.value === '' ? null : Number(e.target.value)) : e.target.value)} className="w-full bg-[#0F1117] border border-slate-800/80 rounded-xl px-3 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-emerald-500/50" />
          )}
          {field.state.meta.errors ? <p className="text-rose-500 text-[10px] mt-1">{field.state.meta.errors.join(', ')}</p> : null}
        </div>
      )}
    />
  );
}

interface AnimalFormModalProps {
  onClose: () => void;
}

export function AnimalFormModal({ onClose }: AnimalFormModalProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [mapFile, setMapFile] = useState<File | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<FormData>({
    defaultValues: {
      entity_type: 'individual',
      weight_unit: 'g',
      census_count: 1,
      red_list_status: 'NE',
      is_venomous: false,
      is_dob_unknown: false,
      has_no_id: false,
      ambient_temp_only: false,
      lineage_unknown: false,
      is_boarding: false,
      is_quarantine: false,
      display_order: 0,
      archived: false,
      is_deleted: false,
      parent_mob_id: null,
      name: null,
      species: null,
      latin_name: null,
      category: null,
      location: null,
      image_url: null,
      distribution_map_url: null,
      hazard_rating: null,
      flying_weight_g: null,
      winter_weight_g: null,
      average_target_weight: null,
      date_of_birth: null,
      gender: null,
      microchip_id: null,
      ring_number: null,
      description: null,
      special_requirements: null,
      critical_husbandry_notes: null,
      target_day_temp_c: null,
      target_night_temp_c: null,
      water_tipping_temp: null,
      target_humidity_min_percent: null,
      target_humidity_max_percent: null,
      misting_frequency: null,
      acquisition_date: null,
      acquisition_type: null,
      origin: null,
      origin_location: null,
      sire_id: null,
      dam_id: null,
      archive_reason: null,
      archive_type: null,
      archived_at: null,
      sign_content: null,
    },
    validatorAdapter: zodValidator(),
    validators: { onChange: formSchema },
    onSubmit: async ({ value }) => {
      setSubmitError(null);
      try {
        // DATABASE LAW: Optimistic local insert & background network queueing via outbox
        await repository.createAnimal(value);
        onClose();
      } catch (err: any) {
        setSubmitError(err.message || 'Failed to register animal.');
      }
    },
  });

  const imagePreview = imageFile ? URL.createObjectURL(imageFile) : null;
  const mapPreview = mapFile ? URL.createObjectURL(mapFile) : null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-[#0F1117] border border-slate-800/80 rounded-3xl w-full max-w-6xl h-[95vh] flex flex-col shadow-2xl relative overflow-hidden">
        <div className="bg-[#0F1117]/90 backdrop-blur border-b border-slate-800/80 p-5 flex justify-between items-center z-20 shrink-0">
          <h2 className="text-lg font-black text-white uppercase tracking-widest">Register New Animal</h2>
          <button type="button" onClick={onClose} className="text-slate-500 hover:text-white font-bold text-xs uppercase tracking-widest">Cancel</button>
        </div>

        {submitError && (
          <div className="mx-6 mt-6 p-3 bg-red-900/30 border border-red-600/50 rounded text-red-400 text-sm font-bold text-center">
            {submitError}
          </div>
        )}

        <form id="animal-form" onSubmit={(e) => { e.preventDefault(); e.stopPropagation(); form.handleSubmit(); }} className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><ImageIcon size={14} /> Profile Photo</label>
              {imagePreview ? (
                <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-slate-800/80 group">
                  <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setImageFile(null)} className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-rose-500 text-white rounded-lg"><X size={16} /></button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-48 bg-[#0A0B0E] border-2 border-dashed border-slate-800/80 rounded-2xl cursor-pointer hover:border-emerald-500/50">
                  <UploadCloud size={24} className="text-slate-600 mb-2" />
                  <span className="text-xs font-bold text-slate-500">Upload Photo</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
                </label>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2"><Map size={14} /> Distribution Map</label>
              {mapPreview ? (
                <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-slate-800/80 group">
                  <img src={mapPreview} alt="Map" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setMapFile(null)} className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-rose-500 text-white rounded-lg"><X size={16} /></button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-48 bg-[#0A0B0E] border-2 border-dashed border-slate-800/80 rounded-2xl cursor-pointer hover:border-blue-500/50">
                  <UploadCloud size={24} className="text-slate-600 mb-2" />
                  <span className="text-xs font-bold text-slate-500">Upload Map</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => setMapFile(e.target.files?.[0] || null)} />
                </label>
              )}
            </div>
          </div>

          <Section title="Basic Info">
            <FormField form={form} label="Entity Type" name="entity_type" type="select" options={['individual', 'group']} required />
            <FormField form={form} label="Parent Mob ID" name="parent_mob_id" />
            <FormField form={form} label="Census Count" name="census_count" type="number" required />
            <FormField form={form} label="Name" name="name" required />
            <FormField form={form} label="Category" name="category" type="select" options={['OWLS', 'RAPTORS', 'MAMMALS', 'EXOTICS']} required />
            <FormField form={form} label="Location" name="location" />
            <FormField form={form} label="Boarding" name="is_boarding" type="checkbox" />
            <FormField form={form} label="Quarantine" name="is_quarantine" type="checkbox" />
          </Section>

          <Section title="Taxonomy & Demographics">
            <FormField form={form} label="Species" name="species" required />
            <FormField form={form} label="Latin Name" name="latin_name" />
            <FormField form={form} label="Gender" name="gender" type="select" options={['MALE', 'FEMALE', 'UNKNOWN']} />
            <FormField form={form} label="Date of Birth" name="date_of_birth" type="date" />
            <FormField form={form} label="DOB Unknown" name="is_dob_unknown" type="checkbox" />
            <FormField form={form} label="Red List Status" name="red_list_status" type="select" options={['NE', 'DD', 'LC', 'NT', 'VU', 'EN', 'CR', 'EW', 'EX']} required />
          </Section>

          <Section title="Identifiers">
            <FormField form={form} label="Ring Number" name="ring_number" />
            <FormField form={form} label="Microchip ID" name="microchip_id" />
            <FormField form={form} label="No ID Placed" name="has_no_id" type="checkbox" />
          </Section>

          <Section title="Origin & Lineage">
            <FormField form={form} label="Origin" name="origin" />
            <FormField form={form} label="Origin Location" name="origin_location" />
            <FormField form={form} label="Acquisition Date" name="acquisition_date" type="date" />
            <FormField form={form} label="Acquisition Type" name="acquisition_type" type="select" options={['BRED', 'PURCHASED', 'DONATED', 'RESCUED']} />
            <FormField form={form} label="Lineage Unknown" name="lineage_unknown" type="checkbox" />
            <FormField form={form} label="Sire ID" name="sire_id" />
            <FormField form={form} label="Dam ID" name="dam_id" />
          </Section>

          <Section title="Weight Management">
            <FormField form={form} label="Weight Unit" name="weight_unit" type="select" options={['g', 'kg', 'oz', 'lbs']} required />
            <FormField form={form} label="Flying Weight" name="flying_weight_g" type="number" />
            <FormField form={form} label="Winter Weight" name="winter_weight_g" type="number" />
            <FormField form={form} label="Average Target" name="average_target_weight" type="number" />
          </Section>

          <Section title="Environment Targets">
            <FormField form={form} label="Day Temp (°C)" name="target_day_temp_c" type="number" />
            <FormField form={form} label="Night Temp (°C)" name="target_night_temp_c" type="number" />
            <FormField form={form} label="Ambient Only" name="ambient_temp_only" type="checkbox" />
            <FormField form={form} label="Min Humidity (%)" name="target_humidity_min_percent" type="number" />
            <FormField form={form} label="Max Humidity (%)" name="target_humidity_max_percent" type="number" />
            <FormField form={form} label="Water Tipping Temp (°C)" name="water_tipping_temp" type="number" />
            <FormField form={form} label="Misting Frequency" name="misting_frequency" />
          </Section>

          <Section title="Safety & Archive">
            <FormField form={form} label="Hazard Rating" name="hazard_rating" type="select" options={['LOW', 'MEDIUM', 'HIGH']} />
            <FormField form={form} label="Venomous" name="is_venomous" type="checkbox" />
            <FormField form={form} label="Archived" name="archived" type="checkbox" />
            <FormField form={form} label="Archive Reason" name="archive_reason" />
            <FormField form={form} label="Archive Type" name="archive_type" />
          </Section>

          <div className="space-y-4">
            <form.Field
              name="critical_husbandry_notes"
              children={(field) => (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Critical Husbandry Notes</label>
                  <textarea value={field.state.value || ''} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} rows={3} className="w-full bg-[#0A0B0E] border border-slate-800/80 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-emerald-500/50 resize-none shadow-inner" />
                </div>
              )}
            />
            <form.Field
              name="special_requirements"
              children={(field) => (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Special Requirements</label>
                  <textarea value={field.state.value || ''} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} rows={2} className="w-full bg-[#0A0B0E] border border-slate-800/80 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-emerald-500/50 resize-none shadow-inner" />
                </div>
              )}
            />
            <form.Field
              name="description"
              children={(field) => (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Description</label>
                  <textarea value={field.state.value || ''} onBlur={field.handleBlur} onChange={(e) => field.handleChange(e.target.value)} rows={4} className="w-full bg-[#0A0B0E] border border-slate-800/80 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-emerald-500/50 resize-none shadow-inner" />
                </div>
              )}
            />
          </div>
        </form>

        <div className="p-5 border-t border-slate-800/80 bg-[#0F1117]/90 backdrop-blur shrink-0 flex justify-end z-20">
          <button type="submit" form="animal-form" disabled={form.state.isSubmitting || !form.state.canSubmit} className="px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.15)]">
            {form.state.isSubmitting ? 'Syncing...' : 'Register Animal'}
          </button>
        </div>
      </div>
    </div>
  );
}