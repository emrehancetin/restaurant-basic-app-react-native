import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import useResult from "../hooks/useResult";
import ResultList from "../components/ResultList";

export default function SearchScreen() {
  const [searchApi, results, errorMessage] = useResult();
  const [term, setTerm] = useState("");
  //console.log(results);

  const filterResultsByTotalRating = (minRating) => {
    return results.filter((result) => {
      return result.user_ratings_total <= minRating;
    });
  };
  return (
    <View>
      <SearchBar
        term={term}
        onTermChange={setTerm}
        onTermSubmit={() => searchApi(term)}
      />
      {errorMessage ? (
        <Text>{errorMessage}</Text>
      ) : (
        <>
          {results.length == 0 ? (
            <Text>No results found</Text>
          ) : (
            <>
              <ResultList
                title="Least Rated Restaurants"
                results={filterResultsByTotalRating(200)}
              />
              <ResultList
                title="Medium Rated Restaurants"
                results={filterResultsByTotalRating(500)}
              />
              <ResultList
                title="Highly Rated Restaurants"
                results={filterResultsByTotalRating(800)}
              />
            </>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
