import { Tabs } from "expo-router";
import { Image, ImageSourcePropType, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import clsx from "clsx";

import { tabs } from "@/constants/data";
import { components, colors } from "@/constants/theme";

// Get tab bar design values from your theme
const TabBar = components.tabBar;

// Type for the custom tab icon
type TabIconProps = {
  focused: boolean;
  icon: ImageSourcePropType;
};

// Custom icon component
function TabIcon({ focused, icon }: TabIconProps) {
  return (
    <View className="tabs-icon">
      <View className={clsx("tabs-pill", focused && "tabs-active")}>
        <Image
          source={icon}
          className="tabs-glyph"
          style={{ tintColor: focused ? colors.primary : "#fff9e3" }}
        />
      </View>
    </View>
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        // Hide default header
        headerShown: false,

        // Hide tab labels (only show icons)
        tabBarShowLabel: false,

        // Custom tab bar styling
        tabBarStyle: {
          position: "absolute",
          bottom: Math.max(insets.bottom, TabBar.horizontalInset),
          left: TabBar.horizontalInset,
          right: TabBar.horizontalInset,

          height: TabBar.height,
          borderRadius: TabBar.radius,

          backgroundColor: colors.primary,

          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },

        // Correct property name (NOT tabBarItemsStyle)
        tabBarItemStyle: {
          justifyContent: "center",
          alignItems: "center",
        },

        tabBarIconStyle: {
          width: TabBar.iconFrame,
          height: TabBar.iconFrame,
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,

            tabBarIcon: ({ focused }) => (
              <TabIcon
                focused={focused}
                icon={tab.icon}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}