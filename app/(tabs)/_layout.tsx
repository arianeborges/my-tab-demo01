import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs, router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BAR_BG = "#fff";
const ACCENT = "#FF3C6F";
const MUTED = "#B8C2CC";

const FAB_SIZE = 72;       // change to 72/80 if you like
const FAB_OVERLAP = 50;    // how high it floats into the bar

function CustomTabBar({ state, descriptors, navigation }) {
  const routes = state.routes; // [home, search, create, alerts, settings]
  const leftRoutes = [routes[0], routes[1]];
  const rightRoutes = [routes[3], routes[4]];

  const iconFor = (name: string, focused: boolean) => {
    const map: Record<string, string> = {
      home: "home-outline",
      search: "search-outline",
      alerts: "notifications-outline",
      settings: "settings-outline",
    };
    const outline = map[name] ?? "ellipse-outline";
    return focused ? outline.replace("-outline", "") : outline;
    // if your route names are capitalized, make the keys match
  };

  const TabBtn = ({ route }: any) => {
    const { options } = descriptors[route.key];
    const isFocused = state.index === routes.indexOf(route);

    const onPress = () => {
      const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
      if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
    };

    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.tabBtn}>
        <Ionicons name={iconFor(route.name, isFocused)} size={22} color={isFocused ? ACCENT : MUTED} />
        <Text style={[styles.tabLabel, { color: isFocused ? ACCENT : MUTED, fontWeight: isFocused ? "600" : "500" }]}>
          {options.tabBarLabel ?? route.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safeBottom}>
      {/* bar row */}
      <View style={styles.navBar}>
        <View style={styles.sideGroup}>
          {leftRoutes.map((r) => <TabBtn key={r.key} route={r} />)}
        </View>

        {/* spacer exactly equal to FAB size so sides stay symmetric */}
        <View style={{ width: FAB_SIZE }} />

        <View style={styles.sideGroup}>
          {rightRoutes.map((r) => <TabBtn key={r.key} route={r} />)}
        </View>
      </View>

      {/* floating FAB */}
      <TouchableOpacity
        onPress={() => router.push("/create-modal")}
        activeOpacity={0.9}
        style={[styles.fabFloat, { width: FAB_SIZE, height: FAB_SIZE, borderRadius: FAB_SIZE / 2, bottom: FAB_OVERLAP }]}
        accessibilityLabel="Create"
      >
        <LinearGradient
          colors={["#FF6CAB", ACCENT]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={{ flex: 1, borderRadius: FAB_SIZE / 2, alignItems: "center", justifyContent: "center" }}
        >
          <Ionicons name="add" size={Math.round(FAB_SIZE * 0.5)} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false, tabBarStyle: { display: "none" } }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen name="home" options={{ tabBarLabel: "Home" }} />
      <Tabs.Screen name="search" options={{ tabBarLabel: "Search" }} />
      {/* middle route exists but we don't render a button for it */}
      <Tabs.Screen name="create" options={{ tabBarLabel: "Create" }} />
      <Tabs.Screen name="alerts" options={{ tabBarLabel: "Alerts" }} />
      <Tabs.Screen name="settings" options={{ tabBarLabel: "Settings" }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  safeBottom: { backgroundColor: BAR_BG, position: "relative" },
  navBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: BAR_BG,

  },
  sideGroup: { flexDirection: "row", flex: 1, justifyContent: "space-between", paddingHorizontal: 12, },
  tabBtn: { alignItems: "center", justifyContent: "center", paddingHorizontal: 12, },
  tabLabel: { fontSize: 11, marginTop: 4 },
  fabFloat: {
    position: "absolute",
    alignSelf: "center",

  },
});