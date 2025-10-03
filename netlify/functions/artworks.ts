import { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";

const ARTWORKS_API = "https://api.artic.edu/api/v1/artworks";

export const handler: Handler = async (
  event: HandlerEvent,
  context: HandlerContext
) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Content-Type": "application/json",
  };

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: "",
    };
  }

  // Only allowing GET requests
  if (event.httpMethod !== "GET") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const page = event.queryStringParameters?.page || "1";
    const apiUrl = `${ARTWORKS_API}?page=${page}`;

    console.log(`[Netlify Function] Fetching: ${apiUrl}`);

    const response = await fetch(apiUrl);

    if (!response.ok) {
      return {
        statusCode: response.status,
        headers,
        body: JSON.stringify({
          error: `External API error: ${response.statusText}`,
        }),
      };
    }

    const data: any = await response.json();

    const artworks = data.data.map((art: any) => ({
      id: art.id,
      title: art.title,
      place_of_origin: art.place_of_origin,
      artist_display: art.artist_display,
      inscriptions: art.inscriptions,
      date_start: art.date_start,
      date_end: art.date_end,
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        pagination: data.pagination,
        artworks,
      }),
    };
  } catch (error) {
    console.error("Error fetching data from AIC:", error);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Failed to fetch data from the external service.",
        details: String(error),
      }),
    };
  }
};
