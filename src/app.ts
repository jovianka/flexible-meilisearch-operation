import { defineOperationApp } from "@directus/extensions-sdk";
import schema from "./schema.js";
import { MeiliSearchActionType } from "./types.js";

export default defineOperationApp({
    id: "flexible-meilisearch-operation",
    name: "Flexible Meilisearch Operation",
    icon: "search",
    description: "Index Directus content into Meilisearch.",
    overview: ({ search_index, action }) => [
        {
            label: "Index",
            text: search_index,
        },
        {
            label: "Action",
            text: action,
        },
    ],
    options: (options) => {
        const action: MeiliSearchActionType | undefined = options?.["action"];

        return [
            {
                field: "search_index",
                name: "Index",
                type: "string",
                meta: {
                    width: "half",
                    interface: "input",
                    options: {
                        placeholder: "{{$trigger.collection}}",
                    },
                    note: "Index identifier",
                    required: true,
                },
            },
            {
                field: "action",
                name: "Action",
                type: "string",
                meta: {
                    width: "half",
                    interface: "select-dropdown",
                    options: {
                        choices: [
                            { text: "Add or Replace", value: "add_or_replace", icon: "add" },
                            { text: "Add or Update", value: "add_or_update", icon: "edit" },
                            { text: "Read", value: "read", icon: "visibility" },
                            { text: "Batch Delete", value: "delete_batch", icon: "delete" },
                        ],
                    },
                    required: true,
                },
            },
            {
                field: "document_ids",
                name: "Document IDs",
                type: "json",
                meta: {
                    width: "half",
                    interface: "input-code",
                    note: "Array of document IDs",
                    options: {
                        language: "json",
                    },
                    required: action !== "read",
                },
            },
            {
                field: "documents",
                name: "Documents",
                type: "json",
                meta:
                    action === "add_or_replace" || action === "add_or_update" ?
                        {
                            width: "half",
                            interface: "input-code",
                            note: `JSON Array of meilisearch document objects or a JSON Object of the meilisearch document. See the [Documentation](https://www.meilisearch.com/docs/reference/api/documents/add-or-${action === "add_or_replace" ? "replace" : "update"}-documents).`,
                            options: {
                                language: "json",
                                placeholder: "Meilisearch document objects. Click for an example ------>",
                                template: JSON.stringify(schema[action]),
                            },
                            required: true,
                        }
                    :   {
                            hidden: true,
                        },
            },
            {
                field: "query",
                name: "Query",
                type: "json",
                meta:
                    action === "read" ?
                        {
                            width: "full",
                            interface: "input-code",
                            note: "JSON Object of the request body without the ids parameter. See the [Documentation](https://www.meilisearch.com/docs/reference/api/documents/list-documents-with-post)",
                            options: {
                                language: "json",
                                placeholder: "Meilisearch query object. Click for an example ------>",
                                template: JSON.stringify(schema[action]),
                            },
                        }
                    :   {
                            hidden: true,
                        },
            },
        ];
    },
});
