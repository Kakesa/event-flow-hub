import type { Guest, Invitation } from '@/types/models';

/** Identifiant stable d'un invité (id ou _id). */
export function resolveGuestId(guest: Guest): string {
  const anyGuest = guest as Guest & { _id?: string };
  return String(anyGuest.id || anyGuest._id || '');
}

/** Identifiant invité depuis une invitation (guestId peuplé ou string). */
export function resolveGuestIdFromInvitation(inv: Invitation): string {
  if (inv.guest?.id) return String(inv.guest.id);

  const ref = inv.guestId;
  if (typeof ref === 'object' && ref !== null) {
    const obj = ref as { id?: string; _id?: string };
    return String(obj.id || obj._id || '');
  }

  return String(ref || '');
}

/** Invitation considérée comme déjà envoyée (historique). */
export function isInvitationAlreadySent(inv: Invitation): boolean {
  return inv.status === 'sent' || Boolean(inv.sentAt);
}

/**
 * Toute invitation existante exclut l'invité de la liste « à contacter »,
 * quel que soit le statut (pending / sent / failed).
 */
export function isInvitationBlocking(inv: Invitation): boolean {
  return Boolean(resolveGuestIdFromInvitation(inv));
}

/** Ensemble des invités ayant déjà une invitation pour l'événement. */
export function getInvitedGuestIds(
  invitations: Invitation[],
  extraGuestIds: string[] = [],
): Set<string> {
  const ids = new Set<string>();

  for (const inv of invitations) {
    if (!isInvitationBlocking(inv)) continue;
    const guestId = resolveGuestIdFromInvitation(inv);
    if (guestId) ids.add(guestId);
  }

  for (const guestId of extraGuestIds) {
    if (guestId) ids.add(String(guestId));
  }

  return ids;
}

/** Invités sans aucune invitation pour l'événement. */
export function getGuestsWithoutInvitation(
  guests: Guest[],
  invitations: Invitation[],
  extraInvitedGuestIds: string[] = [],
): Guest[] {
  const invitedIds = getInvitedGuestIds(invitations, extraInvitedGuestIds);
  return guests.filter((guest) => {
    const guestId = resolveGuestId(guest);
    return guestId && !invitedIds.has(guestId);
  });
}
