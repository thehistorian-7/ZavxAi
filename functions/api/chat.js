export async function onRequestPost(context) {
  try {
    if (!context.env.AI) {
      return Response.json(
        { reply: "Missing AI binding in Cloudflare. Add a Workers AI binding named AI and redeploy." },
        { status: 500 }
      );
    }

    const { messages, model } = await context.request.json();
    const selectedModel = model || "@cf/meta/llama-3.3-70b-instruct-fp8-fast";

    const response = await context.env.AI.run(selectedModel, {
      messages,
      max_tokens: 1024
    });

    return Response.json({ reply: response.response });
  } catch (err) {
    return Response.json(
      { reply: `Server error: ${err.message}` },
      { status: 500 }
    );
  }
}
