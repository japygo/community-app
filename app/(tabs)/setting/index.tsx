import { SafeAreaView, StyleSheet, View } from "react-native";
import AuthRoute from "@/components/AuthRoute";
import useAuth from "@/hooks/queries/useAuth";
import ListItem from "@/components/ListItem";
import { Entypo, Octicons } from "@expo/vector-icons";
import { colors } from "@/constants";

export default function SettingScreen() {
  const { logout } = useAuth();

  return (
    <AuthRoute>
      <SafeAreaView>
        <View style={styles.space} />
        <ListItem
          title="언어 설정"
          icon={<Entypo name="language" color={colors.BLACK} />}
        />
        <View style={styles.space} />
        <ListItem
          title="로그아웃"
          onPress={logout}
          icon={<Octicons name="sign-out" color={colors.BLACK} />}
        />
      </SafeAreaView>
    </AuthRoute>
  );
}

const styles = StyleSheet.create({
  space: {
    height: 30,
  },
});
