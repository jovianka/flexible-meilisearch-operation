# Flexible Meilisearch Operation

Integrate Directus content with Meilisearch. Forked from [Meilisearch Operation](https://github.com/directus-labs/extensions/tree/main/packages/meilisearch-operation)

- [Flexible Meilisearch Operation](#flexible-meilisearch-operation)
  - [Requirements](#requirements)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Actions Reference](#actions-reference)
    - [Add or Replace](#add-or-replace)
    - [Add or Update](#add-or-update)
    - [Read](#read)
    - [Delete Batch](#delete-batch)
  - [Notes](#notes)

## Requirements

- A Meilisearch cloud project or self-hosted project with access to the Admin API Key.

_The operation is processed on the server side. If using localhost, Meilisearch must be on the same server._

## Installation

Refer to the Official Guide for details on installing the extension from the Marketplace or manually.

## Environment Variables

| Env Variable        | Type     | Comments                                                                                                                                                      |
| ------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MEILI_HOST          | `URL`    | Examples: (Cloud) `https://my-Meilisearch-project-a0123bc.es.region-1.aws.elastic.cloud` ; (Local) `http://127.0.0.1:7700` ; (Compose) `http://search:7700` ; |
| MEILI_ADMIN_API_KEY | `string` | Meilisearch Admin API Key                                                                                                                                     |

## Actions Reference

### Add or Replace

Documentation: _[API Reference](https://www.meilisearch.com/docs/reference/api/documents/add-or-update-documents)_

| Field             | Type                                       | Comments                                                                                                                                                                          |
| ----------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Index             | `string`                                   | The identifier for the index. This is usually the collection such as the `{{$trigger.collection}}` variable.                                                                      |
| Document&nbsp;IDs | `string \| number \| string[] \| number[]` | Document IDs of the items. Typically `{{$trigger.key}}` or `{{$trigger.keys}}`. See [Document IDs](https://www.meilisearch.com/docs/resources/internals/primary_key#document-id). |
| Documents&nbsp;   | `json`                                     | JSON Array of meilisearch document objects or a JSON Object of the meilisearch document.                                                                                         |

### Add or Update

Documentation: _[API Reference](https://www.meilisearch.com/docs/reference/api/documents/add-or-update-documents)_

| Field             | Type                                       | Comments                                                                                                                                                                         |
| ----------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Index             | `string`                                   | The identifier for the index. This is usually the collection such as the `{{$trigger.collection}}` variable.                                                                     |
| Document&nbsp;IDs | `string \| number \| string[] \| number[]` | Meilisearch document IDs. Typically `{{$trigger.key}}` or `{{$trigger.keys}}`. See [Document IDs](https://www.meilisearch.com/docs/resources/internals/primary_key#document-id). |
| Documents&nbsp;   | `json`                                     | JSON Array of meilisearch document objects or a JSON Object of the meilisearch document.                                                                                         |

### Read

Documentation: _[API Reference](https://www.meilisearch.com/docs/reference/api/documents/list-documents-with-post)_

| Field              | Type                                       | Comments                                                                                                                                                                          |
| ------------------ | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Index              | `string`                                   | The identifier for the index. This is usually the collection such as the `{{$trigger.collection}}` variable.                                                                      |
| Item&nbsp;IDs/Keys | `string \| number \| string[] \| number[]` | Document IDs of the items. Typically `{{$trigger.key}}` or `{{$trigger.keys}}`. See [Document IDs](https://www.meilisearch.com/docs/resources/internals/primary_key#document-id). |
| Query              | `json`                                     | JSON Object of the request body without the `ids` parameter.                                                                                                                      |

### Delete Batch

Documentation: _[API Reference](https://www.meilisearch.com/docs/reference/api/documents/delete-documents-by-batch)_

| Field              | Type                                       | Comments                                                                                                                                                                          |
| ------------------ | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Index              | `string`                                   | The identifier for the index. This is usually the collection such as the `{{$trigger.collection}}` variable.                                                                      |
| Item&nbsp;IDs/Keys | `string \| number \| string[] \| number[]` | Document IDs of the items. Typically `{{$trigger.key}}` or `{{$trigger.keys}}`. See [Document IDs](https://www.meilisearch.com/docs/resources/internals/primary_key#document-id). |

## Notes
- The primary key of every index will be "id".