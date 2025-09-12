import { SafeAreaView, StyleSheet, View } from "react-native";
import AuthRoute from "@/components/AuthRoute";
import useAuth from "@/hooks/queries/useAuth";
import ListItem from "@/components/ListItem";
import { Entypo, Octicons } from "@expo/vector-icons";
import { colors } from "@/constants";
import { useActionSheet } from "@expo/react-native-action-sheet";
import { useTranslation } from "react-i18next";
import { saveSecureStore } from "@/utils/secureStore";

export default function SettingScreen() {
  const { logout } = useAuth();
  const { i18n, t } = useTranslation();
  const { showActionSheetWithOptions } = useActionSheet();

  const handlePressLanguage = () => {
    const options = ["English", "한국어", t("Cancel")];
    const cancelButtonIndex = 2;

    showActionSheetWithOptions(
      {
        options,
        cancelButtonIndex,
      },
      (selectedIndex?: number) => {
        switch (selectedIndex) {
          case 0:
            i18n.changeLanguage("en");
            saveSecureStore("language", "en");
            break;
          case 1:
            i18n.changeLanguage("ko");
            saveSecureStore("language", "ko");
            break;
          case cancelButtonIndex:
            break;
          default:
            break;
        }
      },
    );
  };

  return (
    <AuthRoute>
      <SafeAreaView>
        <View style={styles.space} />
        <ListItem
          title="언어 설정"
          onPress={handlePressLanguage}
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
