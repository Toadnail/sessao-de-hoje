import {
    getDiscoverAnimeBR,
    getDiscoverMoviesBR,
    getDiscoverSeriesBR,
    getPopularMoviesBR,
    getPopularSeriesBR,
    getTopRatedMoviesBR,
    getTopRatedSeriesBR,
    getTrailer,
    getWatchProviders
} from "./tmdbService";

import {
    DailyStorage,
    getDailySuggestion,
    saveDailySuggestion,
} from "../storage/dailySuggestion";

import { getProfile } from "../storage/profile";

import { CategoryType } from "../types/category";


const getTodayString = () => {
    const today = new Date();
    return today.toISOString().split("T")[0];
};

export const getOrCreateDailySuggestion = async (
    category: CategoryType
) => {
    const today = getTodayString();
    let stored = await getDailySuggestion();
    if (stored && !stored.usedIds) {
        stored.usedIds = [];
    }

    // Se não existir storage ou for outro dia, cria novo
    if (!stored || stored.date !== today) {
        stored = {
            date: today,
            usedIds: [],
            categories: {},
        };
    }

    // Se já existir sugestão para essa categoria hoje, retorna ela
    const categoryData = stored.categories?.[category];

    if (categoryData && categoryData.suggestions?.length > 0) {
        return {
            data: categoryData.suggestions[categoryData.currentIndex],
            excludedIds: categoryData.excludedIds,
        };
    }

    const suggestion = await generateSuggestion(
        category,
        [],
        stored.usedIds
    );

    if (!suggestion) return null;

    const updated: DailyStorage = {
        ...stored,
        usedIds: [
            ...(stored.usedIds || []),
            suggestion.id
        ],
        categories: {
            ...stored.categories,
            [category]: {
                suggestions: [suggestion],
                currentIndex: 0,
                excludedIds: [suggestion.id],
            },
        },
    };

    await saveDailySuggestion(updated);

    return {
        data: suggestion,
        excludedIds: [suggestion.id],
    };
};

