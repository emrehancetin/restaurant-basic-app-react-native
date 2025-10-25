import { useEffect, useState } from "react";
import google from "../api/google";
import { API_KEY } from "@env";
export default () => {
  const [results, setResults] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const searchApi = async (searchTerm) => {
    try {
      const response = await google.get(
        "https://maps.googleapis.com/maps/api/place/textsearch/json",
        //"https://maps.",
        {
          params: {
            query: searchTerm,
            key: API_KEY,
          },
        }
      );
      setResults(response.data.results);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage("Something went wrong");
    }
  };
  useEffect(() => {
    searchApi("coffee+near+Konya");
  }, []);

  return [searchApi, results, errorMessage];
};
