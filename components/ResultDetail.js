import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import { API_KEY } from "@env";

export default function ResultDetail({ result }) {
  const photoUrl = result.photos
    ? `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${result.photos[0].photo_reference}&key=${API_KEY}`
    : "https://via.placeholder.com/250x120.png?text=No+Image";

  return (
    <View style={styles.container}>
      <Image style={styles.image} source={{ uri: photoUrl }} />
      <Text style={styles.name}>{result.name}</Text>
      <Text style={styles.rating}>
        {result.rating} Stars, {result.user_ratings_total} Reviews
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginLeft: 15,
  },
  image: {
    width: 250,
    height: 120,
    borderRadius: 8,
    marginBottom: 5,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
  },
  rating: {
    fontSize: 14,
  },
});
