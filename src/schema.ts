import { type Schema } from "./types.js";

export default {
    add_or_replace: [
        {
            title: "Foo Bar",
            content: "Minim fugiat mollit ullamco proident quis cillum non sit quis dolor sunt dolore cupidatat et. ",
        },
        {
            title: "Egg Spam",
            content: "Irure quis duis dolore commodo cillum.",
        },
    ],
    add_or_update: [
        {
            title: "Foo Bar",
            content: "Minim fugiat mollit ullamco proident quis cillum non sit quis dolor sunt dolore cupidatat et. ",
        },
        {
            title: "Egg Spam",
            content: "Irure quis duis dolore commodo cillum.",
        },
    ],
    read: {
        offset: 0,
        limit: 20,
        fields: "*",
        filter: [["genres = horror", "genres = comedy"], "director = 'Jordan Peele'"],
        retrieveVectors: false,
        ids: ["XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX"],
    },
} as Schema;
