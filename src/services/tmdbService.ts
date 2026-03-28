import axios from "axios";

const API_KEY = "24f7e5b2eb6f260d0deb328c99491b09";
const BASE_URL = "https://api.themoviedb.org/3";

const api = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
        language: "pt-BR",
        region: "BR",
    },
});

export const getTrailer = async (
    id: number,
    mediaType: string
) => {
    try {
        const response = await api.get(
            `/${mediaType}/${id}/videos`
        );

        const trailer = response.data.results.find(
            (video: any) =>
                video.type === "Trailer" &&
                video.site === "YouTube"
        );

        return trailer
            ? `https://www.youtube.com/watch?v=${trailer.key}`
            : null;
    } catch {
        return null;
    }
};

// 🇧🇷 Buscar onde assistir no Brasil
export const getWatchProviders = async (id: number, mediaType: string) => {
    const response = await fetch(
        `${BASE_URL}/${mediaType}/${id}/watch/providers?api_key=${API_KEY}`
    );

    const data = await response.json();

    const results = data.results?.BR;

    if (!results) return [];

    let providers: any[] = [];

    if (results.flatrate) {
        providers = providers.concat(results.flatrate);
    }

    if (results.rent) {
        providers = providers.concat(results.rent);
    }

    if (results.buy) {
        providers = providers.concat(results.buy);
    }

    const normalizeProvider = (name: string) => {
        const n = name.toLowerCase();

        if (n.includes("prime")) return "prime";
        if (n.includes("hbo")) return "hbo";
        if (n.includes("netflix")) return "netflix";
        if (n.includes("disney")) return "disney";
        if (n.includes("crunchyroll")) return "crunchyroll";
        if (n.includes("apple")) return "apple";

        return n;
    };

    const uniqueProviders = providers.filter((provider: any, index: number, self: any[]) => {
        const normalized = normalizeProvider(provider.provider_name);

        return (
            index ===
            self.findIndex(
                (p) => normalizeProvider(p.provider_name) === normalized
            )
        );
    });

    return uniqueProviders.slice(0, 3);

};

export const getTrending = async () => {
    try {
        const response = await api.get("/trending/all/day");
        return response.data.results;
    } catch (error) {
        console.error("Erro ao buscar trending:", error);
        throw error;
    }
};

export const getDiscoverMoviesBR = async () => {
    const response = await fetch(
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=BR&with_watch_monetization_types=flatrate&sort_by=popularity.desc`
    );

    const data = await response.json();
    return data.results || [];
};

export const getDiscoverSeriesBR = async () => {
    const response = await fetch(
        `${BASE_URL}/discover/tv?api_key=${API_KEY}&watch_region=BR&with_watch_monetization_types=flatrate&sort_by=popularity.desc`
    );

    const data = await response.json();
    return data.results || [];
};

export const getDiscoverAnimeBR = async () => {
    const response = await fetch(
        `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=16&sort_by=popularity.desc&vote_count.gte=200&first_air_date.gte=2015-01-01`
    );

    const data = await response.json();
    return data.results || [];
};

export const getPopularMoviesBR = async () => {

    const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&region=BR`
    );

    const data = await response.json();

    return data.results || [];

};

export const getTopRatedMoviesBR = async () => {

    const response = await fetch(
        `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&region=BR`
    );

    const data = await response.json();

    return data.results || [];

};

export const getPopularSeriesBR = async () => {

    const response = await fetch(
        `${BASE_URL}/tv/popular?api_key=${API_KEY}&region=BR`
    );

    const data = await response.json();

    return data.results || [];

};

export const getTopRatedSeriesBR = async () => {

    const response = await fetch(
        `${BASE_URL}/tv/top_rated?api_key=${API_KEY}&region=BR`
    );

    const data = await response.json();

    return data.results || [];

};
