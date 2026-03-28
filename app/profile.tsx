import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { router } from "expo-router";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { GENRES } from "../constants/genres";
import { PLATFORMS } from "../constants/platforms";
import { saveProfile } from "../src/storage/profile";

export default function ProfileScreen() {

    const [selected, setSelected] = useState<number[]>([]);
    const [genres, setGenres] = useState<number[]>([]);

    const toggleGenre = (id: number) => {

        if (genres.includes(id)) {
            setGenres(genres.filter(g => g !== id));
        } else {
            setGenres([...genres, id]);
        }

    };

    const togglePlatform = (id: number) => {

        if (selected.includes(id)) {
            setSelected(selected.filter(p => p !== id));
        } else {
            setSelected([...selected, id]);
        }

    };

    const handleSave = async () => {

        await saveProfile({
            platforms: selected,
            genres: genres
        });

        Alert.alert(
            "Perfil salvo",
            "Suas plataformas foram atualizadas",
            [
                {
                    text: "OK",
                    onPress: () => router.replace("/")
                }
            ]
        );

    };

    return (

        <SafeAreaView style={styles.container}>

            <Text style={styles.title}>
                Quais plataformas você possui?
            </Text>

            <View style={styles.list}>

                {PLATFORMS.map(platform => (

                    <TouchableOpacity
                        key={platform.id}
                        style={[
                            styles.platform,
                            selected.includes(platform.id) && styles.selected
                        ]}
                        onPress={() => togglePlatform(platform.id)}
                    >

                        <Text style={styles.platformText}>
                            {platform.name}
                        </Text>

                    </TouchableOpacity>

                ))}

            </View>
            <Text style={styles.sectionTitle}>
                Gêneros favoritos
            </Text>

            <View style={styles.genreContainer}>
                {GENRES.map((genre) => (
                    <TouchableOpacity
                        key={genre.id}
                        style={[
                            styles.genreButton,
                            genres.includes(genre.id) && styles.genreSelected
                        ]}
                        onPress={() => toggleGenre(genre.id)}
                    >
                        <Text style={styles.genreText}>
                            {genre.name}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
            >

                <Text style={styles.saveText}>
                    Salvar perfil
                </Text>

            </TouchableOpacity>

        </SafeAreaView>

    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#141414",
        padding: 24
    },

    title: {
        color: "#fff",
        fontSize: 22,
        fontWeight: "600",
        marginBottom: 20
    },

    list: {
        marginTop: 10
    },

    platform: {
        padding: 16,
        borderRadius: 12,
        backgroundColor: "#222",
        marginBottom: 12
    },

    selected: {
        backgroundColor: "#C9A227"
    },

    platformText: {
        color: "#fff",
        fontSize: 16
    },

    saveButton: {
        marginTop: 30,
        backgroundColor: "#C9A227",
        padding: 18,
        borderRadius: 14,
        alignItems: "center"
    },

    saveText: {
        fontWeight: "700",
        fontSize: 16,
        color: "#111"
    },
    genreContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginTop: 12,
    },

    genreButton: {
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#333",
        backgroundColor: "#1a1a1a",
    },

    genreSelected: {
        backgroundColor: "#C9A227",
        borderColor: "#C9A227",
    },

    genreText: {
        color: "#fff",
        fontSize: 14,
        fontWeight: "500",
    },

    sectionTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        marginTop: 24,
    },

});