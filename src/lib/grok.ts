export type GrokMessage = {
  role: "system" | "user" | "assistant";
  content: Array<
    | { type: "text"; text: string }
    | { type: "image_url"; image_url: { url: string } }
  >;
};

export async function sendGrokChat(params: {
  apiKey: string;
  messages: GrokMessage[];
  model?: string;
  temperature?: number;
}): Promise<string> {
  const { apiKey, messages, model = "grok-2-mini", temperature = 0.2 } = params;

  const res = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
    }),
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Grok API error: ${res.status} ${txt}`);
  }

  const data = await res.json();
  const text: string = data?.choices?.[0]?.message?.content || "";
  return text;
}
