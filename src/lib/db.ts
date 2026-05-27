import { createCollection } from '@tanstack/react-db';
import { ShapeStream } from '@electric-sql/client';
import { QueryClient } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import * as schemas from '../schema/models';
import type { ZodTypeAny } from 'zod';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: true,
      retry: 2,
    },
  },
});

const ELECTRIC_URL = import.meta.env.VITE_ELECTRIC_URL || 'http://localhost:3000';

function createShapeCollection<T extends { id: string }>(tableName: string, schema: ZodTypeAny) {
  return createCollection<T>({
    id: tableName,
    schema: schema,
    getKey: (row) => String(row.id),
    
    sync: {
      pull: async () => { return []; }, 
      push: async () => {},
    },

    onMount: (collection) => {
      let currentOnlineStatus = useAuthStore.getState().isOnline;
      let stream: ShapeStream | null = null;
      let unsubscribe: (() => void) | null = null;
      let reconnectTimer: NodeJS.Timeout | null = null;

      const startStreaming = () => {
        if (!currentOnlineStatus) return;

        try {
          stream = new ShapeStream({
            url: `${ELECTRIC_URL}/v1/shape`,
            params: { table: tableName },
          });

          unsubscribe = stream.subscribe((messages) => {
            for (const message of messages) {
              if (message.headers.control === 'up-to-date') continue;
              const row = message.value as T;

              if (message.headers.operation === 'insert' || message.headers.operation === 'update') {
                collection.insert(row);
              } else if (message.headers.operation === 'delete') {
                collection.delete(String(row.id));
              }
            }
          }, () => {
            handleReconnect();
          });
        } catch {
          handleReconnect();
        }
      };

      const handleReconnect = () => {
        stopStreaming();
        if (currentOnlineStatus) {
          reconnectTimer = setTimeout(startStreaming, 5000);
        }
      };

      const stopStreaming = () => {
        if (reconnectTimer) clearTimeout(reconnectTimer);
        if (unsubscribe) unsubscribe();
        unsubscribe = null;
        stream = null;
      };

      startStreaming();

      const unbindStore = useAuthStore.subscribe(
        (state) => state.isOnline,
        (isOnline) => {
          if (isOnline !== currentOnlineStatus) {
            currentOnlineStatus = isOnline;
            if (isOnline) {
              startStreaming();
            } else {
              stopStreaming();
            }
          }
        },
        { fireImmediately: false }
      );

      return () => {
        stopStreaming();
        unbindStore();
      };
    },
  });
}

// Core registry mappings (All 25 Tables)
export const db = {
  animals: createShapeCollection<schemas.Animal>('animals', schemas.animalSchema),
  feeding_schedules: createShapeCollection<schemas.FeedingSchedule>('feeding_schedules', schemas.feedingScheduleSchema),
  clinical_schedules: createShapeCollection<schemas.ClinicalSchedule>('clinical_schedule', schemas.clinicalScheduleSchema),
  clinical_records: createShapeCollection<schemas.ClinicalRecord>('clinical_records', schemas.clinicalRecordSchema),
  clinical_attachments: createShapeCollection<schemas.ClinicalAttachment>('clinical_attachments', schemas.clinicalAttachmentSchema),
  medication_logs: createShapeCollection<schemas.MedicationLog>('medication_logs', schemas.medicationLogSchema),
  isolation_logs: createShapeCollection<schemas.IsolationLog>('isolation_logs', schemas.isolationLogSchema),
  daily_logs: createShapeCollection<schemas.DailyLog>('daily_logs', schemas.dailyLogSchema),
  daily_rounds: createShapeCollection<schemas.DailyRounds>('daily_rounds', schemas.dailyRoundsSchema),
  incidents: createShapeCollection<schemas.Incident>('incidents', schemas.incidentSchema),
  first_aid_logs: createShapeCollection<schemas.FirstAidLog>('first_aid_logs', schemas.firstAidLogSchema),
  internal_movements: createShapeCollection<schemas.InternalMovement>('internal_movements', schemas.internalMovementSchema),
  external_transfers: createShapeCollection<schemas.ExternalTransfer>('external_transfers', schemas.externalTransferSchema),
  users: createShapeCollection<schemas.User>('users', schemas.userSchema),
  shifts: createShapeCollection<schemas.Shift>('shifts', schemas.shiftSchema),
  shift_patterns: createShapeCollection<schemas.ShiftPattern>('shift_patterns', schemas.shiftPatternSchema),
  timesheets: createShapeCollection<schemas.Timesheet>('timesheets', schemas.timesheetSchema),
  leave_requests: createShapeCollection<schemas.LeaveRequest>('leave_requests', schemas.leaveRequestSchema),
  tasks: createShapeCollection<schemas.Task>('tasks', schemas.taskSchema),
  maintenance_tickets: createShapeCollection<schemas.MaintenanceTicket>('maintenance_tickets', schemas.maintenanceTicketSchema),
  operational_lists: createShapeCollection<schemas.OperationalList>('operational_lists', schemas.operationalListSchema),
  safety_drills: createShapeCollection<schemas.SafetyDrill>('safety_drills', schemas.safetyDrillSchema),
  zla_documents: createShapeCollection<schemas.ZlaDocument>('zla_documents', schemas.zlaDocumentSchema),
  organisations: createShapeCollection<schemas.Organisation>('organisations', schemas.organisationSchema),
  role_permissions: createShapeCollection<schemas.RolePermission>('role_permissions', schemas.rolePermissionSchema),
};