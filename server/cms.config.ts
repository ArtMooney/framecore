import * as schema from "./db/schema";
export { schema };

export const cmsTables = [
  {
    id: "static_content",
    name: "Static Content",
    viewMode: "list",
    backupRef: null,
  },
  {
    id: "settings",
    name: "Settings",
    viewMode: "list",
    singleRow: true,
    backupRef: null,
  },
];

export const fieldsConfig = {
  settings: {
    id: { type: "integer", label: "", required: true, hidden: true },
    title: { type: "text", label: "", required: true, hidden: true },
    emailFrom: {
      type: "text",
      label: "Avsändare för lösenordsmejl",
      required: true,
      hidden: false,
    },
    sortOrder: { type: "integer", label: "", required: true, hidden: true },
    createdAt: { type: "date", label: "", required: true, hidden: true },
    updatedAt: { type: "date", label: "", required: true, hidden: true },
  },

  static_content: {
    id: { type: "integer", label: "", required: true, hidden: true },
    title: { type: "text", label: "Title", required: true, hidden: false },
    content: {
      type: "json",
      label: "Content",
      required: false,
      hidden: false,
    },
    sortOrder: { type: "integer", label: "", required: true, hidden: true },
    createdAt: { type: "date", label: "", required: true, hidden: true },
    updatedAt: { type: "date", label: "", required: true, hidden: true },
  },
};

export const graphConfig = {};

export const staticContentTypes = {
  "page - Index": {
    header: {
      title: "textarea",
      subtitle: "text",
    },
    contact: {
      text: "textarea",
    },
  },
  "SEO page - Index": {
    title: "text",
    description: "textarea",
    ogTitle: "text",
    ogDescription: "textarea",
    ogImage: "fileImg",
    twitterTitle: "text",
    twitterDescription: "textarea",
    twitterImage: "fileImg",
  },
};
