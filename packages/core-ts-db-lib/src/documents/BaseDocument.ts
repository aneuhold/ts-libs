import z from 'zod';
import DocumentService from '../services/Document.service.js';

/**
 * Base schema for all documents. Provides the common `_id` field required by
 * MongoDB and other document databases. All document schemas should extend
 * this schema.
 */
export const BaseDocumentSchema = z.object({
  /** The unique identifier for this document */
  _id: z
    .uuidv7()
    .default(() => DocumentService.generateID())
    .transform((val) => DocumentService.toUUID(val))
});

/**
 * Base schema for all documents with a `docType` field.
 */
export const BaseDocumentWithTypeSchema = BaseDocumentSchema.extend({
  docType: z.string()
});

export const BaseDocumentWithAuditDatesSchema = z.object({
  /**
   * The date this document was created.
   */
  createdDate: z.date().default(() => new Date()),
  /**
   * The date this document was last updated.
   */
  lastUpdatedDate: z.date().default(() => new Date()),
  /**
   * The date this document was soft-deleted. A document with this set is
   * treated as deleted.
   */
  deletedDate: z.date().nullish()
});

/**
 * Base document type for all documents stored in a document database.
 */
export type BaseDocument = z.infer<typeof BaseDocumentSchema>;

/**
 * Base document type with a `docType` field.
 */
export type BaseDocumentWithType = z.infer<typeof BaseDocumentWithTypeSchema>;

/**
 * Base document type with `createdDate`, `lastUpdatedDate`, and `deletedDate`
 * fields.
 */
export type BaseDocumentWithAuditDates = z.infer<typeof BaseDocumentWithAuditDatesSchema>;
