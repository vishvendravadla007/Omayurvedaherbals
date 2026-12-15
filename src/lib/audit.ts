import "server-only";

import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

type LogActivityInput = {
  actorId: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Json;
};

/**
 * Persists an audit trail entry for administrative actions. Never throws so
 * transient logging issues never abort a committed mutation.
 */
export async function logAdminActivity({
  actorId,
  action,
  entityType,
  entityId = null,
  metadata = {},
}: LogActivityInput): Promise<void> {
  try {
    const supabase = await createClient();
    await supabase.from("admin_activity_logs").insert({
      actor_id: actorId,
      action,
      entity_type: entityType,
      entity_id: entityId,
      metadata,
    });
  } catch (error) {
    console.error("Failed to record admin activity log:", error);
  }
}