export const generateSuggestion = async (
    category: CategoryType,
    excludedIds: number[] = [],
    globalUsedIds: number[] = []
): Promise<any> => {

    const profile = await getProfile();
    console.log("PROFILE:", profile);

    let trending;

    if (category === "movies") {
        const discover = await getDiscoverMoviesBR();
        const popular = await getPopularMoviesBR();
        const topRated = await getTopRatedMoviesBR();

        trending = [
            ...discover,
            ...popular,
            ...topRated
        ].map((item: any) => ({
            ...item,
            media_type: "movie"
        }));
        const unique = new Map();

        for (const item of trending) {
            if (!unique.has(item.id)) {
                unique.set(item.id, item);
            }
        }

        trending = Array.from(unique.values());

    }

    else if (category === "series") {

        const discover = await getDiscoverSeriesBR();
        const popular = await getPopularSeriesBR();
        const topRated = await getTopRatedSeriesBR();

        trending = [
            ...discover,
            ...popular,
            ...topRated
        ].map((item: any) => ({
            ...item,
            media_type: "tv"
        }));

        const unique = new Map();

        for (const item of trending) {
            if (!unique.has(item.id)) {
                unique.set(item.id, item);
            }
        }

        trending = Array.from(unique.values());

        trending = trending.map((item: any) => ({
            ...item,
            media_type: "tv",
        }));
    }

    else if (category === "anime") {
        trending = await getDiscoverAnimeBR();

        trending = trending.map((item: any) => ({
            ...item,
            media_type: "tv",
        }));
    }

    else if (category === "surprise") {
        const movies = await getDiscoverMoviesBR();
        const series = await getDiscoverSeriesBR();

        const normalizedMovies = movies.map((item: any) => ({
            ...item,
            media_type: "movie",
        }));

        const normalizedSeries = series.map((item: any) => ({
            ...item,
            media_type: "tv",
        }));

        trending = [...normalizedMovies, ...normalizedSeries];
    }

    const filtered = trending.filter((item: any) => {
        if (excludedIds.includes(item.id)) return false;

        if (globalUsedIds.includes(item.id)) return false;

        if (category === "surprise") {
            if (item.vote_average < 7 || item.vote_count < 200)
                return false;

            return true;
        }
        if (category === "movies") {
            if (item.vote_average < 7 || item.vote_count < 100)
                return false;

            return item.media_type === "movie";
        }

        if (category === "series") {
            if (item.vote_average < 7 || item.vote_count < 100)
                return false;

            return (
                item.media_type === "tv" &&
                !item.genre_ids?.includes(16)
            );
        }

        if (category === "anime") {

            // Apenas japonês ou chinês
            if (!["ja", "zh"].includes(item.original_language))
                return false;

            // Nota mínima
            if (item.vote_average < 7)
                return false;

            // Remover infantil
            if (item.genre_ids?.includes(10751))
                return false;

            return true;
        }


        return false;
    });

    if (filtered.length === 0) {
        return null;
    }


    const ranked = filtered
        .map((item: any) => {

            const baseScore =
                item.vote_average * 2 +
                Math.log10(item.vote_count || 1) +
                item.popularity / 100;

            const year = item.first_air_date
                ? new Date(item.first_air_date).getFullYear()
                : 2000;

            const age = new Date().getFullYear() - year;

            let agePenalty = 0;

            if (age > 15) {
                agePenalty = (age - 15) * 0.3;
            }

            const recencyBoost = Math.max(0, 10 - age) * 0.8;

            const score = baseScore + recencyBoost - agePenalty;

            return {
                ...item,
                score,
                providers
            };

        })
        .sort((a: any, b: any) => b.score - a.score);

    const top = ranked.slice(0, 20);
    let selected: any = null;
    let providers: any[] = [];

    const triedIds = new Set();

    for (let i = 0; i < 30; i++) {

        const candidate =
            top[Math.floor(Math.random() * top.length)];

        if (triedIds.has(candidate.id)) {
            continue;
        }

        triedIds.add(candidate.id);
        const candidateProviders =
            (await getWatchProviders(
                candidate.id,
                candidate.media_type
            )) || [];

        let platformBoost = 0;

        // verificar gênero
        let matchGenre = true;
        if (
            category === "movies" &&
            profile?.genres?.length
        ) {

            const matchGenre = candidate.genre_ids?.some((g: number) =>
                profile.genres.includes(g)
            );

            if (!matchGenre) {
                continue;
            }

        }

        // verificar plataforma
        let hasPlatform = true;

        if (profile?.platforms?.length) {
            hasPlatform = candidateProviders.some((p: any) =>
                profile.platforms.includes(p.provider_id)
            );
        }

        // se algum filtro falhar, tenta outro candidato
        if (!matchGenre || !hasPlatform) {
            continue;
        }

        // BOOST DE PLATAFORMA
        if (hasPlatform) {
            platformBoost = 3;
        }

        selected = {
            ...candidate,
            score: candidate.score + platformBoost
        };

        providers = candidateProviders;

        break;
    }

    if (!selected) {

        for (const item of top) {

            const itemProviders =
                (await getWatchProviders(
                    item.id,
                    item.media_type
                )) || [];

            const hasPlatform =
                profile?.platforms?.length
                    ? itemProviders.some((p: any) =>
                        profile.platforms.includes(p.provider_id)
                    )
                    : true;

            const matchGenre =
                profile?.genres?.length
                    ? item.genre_ids?.some((g: number) =>
                        profile.genres.includes(g)
                    )
                    : true;

            if (hasPlatform && matchGenre) {
                selected = item;
                providers = itemProviders;
                break;
            }

        }
    }
    if (!selected) {
        return null;
    }

    const trailerUrl = await getTrailer(
        selected.id,
        selected.media_type
    );

    return {
        ...selected,
        providers,
        trailerUrl,
    };

};

export const getNextSuggestion = async (
    category: CategoryType
) => {
    const stored = await getDailySuggestion();
    if (!stored) return null;

    const categoryData = stored.categories?.[category];
    if (!categoryData) return null;

    const nextSuggestion = await generateSuggestion(
        category,
        categoryData.excludedIds,
        stored.usedIds
    );

    if (!nextSuggestion) {
        return {
            data: categoryData.suggestions[categoryData.currentIndex],
            noMoreOptions: true,
        };
    }

    const updated: DailyStorage = {
        ...stored,
        usedIds: [
            ...(stored.usedIds || []),
            nextSuggestion.id
        ],
        categories: {
            ...stored.categories,
            [category]: {
                suggestions: [
                    ...categoryData.suggestions,
                    nextSuggestion,
                ],
                currentIndex: categoryData.currentIndex + 1,
                excludedIds: [
                    ...categoryData.excludedIds,
                    nextSuggestion.id,
                ],
            },
        },
    };

    await saveDailySuggestion(updated);

    return {
        data: nextSuggestion,
        noMoreOptions: false,
    };
};