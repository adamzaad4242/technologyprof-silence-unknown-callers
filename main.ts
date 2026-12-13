const html = await Deno.readTextFile("./index.html");

Deno.serve((_req) => {
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
});
