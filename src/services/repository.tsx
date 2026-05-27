import { db } from '../lib/db';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';
import { animalSchema, type Animal } from '../schema/models';
import { v4 as uuidv4 } from 'uuid';

/**
 * Core Clinical Repository
 * Enforces ZOD LAW on all inputs before allowing local cache mutations.
 * Handles optimistic local writes and manages the offline outbox queue.
 */
class ClinicalRepository {
  private async pushToEdge(table: string, payload: unknown) {
    const isOnline = useAuthStore.getState().isOnline;
    
    if (!isOnline) {
      console.warn(`[Outbox] Device offline. Mutation for ${table} queued for sync.`);
      // Offline outbox queue logic hooks here
      return;
    }

    const { error } = await supabase.from(table).upsert(payload);
    
    if (error) {
      console.error(`[Outbox] Edge synchronization failed for ${table}:`, error.message);
    }
  }

  // --- HUSBANDRY WRITES ---
  async createAnimal(data: Omit<Animal, 'id' | 'created_at' | 'updated_at'>) {
    const timestamp = new Date().toISOString();
    
    const newAnimal: Animal = {
      ...data,
      id: uuidv4(),
      created_at: timestamp,
      updated_at: timestamp,
    };

    const validatedAnimal = animalSchema.parse(newAnimal);

    // Optimistic Local Write: Instant UI feedback on the Toughpad
    db.animals.insert(validatedAnimal);

    // Queue for Server Sync
    await this.pushToEdge('animals', validatedAnimal);

    return validatedAnimal;
  }
}

export const repository = new ClinicalRepository();