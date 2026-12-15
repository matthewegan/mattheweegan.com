export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, "path");
  const page = await queryCollection(event, "content").path(`/${path}`).first();
  if (!page)
    throw createError({ statusCode: 404, statusMessage: "Page not found" });
  return page;
});
