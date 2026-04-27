import { defineOperationApi } from "@directus/extensions-sdk";
import { type DocumentsIds, type DocumentsQuery, Meilisearch } from "meilisearch";
import isValidUrl from "./validate-url.js";
import type { MeiliSearchObject, MeiliSearchOptions } from "./types.js";

const MEILI_UID: RegExp = /^[A-Za-z0-9_-]+$/;

function isValidDocumentId(id: unknown): boolean {
    if (typeof id === "number") return Number.isInteger(id);
    if (typeof id === "string") return MEILI_UID.test(id);
    return false;
}

function normalizeDocumentIds(document_ids: unknown): DocumentsIds | undefined {
    if (!document_ids) return undefined;
    if (Array.isArray(document_ids)) {
        if (document_ids.length === 0) return undefined;

        // Validate document IDs' items
        for (let i = 0; i < document_ids.length; i++) {
            if (!isValidDocumentId(document_ids[i])) {
                throw new Error(`Document ID at index ${i} is invalid. Must be an integer or a string of alphanumeric characters, hyphens, or underscores. Received ${document_ids[i]}`);
            }
        }
        return document_ids as DocumentsIds;
    }
    if (typeof document_ids === "string") return [document_ids];
    if (typeof document_ids === "number") return [document_ids];
    throw new Error("Document IDs must be of type string/number or an array of string/array of numbers");
}

function normalizeDocuments(documents: unknown): MeiliSearchObject[] | undefined {
    if (!documents) return undefined;
    if (Array.isArray(documents)) {
        if (documents.length === 0) return undefined;
        return documents as MeiliSearchObject[];
    }
    if (typeof documents === "object") return [documents as MeiliSearchObject];
    throw new Error(`Document must be a JSON object or an array of JSON objects. Received ${typeof documents}.`);
}

export default defineOperationApi<MeiliSearchOptions>({
    id: "flexible-meilisearch-operation",
    handler: async ({ action, search_index, document_ids, documents, query }, { env }) => {
        try {
            // Validate action
            if (!["add_or_replace", "add_or_update", "read", "delete_batch"].includes(action)) throw new Error(`Unsupported action: ${action} for Meilisearch`);

            // Validate Meilisearch Host and API Key
            if (!isValidUrl(env.MEILI_HOST)) throw new Error(`Host is invalid. Must be your cloud instance URL or your localhost address. Received ${env.MEILISEARCH_HOST}`);
            if (!env.MEILI_ADMIN_API_KEY) throw new Error("API Key is empty. Please ensure to provide an API Key.");

            // Validate search_index
            if (!search_index) throw new Error(`Search index is required. Received ${search_index}`);
            if (!MEILI_UID.test(search_index)) throw new Error(`Search index is invalid. Must contain only alphanumeric characters, hyphens, or underscores. Received ${search_index}`);

            const normalizedDocumentIds = normalizeDocumentIds(document_ids);
            const normalizedDocuments = normalizeDocuments(documents);

            const client = new Meilisearch({
                host: env.MEILI_HOST,
                apiKey: env.MEILI_ADMIN_API_KEY,
            });

            const index = client.index(search_index);

            switch (action) {
                case "add_or_replace": {
                    if (!normalizedDocumentIds) throw new Error(`Document IDs are required for ${action} action.`); // Validate Document IDs
                    if (!normalizedDocuments) throw new Error(`Documents are required for ${action} action.`); // Validate Documents
                    if (normalizedDocuments.length === 1) {
                        const documentObjects: MeiliSearchObject[] = normalizedDocumentIds.map((normalizedId) => {
                            return {
                                id: normalizedId,
                                ...normalizedDocuments[0],
                            };
                        });
                        return await index.addDocuments(documentObjects);
                    } else if (normalizedDocuments.length === normalizedDocumentIds.length) {
                        const documentObjects: MeiliSearchObject[] = [];
                        for (let i = 0; i < normalizedDocuments.length; i++) {
                            documentObjects.push({
                                id: normalizedDocumentIds[i],
                                ...normalizedDocuments[i],
                            });
                        }
                        return await index.addDocuments(documentObjects);
                    } else {
                        throw new Error("Documents' length should be 1 or equal to Document IDs' length");
                    }
                }

                case "add_or_update": {
                    if (!normalizedDocumentIds) throw new Error(`Document IDs are required for ${action} action.`); // Validate Document IDs
                    if (!normalizedDocuments) throw new Error(`Documents are required for ${action} action.`); // Validate Documents
                    if (normalizedDocuments.length === 1) {
                        const documentObjects: MeiliSearchObject[] = normalizedDocumentIds.map((normalizedId) => {
                            return {
                                id: normalizedId,
                                ...normalizedDocuments[0],
                            };
                        });
                        return await index.updateDocuments(documentObjects);
                    } else if (normalizedDocuments.length === normalizedDocumentIds.length) {
                        const documentObjects: MeiliSearchObject[] = [];
                        for (let i = 0; i < normalizedDocuments.length; i++) {
                            documentObjects.push({
                                id: normalizedDocumentIds[i],
                                ...normalizedDocuments[i],
                            });
                        }
                        return await index.updateDocuments(documentObjects);
                    } else {
                        throw new Error("Documents' length should be 1 or equal to Document IDs' length");
                    }
                }

                case "read": {
                    const queryObject: DocumentsQuery = query ?? { offset: 0, limit: 20, fields: "*" };
                    if (normalizedDocumentIds) queryObject.ids = normalizedDocumentIds;

                    return await index.getDocuments(queryObject);
                }

                case "delete_batch": {
                    if (!normalizedDocumentIds) throw new Error(`Document IDs are required for ${action} action.`); // Validate Document IDs
                    return await index.deleteDocuments(normalizedDocumentIds);
                }
            }
        } catch (error) {
            throw new Error(error instanceof Error ? error.message : String(error) || "An unknown error occurred");
        }
    },
});
