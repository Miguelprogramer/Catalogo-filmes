import React, { useState, useRef, useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import YoutubePlayer from "react-native-youtube-iframe";
import * as ScreenOrientation from "expo-screen-orientation";

export default function PlayerScreen({ route }) {
  const { videoId } = route.params;
  const playerRef = useRef(null);
  const { width, height } = Dimensions.get("window");

  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Forçar modo horizontal
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);

    // Retornar ao modo original ao sair da tela
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.DEFAULT);
    };
  }, []);

  return (
    <View style={styles.container}>
      <YoutubePlayer
        ref={playerRef}
        height={height}
        width={width}
        play={playing}
        videoId={videoId}
        onChangeState={event => {
          if (event === "ended") setPlaying(false);
        }}
        forceAndroidAutoplay={false} // evita autoplay sem interação no Android
        webViewStyle={{ flex: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
});
