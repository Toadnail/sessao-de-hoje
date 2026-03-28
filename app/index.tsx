import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CategoryType } from "../src/types/category";

export default function Home() {
    const router = useRouter();

    const handleSelect = (category: CategoryType) => {
        router.push({
            pathname: "/suggest",
            params: { category },
        });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                🎬 O que deseja assistir hoje?
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => handleSelect("movies")}
            >
                <Text style={styles.text}>🎬 Filmes</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => handleSelect("series")}
            >
                <Text style={styles.text}>📺 Séries</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => handleSelect("anime")}
            >
                <Text style={styles.text}>🍥 Animes</Text>
            </TouchableOpacity>

            <View style={{ height: 30 }} />

            <TouchableOpacity
                style={styles.surpriseButton}
                onPress={() => handleSelect("surprise")}
            >
                <Text style={styles.surpriseText}>
                    🎲 Me Surpreenda
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.profileButton}
                onPress={() => router.push("/profile" as any)}
            >
                <Text style={styles.profileText}>Perfil</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0B0B0E",
        justifyContent: "center",
        padding: 24,
    },
    title: {
        color: "#FFFFFF",
        fontSize: 22,
        fontWeight: "600",
        textAlign: "center",
        marginBottom: 40,
    },
    button: {
        backgroundColor: "#1A1A1F",
        padding: 18,
        borderRadius: 12,
        marginBottom: 15,
    },
    text: {
        color: "#FFF",
        fontSize: 18,
        textAlign: "center",
    },
    surpriseButton: {
        backgroundColor: "#C9A227",
        padding: 20,
        borderRadius: 12,
    },
    surpriseText: {
        color: "#000",
        fontSize: 18,
        textAlign: "center",
        fontWeight: "700",
    },
    profileButton: {
        backgroundColor: "#C9A227",
        paddingVertical: 12,
        paddingHorizontal: 22,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 20
    },

    profileText: {
        color: "#111",
        fontWeight: "700",
        fontSize: 16
    }
});