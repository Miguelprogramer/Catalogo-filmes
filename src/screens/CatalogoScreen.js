import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";

export default function CatalogoScreen({ navigation }) {
  const [filmes, setFilmes] = useState([]);

  async function carregar() {
    const resposta = await fetch(
      "https://api.themoviedb.org/3/movie/popular?api_key=98e3dda363c64926ff2b4bd277e60a6d&language=pt-BR"
    );
    const json = await resposta.json();

    
    setFilmes(json.results);
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <FlatList
      data={filmes}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ padding: 20 }}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={{
            marginBottom: 20,
            flexDirection: "row",
            alignItems: "center",
          }}
          onPress={() => navigation.navigate("Detalhes", { filme: item })}
        >
          <Image
            source={{ uri: "https://image.tmdb.org/t/p/w500" + item.poster_path }}
            style={{ width: 70, height: 100, borderRadius: 6, marginRight: 12 }}
          />

          <Text style={{ fontSize: 16, fontWeight: "bold", flexShrink: 1 }}>
            {item.title}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}
