import { APP_CONFIG } from '@/config/env';
import { LEGAL_DOCUMENTS } from '@/features/legal/legalDocuments';
import type { LegalDocumentVersion } from '@/types/domain';

/**
 * Serves ONLY `published` policies as active public documents.
 * Draft and In-Review documents are strictly excluded from public views.
 */
export function getActiveLegalDocuments(): LegalDocumentVersion[] {
  if (!APP_CONFIG.enableDevFixtures && !APP_CONFIG.isSupabaseConfigured) {
    return [];
  }
  return LEGAL_DOCUMENTS.filter((doc) => doc.status === 'published');
}

export function getActivePolicyBySlug(policySlug: string): LegalDocumentVersion | null {
  return getActiveLegalDocuments().find((doc) => doc.policySlug === policySlug) ?? null;
}

export function getArchivedVersionsForPolicy(policySlug: string): LegalDocumentVersion[] {
  return LEGAL_DOCUMENTS.filter(
    (doc) => doc.policySlug === policySlug && (doc.status === 'published' || doc.status === 'superseded'),
  );
}

export function getPolicyArchiveVersion(
  policySlug: string,
  version: string,
): LegalDocumentVersion | null {
  return (
    LEGAL_DOCUMENTS.find(
      (doc) =>
        doc.policySlug === policySlug &&
        doc.version === version &&
        (doc.status === 'published' || doc.status === 'superseded'),
    ) ?? null
  );
}
