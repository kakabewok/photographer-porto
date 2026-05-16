import { groq } from "next-sanity";

export const getProjectsQuery = groq`*[_type == "project"] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  type,
  coverImage,
  description,
  category->{title},
  media[]{
    type,
    image,
    videoUrl,
    alt
  }
}`;

export const getProjectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  type,
  coverImage,
  media[]{
    type,
    image,
    videoUrl,
    alt
  },
  images, // Legacy
  videoUrl, // Legacy
  description,
  category->{title}
}`;

export const getAboutQuery = groq`*[_type == "about"][0] {
  name,
  bio,
  profileImage
}`;
