export default defineEventHandler((event) =>
  queryCollection(event, "content")
    .where("path", "LIKE", "/work/%")
    .order("position", "ASC")
    .select("path", "title", "category", "description")
    .all(),
);
