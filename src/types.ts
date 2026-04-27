import type { DocumentsQuery, DocumentsIds } from "meilisearch";

export type MeiliSearchActionType = "add_or_replace" | "add_or_update" | "read" | "delete_batch";

export type MeiliSearchOptions = {
    action: MeiliSearchActionType;
    search_index: string;
    document_ids?: DocumentsIds;
    documents?: MeiliSearchObject | MeiliSearchObject[];
    query?: DocumentsQuery;
};

export type MeiliSearchObject = {
    [key: string]: unknown;
};

export type Schema = {
    add_or_replace: MeiliSearchObject | MeiliSearchObject[];
    add_or_update: MeiliSearchObject | MeiliSearchObject[];
    read: DocumentsQuery;
};
