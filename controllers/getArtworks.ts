import { Request, Response } from "express";

import fetch, { Response as FetchResponse } from "node-fetch";

const ARTWORKS_API = "https://api.artic.edu/api/v1/artworks";

interface ArtworksQuery {
  page?: string;
}

export const getArtworks = async (
  req: Request<{}, {}, {}, ArtworksQuery>,
  res: Response
) => {
  const page: number = parseInt(req.query.page || "1");
  const apiUrl: string = `${ARTWORKS_API}?page=${page}`;
  console.log(`[Backend] Proxying request to: ${apiUrl}`);

  try {
    // calling to external api
    const response: FetchResponse = await fetch(apiUrl);

    if (!response.ok) {
      // artwork api response with error
      return res.status(response.status).json({
        error: `External API error: ${response.statusText}`,
      });
    }

    const data: any = await response.json();

    // Extracting only the required fields
    const artworks = data.data.map((art: any) => ({
      id:art.id,
      title: art.title,
      place_of_origin: art.place_of_origin,
      artist_display: art.artist_display,
      inscriptions: art.inscriptions,
      date_start: art.date_start,
      date_end: art.date_end,
      
    }));

    res.status(200).json({
      pagination: data.pagination, 
      artworks,
    });
    
  } catch (error) {
    
    const errorMessage: string = String(error);
    console.error("Error fetching data from AIC:", error);

    // network or server-side errors
    res.status(500).json({
      error: "Failed to fetch data from the external service.",
      details: errorMessage,
    });
  }
};
