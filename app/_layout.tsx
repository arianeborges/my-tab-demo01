import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* Tabs live under /(tabs) via its own _layout */}
      {/* Add a modal route at the root */}
      <Stack.Screen
        name="create-modal"
        options={{
          presentation: "modal",   // iOS-style modal
          headerShown: false,      // we’ll draw our own close
          // For a sheet-like feel on iOS, try: presentation: "formSheet"
          // For a transparent overlay: presentation: "transparentModal"
        }}
      />
    </Stack>
  );
}