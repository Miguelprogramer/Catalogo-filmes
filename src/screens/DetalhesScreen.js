import { useEffect, useState } from "react";
import { View, Text, Image, ScrollView, Button } from "react-native";

export default function DetalhesScreen({ route, navigation }) {
  const { filme } = route.params;
  const [trailer, setTrailer] = useState(null);

  async function carregarTrailer() {
    const resposta = await fetch(
      `https://api.themoviedb.org/3/movie/${filme.id}/videos?api_key=98e3dda363c64926ff2b4bd277e60a6d&language=pt-BR`
    );
    const json = await resposta.json();

    const oficial = json.results.find(
      (v) => v.type === "Trailer" && v.site === "YouTube"
    );

    if (oficial) setTrailer(oficial.key);
  }

  useEffect(() => {
    carregarTrailer();
  }, []);

  const poster =
    "https://image.tmdb.org/t/p/w500" + (filme.poster_path || "");

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Image
        source={{ uri: poster }}
        style={{
          width: "100%",
          height: 450,
          borderRadius: 12,
          marginBottom: 20,
        }}
      />

      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        {filme.title}
      </Text>

      <Text style={{ fontSize: 16, marginTop: 10 }}>
        Ano: {filme.release_date?.slice(0, 4) || "—"}
      </Text>

      <Text style={{ fontSize: 16, marginTop: 20, lineHeight: 22 }}>
        {filme.overview}
      </Text>

      {trailer && (
        <View style={{ marginTop: 30 }}>
          <Button
            title="Assistir Trailer"
            onPress={() =>
              navigation.navigate("Player", { videoId: trailer })
            }
          />
        </View>
      )}
    </ScrollView>
  );
}
