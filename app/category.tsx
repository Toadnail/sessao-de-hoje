import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CategoryType } from "../src/types/category";

export default function CategoryScreen() {
    const router = useRouter();

    const handleSelect = (category: CategoryType) => {
        router.push({
            pathname: "/",
            params: { category },
        });
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.mainButton}
                onPress={() => handleSelect("surprise")}
            >
                <Text style={styles.mainText}>🎲 Me Surpreenda</Text>
            </TouchableOpacity>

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
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0B0B0E",
        justifyContent: "center",
        padding: 20,
    },
    mainButton: {
        backgroundColor: "#C9A227",
        padding: 20,
        borderRadius: 12,
        marginBottom: 30,
    },
    mainText: {
        color: "#000",
        fontSize: 20,
        textAlign: "center",
        fontWeight: "bold",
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
});