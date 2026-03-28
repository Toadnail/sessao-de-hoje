import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import MovieCard from "../src/components/MovieCard";
import PrimaryButton from "../src/components/PrimaryButton";
import {
  getNextSuggestion,
  getOrCreateDailySuggestion,
} from "../src/services/suggestionService";



export default function HomeScreen() {
  const [suggestion, setSuggestion] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [noMoreOptions, setNoMoreOptions] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const params = useLocalSearchParams();
  const category =
    (params.category as any) || "surprise";



  useEffect(() => {
    const load = async () => {
      const result = await getOrCreateDailySuggestion(category);
      setSuggestion(result?.data);
    };

    load();
  }, []);

  const handleAlreadyWatched = async () => {
    if (loading || noMoreOptions) return;

    setLoading(true);

    // Fade out
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(async () => {
      const result = await getNextSuggestion(category);


      if (result?.noMoreOptions) {
        setNoMoreOptions(true);

        // Fade in novamente
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }).start();

        setLoading(false);
        return;
      }

      if (result?.data) {
        setSuggestion(result.data);
      }

      // Fade in novo conteúdo
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }).start();

      setLoading(false);
    });
  };

  if (!suggestion) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Carregando sessão...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim }}>
        <MovieCard movie={suggestion} />
      </Animated.View>
      {noMoreOptions && (
        <Animated.View
          style={{
            marginTop: 20,
            padding: 16,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: "#C9A227",
            opacity: fadeAnim,
          }}
        >
          <Text
            style={{
              color: "#C9A227",
              fontWeight: "700",
              textAlign: "center",
              marginBottom: 6,
            }}
          >
            🎬 Sessão encerrada
          </Text>

          <Text
            style={{
              color: "#ccc",
              textAlign: "center",
              fontSize: 13,
            }}
          >
            Essas foram as melhores opções de hoje.
            Volte amanhã para uma nova sugestão.
          </Text>
        </Animated.View>
      )}
      <View style={{ marginTop: 28 }}>
        <PrimaryButton
          title={
            noMoreOptions
              ? "VOLTE AMANHÃ"
              : loading
                ? "BUSCANDO..."
                : "JÁ ASSISTI"
          }
          onPress={handleAlreadyWatched}
          disabled={loading || noMoreOptions}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B0E",
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 20,
    marginBottom: 10,
  },
});
