import {
    Image,
    ImageBackground,
    Linking,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function MovieCard({ movie }: { movie: any }) {
    return (
        <View style={styles.card}>

            {movie.backdrop_path && (
                <ImageBackground
                    source={{
                        uri: `https://image.tmdb.org/t/p/w780${movie.backdrop_path}`,
                    }}
                    style={styles.backdrop}
                    resizeMode="cover"
                >
                    <View style={styles.backdropOverlay} />
                    <View style={styles.bottomFade} />

                </ImageBackground>
            )}

            <Image
                source={{
                    uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
                }}
                style={styles.poster}
            />

            <Text style={styles.title}>
                {movie.title || movie.name}
            </Text>

            <Text style={styles.rating}>
                ⭐ {movie.vote_average.toFixed(1)} / 10
            </Text>

            <Text style={styles.year}>
                {movie.release_date?.slice(0, 4) ||
                    movie.first_air_date?.slice(0, 4)}
            </Text>

            {/* Providers */}
            {movie.providers && movie.providers.length > 0 && (
                <View style={styles.providers}>
                    {movie.providers.slice(0, 4).map((provider: any) => (
                        <TouchableOpacity
                            key={provider.provider_id}
                            onPress={() => {
                                if (movie.watchLink) {
                                    Linking.openURL(movie.watchLink);
                                }
                            }}
                            activeOpacity={movie.watchLink ? 0.7 : 1}
                        >
                            <Image
                                source={{
                                    uri: `https://image.tmdb.org/t/p/w92${provider.logo_path}`,
                                }}
                                style={[
                                    styles.providerIcon,
                                    !movie.watchLink && { opacity: 0.4 },
                                ]}
                            />

                        </TouchableOpacity>
                    ))}
                </View>
            )}

            {/* Trailer */}
            {movie.trailerUrl && (
                <TouchableOpacity
                    style={styles.trailerButton}
                    onPress={() => Linking.openURL(movie.trailerUrl)}
                >
                    <Text style={styles.trailerText}>▶ Ver Trailer</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#000",
        alignItems: "center",
        justifyContent: "center"
    },

    card: {
        width: "100%",
        alignItems: "center",
        backgroundColor: "#0f0f10",
        borderRadius: 22,
        padding: 20,
        paddingTop: 120
    },

    poster: {
        width: 210,
        height: 315,
        borderRadius: 20,
        marginTop: -120,
        marginBottom: 20,

        shadowColor: "#000",
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 10
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#fff",
        textAlign: "center",
        marginBottom: 8,
        letterSpacing: 0.5
    },

    rating: {
        color: "#C9A227",
        fontSize: 17,
        marginTop: 4,
        marginBottom: 8
    },

    watch: {
        color: "#C9A227",
        marginTop: 12,
        fontSize: 16
    },

    providers: {
        flexDirection: "row",
        marginTop: 16,
        gap: 10,
        flexWrap: "wrap",
        justifyContent: "center"
    },

    providerIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: "#141414"
    },

    trailerButton: {
        marginTop: 20,
        backgroundColor: "#C9A227",
        paddingVertical: 16,
        paddingHorizontal: 34,
        borderRadius: 16
    },

    trailerText: {
        color: "#111",
        fontWeight: "700"
    },

    year: {
        color: "#aaa",
        fontSize: 14,
        marginBottom: 6
    },


    overlay: {
        position: "absolute",
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.65)"
    },

    backdrop: {
        position: "absolute",
        width: "100%",
        height: "100%",
        top: 0
    },

    backdropOverlay: {
        position: "absolute",
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.65)"
    },
    bottomFade: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        height: 160,
        backgroundColor: "#141414"
    }
});