import { StyleSheet, Text, View, Image, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import google from "../api/google";
import { API_KEY } from "@env";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

export default function ResultsShowScreen({ route }) {
  const id = route.params.id;
  const [result, setResult] = useState(null);
  //console.log(id);
  const getResult = async (id) => {
    try {
      const response = await google.get(
        "https://maps.googleapis.com/maps/api/place/details/json",
        {
          params: {
            key: API_KEY,
            place_id: id,
          },
        }
      );

      console.log("✅ API response:", response.data);

      setResult(response.data.result);
    } catch (error) {
      console.error("❌ Error fetching detail:", error.message);
    }
  };
  useEffect(() => {
    getResult(id);
    console.log("🛰️ response:", result);
  }, []);
  if (!result) {
    return <Text>null</Text>;
  }
  return (
    <View>
      <Text style={styles.title}>{result?.name}</Text>
      <Text style={styles.phone}>{result?.formatted_phone_number}</Text>
      <View style={styles.icon}>
        {result.current_opening_hours?.open_now ? (
          <MaterialIcons name="delivery-dining" size={30} color="black" />
        ) : (
          <AntDesign name="close-circle" size={30} color="black" />
        )}
      </View>

      <FlatList
        data={result.photos}
        renderItem={({ item }) => {
          const photoUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photoreference=${item.photo_reference}&key=${API_KEY}`;
          return <Image style={styles.image} source={{ uri: photoUrl }} />;
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    height: 180,
    margin: 10,
    borderRadius: 20,
  },
  title: {
    alignSelf: "center",
    fontSize: 25,
    marginVertical: 10,
  },
  phone: {
    alignSelf: "center",
    fontSize: 20,
  },
  icon: {
    alignSelf: "center",
  },
});
