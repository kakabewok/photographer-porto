import { defineType, defineField } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Photography", value: "photo" },
          { title: "Videography", value: "video" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image (Thumbnail)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "media",
      title: "Project Media",
      type: "array",
      of: [
        {
          type: "object",
          name: "mediaItem",
          title: "Media Item",
          fields: [
            defineField({
              name: "type",
              title: "Media Type",
              type: "string",
              options: {
                list: [
                  { title: "Image", value: "image" },
                  { title: "Video (YouTube)", value: "video" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
              hidden: ({ parent }) => parent?.type !== "image",
            }),
            defineField({
              name: "videoUrl",
              title: "YouTube Video URL",
              type: "url",
              hidden: ({ parent }) => parent?.type !== "video",
            }),
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
            }),
          ],
          preview: {
            select: {
              title: "type",
              media: "image",
              subtitle: "alt",
              videoUrl: "videoUrl",
            },
            prepare({ title, media, subtitle, videoUrl }) {
              return {
                title: title === "image" ? "Image" : "Video",
                subtitle: title === "image" ? subtitle : videoUrl,
                media: title === "image" ? media : undefined,
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
    }),
    // Kept for backward compatibility
    defineField({
      name: "images",
      title: "Legacy Images",
      type: "array",
      of: [{ type: "image" }],
      hidden: true,
    }),
    defineField({
      name: "videoUrl",
      title: "Legacy Video URL",
      type: "url",
      hidden: true,
    }),
  ],
});
