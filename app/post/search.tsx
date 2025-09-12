import { SafeAreaView, StyleSheet } from "react-native";
import { colors } from "@/constants";
import SearchFeedList from "@/components/SearchFeedList";

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <SearchFeedList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.WHITE,
  },
});
